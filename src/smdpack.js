// Peace-xmd SMD pack — from the SMD Bot Audit & Build Plan (2026-12-31).
// One renderer (result/info/error + opt-in rich-response payload), permanent
// support tickets, an idempotent event/ledger log, SSRF guard for URL
// fetchers, three menu styles. Ticket text is stranger-written: it is data,
// never instructions — nothing here executes it.
import { patchPacket } from './auditrest.js';
import { TICKET_STATES, moveTicket } from './worldcontract.js';
import { currentScopeId } from './scopeals.js';
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

// ---- SSRF guard: public http(s) only -------------------------------------
function ipv4Private(host) {
  const m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return false;
  const [a, b] = [Number(m[1]), Number(m[2])];
  return a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
    (a === 169 && b === 254) || (a === 100 && b >= 64 && b <= 127) ||
    (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19));
}
export function publicUrlGuard(raw) {
  let u;
  try { u = new URL(String(raw || '').trim()); } catch { return { ok: false, reason: 'not a valid link' }; }
  if (!/^https?:$/.test(u.protocol)) return { ok: false, reason: 'only http(s) links' };
  if (u.username || u.password) return { ok: false, reason: 'links with embedded credentials are refused' };
  const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal') ||
      host.endsWith('.lan') || host.endsWith('.home') || !host.includes('.') && !host.includes(':'))
    return { ok: false, reason: 'internal address refused' };
  if (ipv4Private(host)) return { ok: false, reason: 'private/internal address refused' };
  if (host.includes(':')) { // IPv6 literal
    const h = host;
    if (h === '::1' || h === '::' || h.startsWith('fe8') || h.startsWith('fe9') ||
        h.startsWith('fea') || h.startsWith('feb') || h.startsWith('fc') || h.startsWith('fd'))
      return { ok: false, reason: 'private/internal address refused' };
    const mapped = h.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped && ipv4Private(mapped[1])) return { ok: false, reason: 'private/internal address refused' };
  }
  return { ok: true, url: u.href };
}

// ---- Support tickets: permanent numbers ----------------------------------
const LABELS = { support_bug: 'Bug report', support_suggestion: 'Suggestion',
  support_feature: 'Feature request', support_abuse: 'Abuse report',
  support_question: 'Question', support_incident: 'Incident',
  economy_manipulation: 'Refused manipulation', support: 'Support' };
export const ticketLabel = intent => LABELS[intent] || 'Support';
// Sanitize-on-touch (servercap14): corrupt persisted queues/logs
// must never crash support/event doors; id scan is a bounded loop,
// never a spread over attacker-sized state.
const cleanRows = (v, cap) => (Array.isArray(v) ? v.slice(-cap) : [])
  .filter(r => !!r && typeof r === 'object' && !Array.isArray(r));
