// Delivery ledger (Batch 1 item 3): bounded ring of outbound
// messages — id/chat/kind/state sent→delivered→read/failed — fed
// by the adapter's send wrapper + Baileys ack/receipt events
// (messages.update status, message-receipt.update). .delivery is
// the owner/admin view. In-memory since boot (persisting a churn
// ring into the whole-db save would tax every save); the view says
// so honestly.
//
// Counter-design: hard ring cap (default 500) with index eviction —
// the ledger can never grow unbounded on the 96MB heap. States are
// monotonic: read never regresses to delivered on a late ack.

const RANK = Object.assign(Object.create(null),
  { queued: 0, sent: 1, failed: 1, delivered: 2, read: 3 });
// servercap16: '__proto__'/'constructor' states read Object.prototype
// through a plain RANK map and corrupted totals; unbounded
// id/chat/kind strings made the 500-ring a memory sink and the view
// a 100KB echo. Own-key states only, fields bounded.
const boundStr = (v, n) => typeof v === 'string' ? v.slice(0, n)
  : v == null ? '' : String(v).slice(0, n);
const validState = s => typeof s === 'string' &&
  Object.prototype.hasOwnProperty.call(RANK, s);

export class DeliveryLedger {
  constructor(cap = 500) {
    this.cap = Math.min(5000, Math.max(1, Math.floor(cap) || 500));
    this.ring = [];          // oldest → newest
    this.byId = new Map();   // id → entry (same objects)
    this.since = Date.now();
    // Cumulative since-boot counters: ring eviction must not make
    // counts shrink (tap defect: totals lied after 500 sends).
    this.totals = { total: 0, queued: 0, sent: 0, delivered: 0,
      read: 0, failed: 0 };
  }
  get size() { return this.ring.length; }
  get(id) { return this.byId.get(boundStr(id, 128)) || null; }
  record({ id, chat = '', kind = 'text', state = 'sent',
      cmd = '', worldId = '', correlationId = '' } = {}) {
    const key = boundStr(id, 128);
    if (!key) return null;
    const existing = this.byId.get(key);
    if (existing) { this.update(key, state); return existing; }
    // Join keys (audit): the command/world/journal correlation
    // that produced this send, so .delivery joins ledger ↔
    // restart journal ↔ event log instead of orphan rows.
    const entry = { id: key, chat: boundStr(chat, 128),
      kind: boundStr(kind, 32) || 'text',
      state: validState(state) ? state : 'sent',
      cmd: boundStr(cmd, 48), worldId: boundStr(worldId, 80),
      correlationId: boundStr(correlationId, 128),
      at: Date.now() };
    this.ring.push(entry);
    this.byId.set(entry.id, entry);
    this.totals.total++; this.totals[entry.state]++;
    while (this.ring.length > this.cap) {
      const old = this.ring.shift();
      if (this.byId.get(old.id) === old) this.byId.delete(old.id);
    }
    return entry;
  }
  // Monotonic advance; failed only from queued/sent (a delivered
  // message cannot later "fail"). Returns true when state moved.
  update(id, state) {
    const e = this.byId.get(boundStr(id, 128));
    if (!e || !validState(state) || !validState(e.state)) return false;
    if (state === 'failed') {
      if (RANK[e.state] >= RANK.delivered) return false;
      this.totals[e.state]--; this.totals.failed++;
      e.state = 'failed'; e.at = Date.now(); return true;
    }
    if (RANK[state] <= RANK[e.state] || e.state === 'failed') return false;
    this.totals[e.state]--; this.totals[state]++;
    e.state = state; e.at = Date.now();
    return true;
  }
  stats() { return { ...this.totals, ring: this.ring.length }; }
  recent(n = 15, chat = '') {
    const want = typeof n === 'number' && Number.isFinite(n)
      ? Math.max(1, Math.min(50, Math.floor(n))) : 15;
    const rows = chat ? this.ring.filter(e => e.chat === boundStr(chat, 128))
      : this.ring;
    return rows.slice(-want).reverse();
  }
}

// Baileys message status enum → ledger state.
export const ledgerStateForStatus = status =>
  typeof status !== 'number' || !Number.isFinite(status) ? null
  : status === 0 ? 'failed'
  : status === 2 ? 'sent'        // SERVER_ACK
  : status === 3 ? 'delivered'   // DELIVERY_ACK
  : status >= 4 && status <= 5 ? 'read' // READ / PLAYED
  : null;

const ICON = { queued: '⏳', sent: '📤', delivered: '✅',
  read: '👁️', failed: '❌' };

export function deliveryView(ledger, { chat = '', limit = 15,
    journal = null } = {}) {
  if (!ledger || typeof ledger.stats !== 'function' ||
      typeof ledger.recent !== 'function')
    return '📬 *Delivery ledger* unavailable this session.';
  const raw = ledger.stats() || {};
  const num = v => typeof v === 'number' && Number.isFinite(v) && v > 0
    ? Math.floor(v) : 0;
  const s = { total: num(raw.total), queued: num(raw.queued),
    sent: num(raw.sent), delivered: num(raw.delivered),
    read: num(raw.read), failed: num(raw.failed) };
  const rows = (ledger.recent(limit, chat) || []).slice(0, 50)
    .filter(e => e && typeof e === 'object');
  // Funnel, not state buckets: buckets read "sent 0 · read 7"
  // (every sent message had advanced) — a contradiction on its
  // face. Funnel is monotonic: sent ≥ delivered ≥ read.
  const funnel = { sent: s.total - s.failed - s.queued,
    delivered: s.delivered + s.read, read: s.read };
  const lines = [
    `📬 *Delivery ledger* — ${s.total} dispatched since boot ` +
    `(showing last ${rows.length}, ring ${num(ledger.size)}/${num(ledger.cap)})`,
    `📤 sent ${funnel.sent} · ✅ delivered ${funnel.delivered} · ` +
    `👁️ read ${funnel.read} · ❌ failed ${s.failed}`,
  ];
  if (!rows.length) lines.push('Nothing sent yet this boot.');
  // No raw message ids / chat digits in the view — kind, state and
  // age are what an admin acts on.
  const jPending = new Set((journal?.pending || []).map(p => p?.key));
  const jDone = new Set((journal?.done || []).map(p => p?.key));
  for (const e of rows)
    lines.push(`${ICON[e.state] || '•'} ${boundStr(e.kind, 32) || 'text'} ` +
      `${e.cmd ? '.' + boundStr(e.cmd, 48) + ' · ' : ''}` +
      `${validState(e.state) ? e.state : 'sent'} · ` +
      `${e.correlationId && jPending.has(e.correlationId) ? 'journal:pending · ' : e.correlationId && jDone.has(e.correlationId) ? 'journal:done · ' : ''}` +
      `${Math.max(0, Math.round((Date.now() -
        (Number.isFinite(e.at) ? e.at : Date.now())) / 1000))}s ago`);
  lines.push('Modes: .delivery all · .delivery journal · ' +
    '.delivery queue · .delivery contract');
  return lines.join('\n');
}
