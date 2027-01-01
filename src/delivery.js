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

const RANK = { queued: 0, sent: 1, failed: 1, delivered: 2, read: 3 };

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
  get(id) { return this.byId.get(id) || null; }
  record({ id, chat = '', kind = 'text', state = 'sent' } = {}) {
    if (!id) return null;
    const existing = this.byId.get(id);
    if (existing) { this.update(id, state); return existing; }
    const entry = { id: String(id), chat: String(chat || ''),
      kind: String(kind || 'text'),
      state: RANK[state] !== undefined ? state : 'sent',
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
    const e = this.byId.get(id);
    if (!e || RANK[state] === undefined) return false;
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
    const rows = chat ? this.ring.filter(e => e.chat === chat) : this.ring;
    return rows.slice(-Math.max(1, Math.min(50, n))).reverse();
  }
}

// Baileys message status enum → ledger state.
export const ledgerStateForStatus = status =>
  status === 0 ? 'failed'
  : status === 2 ? 'sent'        // SERVER_ACK
  : status === 3 ? 'delivered'   // DELIVERY_ACK
  : status >= 4 ? 'read'         // READ / PLAYED
  : null;

const ICON = { queued: '⏳', sent: '📤', delivered: '✅',
  read: '👁️', failed: '❌' };

export function deliveryView(ledger, { chat = '', limit = 15 } = {}) {
  const s = ledger.stats();
  const rows = ledger.recent(limit, chat);
  // Funnel, not state buckets: buckets read "sent 0 · read 7"
  // (every sent message had advanced) — a contradiction on its
  // face. Funnel is monotonic: sent ≥ delivered ≥ read.
  const funnel = { sent: s.total - s.failed - s.queued,
    delivered: s.delivered + s.read, read: s.read };
  const lines = [
    `📬 *Delivery ledger* — ${s.total} dispatched since boot ` +
    `(showing last ${rows.length}, ring ${ledger.size}/${ledger.cap})`,
    `📤 sent ${funnel.sent} · ✅ delivered ${funnel.delivered} · ` +
    `👁️ read ${funnel.read} · ❌ failed ${s.failed}`,
  ];
  if (!rows.length) lines.push('Nothing sent yet this boot.');
  // No raw message ids / chat digits in the view — kind, state and
  // age are what an admin acts on.
  for (const e of rows)
    lines.push(`${ICON[e.state] || '•'} ${e.kind} ${e.state} · ` +
      `${Math.max(0, Math.round((Date.now() - e.at) / 1000))}s ago`);
  lines.push('Modes: .delivery all · .delivery journal · ' +
    '.delivery queue · .delivery contract');
  return lines.join('\n');
}