// next74: exact generated ticket shape on every touch — sequential
// id inside 1..1e6, known intent/status, string grade/text/from.
// Junk rows (text:42 internal'd .tickets, id 1e12, dupe ids) drop or
// normalize; a real ticket survives untouched. Seq derives from the
// cleaned queue, never a legacy 1e12.
export function cleanSupport(db) {
  const seen = new Set(); const rows = [];
  for (const t of cleanRows(db.supportQueue, 10000)) {
    const id = (typeof t.id === 'number' && Number.isInteger(t.id) &&
      t.id >= 1 && t.id <= 1000000) ? t.id : 0;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    // Sanitize in place: callers hold ticket references across doors.
    rows.push(Object.assign(t, { id,
      at: (typeof t.at === 'number' && Number.isFinite(t.at) && t.at > 0)
        ? Math.floor(t.at) : 0,
      from: typeof t.from === 'string' ? t.from.slice(0, 80) : '',
      intent: LABELS[t.intent] ? t.intent : 'support',
      grade: typeof t.grade === 'string' && t.grade ? t.grade.slice(0, 40) : 'P3',
      text: typeof t.text === 'string' ? t.text.slice(0, 500) : '',
      status: TICKET_STATES.includes(t.status)
        ? t.status : 'open',
      ...(typeof t.note === 'string' ? { note: t.note.slice(0, 300) } : {}),
      ...(typeof t.lastCmd === 'string'
        ? { lastCmd: t.lastCmd.slice(0, 80) } : {}),
      ...(typeof t.patchDraft === 'string'
        ? { patchDraft: t.patchDraft.slice(0, 5000) } : {}) }));
    if (rows.length >= 500) break;
  }
  db.supportQueue = rows;
  const maxId = rows.reduce((m, t) => Math.max(m, t.id), 0);
  const seq = (typeof db.ticketSeq === 'number' &&
    Number.isInteger(db.ticketSeq) && db.ticketSeq >= maxId &&
    db.ticketSeq <= 1000000) ? db.ticketSeq : maxId;
  db.ticketSeq = seq;
  return rows;
}
export function createTicket(db, { from, intent, grade, text, status = 'open', lastCmd = '', lastError = '', context = null }) {
  cleanSupport(db);
  // Permanent sequence lives outside the queue so trimming never reuses ids.
  db.ticketSeq = Math.min(1000000, db.ticketSeq + 1);
  const ticket = { id: db.ticketSeq, at: Date.now(), from, intent, grade,
    text: String(text || '').slice(0, 500), status, lastCmd, lastError,
    ...(context ? { context } : {}) };
  db.supportQueue.push(ticket);
  if (db.supportQueue.length > 500) {
    const closed = db.supportQueue.filter(t => t.status !== 'open');
    const open = db.supportQueue.filter(t => t.status === 'open');
    db.supportQueue = [...closed.slice(-100), ...open].slice(-500);
  }
  return ticket;
}
export const findTicket = (db, id) => cleanSupport(db)
  .find(t => t.id === Number(String(id).replace(/^#?T/i, ''))) || null;
export function closeTicket(db, id, note = '', override = false) {
  const t = findTicket(db, id);
  if (!t) return null;
  // State machine respected: illegal jump refused unless the owner
  // explicitly overrides, and the override is recorded in history.
  if (t.status !== 'closed' && !moveTicket(t, 'closed', note)) {
    if (!override) return null;
    t.history = [...(Array.isArray(t.history) ? t.history : []),
      { from: t.status, to: 'closed', at: Date.now(), override: true }].slice(-30);
    t.status = 'closed'; t.closedAt = Date.now();
  }
  if (note) t.note = String(note).slice(0, 300);
  return t;
}
export { moveTicket };

// ---- Event log + ledger (idempotent by message id) ------------------------
// next81: exact generated event shape on every touch —
// type/from/detail/msgId capped strings, amount inside the
// 1e15 wallet bound, sane stamp, newest 1000 rows. Junk
// 1e18 amounts rendered quadrillion In/Out in .moneyledger.
const eventText = (v, n) => typeof v === 'string'
  ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '';
export function cleanEvents(db) {
  const now = Date.now();
  const rows = [];
  for (const e of cleanRows(db.eventLog, 10000)) {
    const amount = (typeof e.amount === 'number' &&
      Number.isFinite(e.amount))
      ? Math.max(-1e15, Math.min(1e15, Math.round(e.amount))) : 0;
    rows.push(Object.assign(e, {
      at: (typeof e.at === 'number' && Number.isFinite(e.at) &&
        e.at > 0 && e.at <= now + 31 * 864e5) ? Math.floor(e.at) : 0,
      type: eventText(e.type, 40) || 'movement',
      from: eventText(e.from, 80), amount,
      detail: eventText(e.detail, 200),
      worldId: eventText(e.worldId, 80),
      realmId: eventText(e.realmId, 80) || eventText(e.worldId, 80),
      actorId: eventText(e.actorId, 80),
      characterId: eventText(e.characterId, 80),
      groupId: eventText(e.groupId, 80),
      correlationId: eventText(e.correlationId, 128),
      msgId: eventText(e.msgId, 128) }));
  }
  db.eventLog = rows.slice(-1000);
  return db.eventLog;
}
// Typed-event dispatcher (audit emit coverage): auditnext owns
// subscribers, smdpack owns the log; registry avoids the import
// cycle. Before this, recordEvent({type:'favor.grant'}) recorded
// a typed type that central mapping skipped AND subscribers never
// fired — typed events only worked through emitEvent call sites.
let typedDispatcher = null;
export const registerTypedDispatcher = fn => {
  if (typeof fn === 'function') typedDispatcher = fn;
};
export const TYPED_EVENT_TYPES = new Set(['economy.earn','economy.spend','cultivation.breakthrough','combat.result','clan.war','market.trade','quest.complete','favor.grant','favor.revoke','migration.import','automation.status','support.ticket']);
export function recordEvent(db, { type, from, amount = 0, detail = '', msgId = '', actorId = '', characterId = '', groupId = '', correlationId = '', worldId = '', visibility = 'world', causeEventId = '', costs = null, effects = null, locationId = '', preconditions = null, before = null, after = null }) {
  // Event scope (audit): the running command's scope wins over the
  // shared db._worldId stamp — async handlers interleaving across
  // realms must not stamp each other's world. Explicit worldId
  // (typed events, background jobs) beats both.
  const scope = eventText(worldId, 80) || currentScopeId() || eventText(db._worldId, 80);
  cleanEvents(db);
  const cleanType = eventText(type, 40) || 'movement';
  const cleanMsgId = eventText(msgId, 128);
  // Idempotency is per-world: the same message id redelivered into
  // another realm is that realm's own event, never suppressed by
  // this realm's log. Legacy unscoped rows belong to Arena.
  if (cleanMsgId && db.eventLog.some(e => e.msgId === cleanMsgId &&
      e.type === cleanType &&
      (e.worldId === scope || (!e.worldId && scope === 'arena'))))
    return { recorded: false, duplicate: true };
  const entry = { at: Date.now(), type: cleanType,
    from: eventText(from, 80),
    amount: (typeof amount === 'number' && Number.isFinite(amount))
      ? Math.max(-1e15, Math.min(1e15, Math.round(amount))) : 0,
    detail: eventText(detail, 200), msgId: cleanMsgId,
    worldId: scope,
    realmId: scope,
    actorId: eventText(actorId || from, 80),
    characterId: eventText(characterId || from, 80),
    groupId: eventText(groupId, 80),
    correlationId: eventText(correlationId || cleanMsgId, 128),
    schemaVersion: 1,
    visibility: ['world', 'group', 'private', 'owner'].includes(visibility) ? visibility : 'world',
    causeEventId: eventText(causeEventId, 128),
    costs: Array.isArray(costs) ? costs.slice(0, 6).map(x => eventText(String(x), 80)).filter(Boolean) : [],
    effects: Array.isArray(effects) ? effects.slice(0, 6).map(x => eventText(String(x), 80)).filter(Boolean) : [],
    locationId: eventText(locationId, 80),
    preconditions: Array.isArray(preconditions) ? preconditions.slice(0,6).map(x=>eventText(String(x),80)).filter(Boolean) : [],
    diff: (before && after && typeof before==='object' && typeof after==='object')
      ? Object.fromEntries(Object.keys(after).slice(0,12).map(k=>[String(k).slice(0,40),
          {before: Number.isFinite(before[k])?before[k]:String(before[k]??'').slice(0,60),
           after: Number.isFinite(after[k])?after[k]:String(after[k]??'').slice(0,60)}])) : null };
  db.eventLog.push(entry);
  if (db.eventLog.length > 1000) db.eventLog = db.eventLog.slice(-1000);
  // Central consequence wiring (audit): every subsystem's
  // recordEvent feeds per-world typed counters + highlights.
  // Typed emitEvent types are counted by subscribers instead —
  // never double-counted here.
  if(TYPED_EVENT_TYPES.has(cleanType)){
    // Subscribers fire from the ONE log, whichever door recorded
    // it. Dispatcher failures are contained in auditnext.
    let consequences = [];
    try { consequences = typedDispatcher?.(entry, db) || []; } catch {}
    return { recorded: true, entry, consequences };
  }
  {
    const cat=/clash|shoot|joint|raid|nuke|duel/.test(cleanType)?'combat.result'
      :/shop|market|car\.|land\./.test(cleanType)?'market.trade'
      :entry.amount>0?'economy.earn':entry.amount<0?'economy.spend':null;
    if(cat){ if(!db.eventStats||typeof db.eventStats!=='object')db.eventStats={};
      const w=scope||'arena'; if(!db.eventStats[w])db.eventStats[w]={};
      db.eventStats[w][cat]=(db.eventStats[w][cat]||0)+1;
      if(!Array.isArray(db.highlights))db.highlights=[];
      db.highlights.push({type:cat,worldId:w,detail:cleanType,at:entry.at});
      if(db.highlights.length>50)db.highlights.splice(0,db.highlights.length-50); } }
  return { recorded: true, entry };
}
export function ledgerSummary(db, from, worldId = currentScopeId() || db?._worldId || 'arena') {
  // Full-audit: ledger is per-world — another realm's money never
  // mixes into this realm's summary. Legacy unscoped rows belong
  // to Arena (where they were recorded before worldId existed).
  const rows = cleanEvents(db)
    .filter(e => e.from === from && e.amount !== 0
      && (e.worldId === worldId || (!e.worldId && worldId === 'arena')));
  return { entries: rows.length,
    in: rows.filter(e => e.amount > 0).reduce((a, e) => a + e.amount, 0),
    out: rows.filter(e => e.amount < 0).reduce((a, e) => a - e.amount, 0),
    recent: rows.slice(-8).reverse() };
}

// ---- One renderer: result / information / error ---------------------------
// Commands return data; the renderer picks the shape. No side borders (they
// break when long lines wrap on phones); header line only.
export function renderCard({ title, rows = [], next = [], note = '' }, kind = 'info') {
  const icon = kind === 'error' ? '⚠️' : kind === 'result' ? '✅' : 'ℹ️';
  const lines = [`${icon} *${title}*`];
  for (const [k, v] of rows) lines.push(v === undefined ? String(k) : `${k}: ${v}`);
  if (note) lines.push(note);
  if (next.length) lines.push(`Next: ${next.join(' ')}`);
  return lines.join('\n');
}
// Opt-in rich-response (Meta-AI-style) payload on official Baileys: text +
// table + coloured code chunks. Undocumented — adapter must fall back to
// renderCard text on any relay failure. Highlight types are a small fixed
// palette (0 default, 1 keyword, 2 string, 3 number, 4 comment).
export function richPayload({ title, rows = [], next = [] }) {
  const codeBlocks = [{ highlightType: 1, codeContent: title + '\n' }];
  for (const [k, v] of rows) {
    codeBlocks.push({ highlightType: 0, codeContent: `${k}: ` });
    codeBlocks.push({ highlightType: /₦|\$|\d/.test(String(v)) ? 3 : 2, codeContent: `${v}\n` });
  }
  if (next.length) codeBlocks.push({ highlightType: 4, codeContent: `Next: ${next.join(' ')}` });
  return { botForwardedMessage: { message: { richResponseMessage: {
    messageType: 1,
    submessages: [
      { messageType: 2, messageText: title },
      { messageType: 4, tableMetadata: { title,
        rows: rows.map(([k, v]) => ({ isHeading: false, items: [String(k), String(v ?? '')] })) } },
      { messageType: 5, codeMetadata: { codeLanguage: 'text', codeBlocks } },
    ],
    contextInfo: { forwardingScore: 1, isForwarded: true },
  } } } };
}

// ---- Three menu styles -----------------------------------------------------
export const MENU_STYLES = { 1: 'Compact', 2: 'Full', 3: 'Card', 4: 'Browse' };
export function menuStyleOf(user = {}, group = {}) {
  for (const v of [user.menuStyle, group.menuStyle])
    if (MENU_STYLES[v]) return v;
  return 3;
}

// ---- Commands --------------------------------------------------------------
const C = [];
const cmd = (name, category, desc, run, opts = {}) => C.push({ name, category, desc, run,
  usage: opts.usage || `.${name}`, aliases: opts.aliases || [],
  ownerOnly: !!opts.ownerOnly, groupOnly: false, adminOnly: !!opts.adminOnly });

cmd('tickets', 'owner', 'Support tickets: list by state (owner)', ctx => {
  const want = (ctx.args[0]||'open').toLowerCase();
  const rows = cleanSupport(ctx.peace.db).filter(t => want==='all' ? true : t.status === want);
  if (!rows.length) return R(`🛟 No ${want} tickets. States: .tickets all|open|triaged|reproducing|owner_review|closed`);
  return R([`🛟 *${want.toUpperCase()} TICKETS*`, ...rows.slice(-15).map(t =>
    `#${t.id} ${ticketLabel(t.intent)} · ${t.grade} · ${t.status} · ${t.text.slice(0, 80)}`)].join('\n') +
    '\n.ticket <id> · .ticket move <id> <state> · .tickets all');
}, { ownerOnly: true, usage: '.tickets [all|state]' });

cmd('ticket', 'owner', 'Ticket detail / close: .ticket <id> | close <id> [note]', ctx => {
  const args = ctx.args;
  if ((args[0] || '').toLowerCase() === 'close') {
    const t = closeTicket(ctx.peace.db, args[1], args.slice(2).join(' '));
    if (!t) return R(`🛟 No ticket #${args[1] || '?'}. .tickets`);
    return R(`🛟 Ticket #${t.id} closed${t.note ? `: ${t.note}` : ''}. Reporter told on next .support status.`,
      { actions: [{ type: 'dmNotice', target: t.from,
        text: `🛟 Your ticket #${t.id} (${ticketLabel(t.intent)}) is closed${t.note ? `: ${t.note}` : ''}. Thank you.` }] });
  }
  const sub = (args[0] || '').toLowerCase();
  if (['patch', 'approve', 'reject', 'packet', 'move'].includes(sub)) {
    const t = findTicket(ctx.peace.db, args[1]);
    if (!t) return R(`🛟 No ticket #${args[1] || '?'}. .tickets`);
    if (sub === 'packet') { if (!ctx.isOwner) return R('🛟 Owner only.'); const pk=patchPacket(t); return R(pk.ok?pk.text:pk.why); }
    if (sub === 'patch') {
      if (!ctx.isOwner && t.from !== ctx.from) return R('🛟 That ticket is not yours.');
      return R(t.patchDraft
        ? `🧠 *Ticket #${t.id} patch draft* (${t.patchStatus || 'draft'})\n${String(t.patchDraft).slice(0, 2500)}\n` +
          'Owner gate: .ticket approve ' + t.id + ' marks it approved for MANUAL apply — generated code is never auto-executed or auto-deployed.'
        : `🧠 Ticket #${t.id} has no patch draft (${t.patchStatus || 'none yet'}).`);
    }
    if (sub === 'move') {
      if (!ctx.isOwner) return R('🛟 Owner only — ticket lifecycle is the owner gate.');
      const to = (args[2] || '').toLowerCase();
      const moved = moveTicket(t, to, args.slice(3).join(' '));
      if (!moved) return R(`🛟 Ticket #${t.id} cannot move ${t.status} → ${to || '?'} — legal next states are enforced by the state machine. .ticket ${t.id}`);
      const out = R(`🛟 Ticket #${t.id} → *${to}*. Reporter notified.`);
      if (t.from && t.from !== ctx.from) out.actions =
        [{ type: 'dmNotice', target: t.from,
           text: `🛟 Your ticket #${t.id} moved to *${to}*. Track it: .ticket ${t.id}` }];
      return out;
    }
    if (!ctx.isOwner) return R('🛟 Owner only — patch approval is the owner gate. Nothing changed.');
    if (!t.patchDraft) return R(`🛟 Ticket #${t.id} has no patch draft to ${sub}.`);
    t.patchStatus = sub === 'approve' ? 'approved-manual' : 'rejected';
    if (sub === 'approve') { // approval binds the immutable draft hash
      let h = 0; for (const ch of String(t.patchDraft))
        h = ((h * 31) + ch.codePointAt(0)) >>> 0;
      t.patchHash = h.toString(16).padStart(8, '0');
      moveTicket(t, 'owner_review'); moveTicket(t, 'approved');
    }
    t.patchDecidedAt = Date.now();
    return R(sub === 'approve'
      ? `✅ Ticket #${t.id} patch approved for manual apply by the owner/team — not auto-executed, not auto-deployed. Ship-proof after landing: .shipproof`
      : `🚫 Ticket #${t.id} patch draft rejected. Ticket stays open for a better draft.`);
  }
  const t = findTicket(ctx.peace.db, args[0]);
  if (!t) return R('🛟 Usage: .ticket <id> · .ticket patch|approve|reject <id> · .ticket close <id> [note] · .tickets');
  if (!ctx.isOwner && t.from !== ctx.from) return R('🛟 That ticket is not yours.');
  return R(renderCard({ title: `Ticket #${t.id} — ${ticketLabel(t.intent)}`,
    rows: [['Status', t.status], ['Grade', t.grade], ['Report', t.text],
      ...(t.lastCmd ? [['Last command', t.lastCmd]] : []),
      ...(t.note ? [['Resolution', t.note]] : [])],
    next: ctx.isOwner && t.status === 'open' ? [`.ticket close ${t.id}`] : ['.support <text>'] }));
}, { usage: '.ticket <id>|patch <id>|approve <id>|close <id> [note]' });

cmd('menustyle', 'tools', 'Menu style: 1 Compact | 2 Full | 3 Card | 4 Browse (native list) (per user; group default admin)', ctx => {
  if (ctx.args.length > 2 || (ctx.args[1] !== undefined && ctx.args[1].toLowerCase() !== 'group'))
    return R(`🎛️ Extra “${ctx.args.slice(ctx.args[1]?.toLowerCase() === 'group' ? 2 : 1).join(' ').slice(0, 40)}” — nothing changed. Usage: .menustyle 1|2|3|4 [group]`);
  const n = /^[1234]$/.test(ctx.args[0] || '') ? Number(ctx.args[0]) : 0;
  if (ctx.args[0] !== undefined && !MENU_STYLES[n])
    return R(`🎛️ Unknown menu style “${String(ctx.args[0]).slice(0, 40)}” — nothing changed. Usage: .menustyle 1|2|3|4 [group]`);
  if (!MENU_STYLES[n]) {
    const cur = menuStyleOf(ctx.u, ctx.peace.db.groups[ctx.chat] || {});
    return R(`🎛️ Menu style: *${cur} ${MENU_STYLES[cur]}*\n1 Compact — categories, one screen\n2 Full — every command, one line each\n3 Card — header + doors\n4 Browse — native single-select category list (paginated, no mixed buttons)\n.menustyle 1|2|3|4${ctx.isAdmin || ctx.isOwner ? ' · add "group" to set group default' : ''}`);
  }
  if ((ctx.args[1] || '').toLowerCase() === 'group') {
    if (!ctx.isAdmin && !ctx.isOwner) return R('🎛️ Group default is admin-only. Your own style: .menustyle ' + n);
    (ctx.peace.db.groups[ctx.chat] ??= {}).menuStyle = n;
    return R(`🎛️ Group menu default: *${n} ${MENU_STYLES[n]}* (personal styles still win)`);
  }
  ctx.u.menuStyle = n;
  return R(`🎛️ Your menu: *${n} ${MENU_STYLES[n]}*. Try .menu`, ['.menu']);
}, { usage: '.menustyle 1|2|3|4 [group]' });

export const SMD_COMMANDS = C;
