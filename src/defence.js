// Defence detection (Stephanie direction 2027-01-01): own server-side,
// zero-token (pure deterministic, no AI call), name-not-JID display.
// Existing guards (antilink/antitag/antisticker/antipromote…) stay;
// this adds what was missing: flood warns that actually reach the
// kick limit, command-flood counting, coordinated-raid detection
// (many accounts, each under the per-user limit), and admin-event
// decisions that never silently trust an unknown author.
// Scale law (scale-flood proof): defence state is attacker-sized
// input — distinct-sender floods must not grow it unbounded or make
// every message scan it (20k senders was 47s CPU + 663KB persisted).
// Users capped LRU, sweep amortized, corrupt state sanitized.
const BIDI = /[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const CTRL = /[\u0000-\u001f\u007f]/g;
const RESERVED = new Set(['__proto__', 'constructor', 'prototype']);
export const DEFENCE_MAX_USERS = 1000;

// Display name for defence text: the person's name, never their
// JID/number. Garbage (digits-only, @-address, controls) -> 'member'.
export function defenceName(name) {
  const s = Array.from(String(name ?? '').replace(BIDI, '')
    .replace(CTRL, ' ').replace(/[*~`]/g, ' ')
    .replace(/\s+/g, ' ').trim()).slice(0, 40).join('').trim();
  if (!s || /^\+?[\d\s()-]+$/.test(s) || s.includes('@')) return 'member';
  return s;
}

export const FLOOD_LIMIT = 6;        // msgs per user per window
export const FLOOD_WINDOW_MS = 10000;
export const RAID_DISTINCT = 5;      // distinct senders…
export const RAID_TOTAL = 15;        // …sending this many in window
export const RAID_COOLDOWN_MS = 60000;

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const fin = v => (Number.isFinite(v) ? v : 0);
// Sanitized defence state: corrupt/legacy persisted shapes never
// throw and never poison; future timestamps are dropped, not kept
// forever by a negative age.
function state(g) {
  if (!isObj(g)) return null;
  if (!isObj(g.defence)) g.defence = { users: {}, events: [], lastRaid: 0 };
  const d = g.defence;
  if (!isObj(d.users)) d.users = {};
  if (!Array.isArray(d.events)) d.events = [];
  d.lastRaid = fin(d.lastRaid);
  return d;
}
const inWin = (t, now, ms) =>
  Number.isFinite(t) && now - t >= 0 && now - t < ms;

// Track one message in group defence state (mutates g.defence,
// migrates legacy g.flood). Returns {kind:'flood'|'raid'|null, …}.
// Bounded: users LRU-capped, events capped, sweep only when over
// cap — per-message cost stays flat under a distinct-sender flood.
export function trackDefence(g, from, now = Date.now()) {
  const d = state(g);
  if (!d || typeof from !== 'string' || !from || from.length > 128 ||
      RESERVED.has(from)) return { kind: null, distinct: 0, total: 0 };
  if (!Number.isFinite(now)) now = Date.now();
  if (isObj(g.flood) && !d.migrated) { d.migrated = true;
    for (const [k, v] of Object.entries(g.flood).slice(0, DEFENCE_MAX_USERS))
      if (Array.isArray(v) && !RESERVED.has(k))
        d.users[k] = v.filter(t => inWin(t, now, 60000)).slice(-FLOOD_LIMIT); }
  const prev = Array.isArray(d.users[from]) ? d.users[from] : [];
  const win = prev.filter(t => inWin(t, now, FLOOD_WINDOW_MS));
  win.push(now);
  delete d.users[from];            // LRU: reinsert as most-recent
  d.users[from] = win;
  d.events = d.events.filter(e => Array.isArray(e) &&
    typeof e[0] === 'string' && inWin(e[1], now, FLOOD_WINDOW_MS));
  d.events.push([from, now]);
  if (d.events.length > 300) d.events = d.events.slice(-300);
  const keys = Object.keys(d.users);
  if (keys.length > DEFENCE_MAX_USERS) {
    for (const k of keys)
      if (k !== from && !(Array.isArray(d.users[k]) &&
          d.users[k].some(t => inWin(t, now, 60000)))) delete d.users[k];
    const left = Object.keys(d.users);
    for (let i = 0; i < left.length - DEFENCE_MAX_USERS; i++)
      if (left[i] !== from) delete d.users[left[i]];
  }
  if (win.length >= FLOOD_LIMIT) { d.users[from] = [];
    return { kind: 'flood', count: win.length }; }
  const distinct = new Set(d.events.map(e => e[0])).size;
  if (distinct >= RAID_DISTINCT && d.events.length >= RAID_TOTAL &&
      now - d.lastRaid >= RAID_COOLDOWN_MS) {
    d.lastRaid = now;
    return { kind: 'raid', distinct, total: d.events.length };
  }
  return { kind: null, distinct, total: d.events.length };
}

export const JOIN_LIMIT = 8;         // joins per window…
export const JOIN_WINDOW_MS = 30000; // …in 30s = join flood

// Track group 'add' events (join flood was the named residual:
// raid joins were invisible and each earned a welcome message —
// the welcome itself became the spam). Bounded state, garbage
// participants ignored, 60s alert cooldown. Caller suppresses
// per-joiner welcomes while kind==='joinflood'; ban/foreign
// security checks still run per participant.
export function trackJoins(g, participants, now = Date.now()) {
  const d = state(g);
  if (!d) return { kind: null, count: 0 };
  if (!Number.isFinite(now)) now = Date.now();
  d.joins = (Array.isArray(d.joins) ? d.joins : [])
    .filter(t => inWin(t, now, JOIN_WINDOW_MS));
  const list = Array.isArray(participants) ? participants : [];
  // Scan bounded: a giant batch is already a flood at the cap.
  for (let i = 0; i < list.length && i < 1000 && d.joins.length < 100; i++)
    if (typeof list[i] === 'string' && list[i].includes('@'))
      d.joins.push(now);
  d.lastJoinAlert = fin(d.lastJoinAlert);
  if (d.joins.length >= JOIN_LIMIT &&
      (!d.lastJoinAlert || now - d.lastJoinAlert >= RAID_COOLDOWN_MS)) {
    d.lastJoinAlert = now;
    return { kind: 'joinflood', count: d.joins.length };
  }
  return { kind: null, count: d.joins.length };
}

// Admin-change decision. Unknown author is NOT silently trusted
// (old law): alert, do not revert what we cannot attribute —
// reverting an unattributed owner change would itself be the attack.
export function adminEventDecision({ action, author, trusted = [],
    antipromote = false, antidemote = false } = {}) {
  const guarded = (action === 'promote' && antipromote) ||
    (action === 'demote' && antidemote);
  if (!guarded) return { revert: false, alert: false, reason: 'unguarded' };
  if (!author || typeof author !== 'string')
    return { revert: false, alert: true, reason: 'author_unknown' };
  if (Array.isArray(trusted) && trusted.includes(author))
    return { revert: false, alert: false, reason: 'trusted' };
  return { revert: true, alert: true, reason: 'unauthorised' };
}

// Zero-token defence reply: named person, honest counts, tap doors
// (existing commands only — no census move). Garbage counts are
// named 'several', never NaN/Infinity/5000-char echoes.
const cnt = v => (Number.isFinite(v) && v >= 0
  ? String(Math.min(Math.floor(v), 100000)) : 'several');
export function defenceReply(kind, { name, warns, limit, distinct, total, count } = {}) {
  const who = defenceName(name);
  const buttons = [
    { label: '🛡️ Anti-spam', id: '.antispam on' },
    { label: '⚠️ Warnings', id: '.warnings' },
    { label: '🎒 Sticker packs', id: '.stickerpack' }];
  if (kind === 'joinflood') return { buttons,
    text: `🚨 *Join flood detected* — ${cnt(count)} people joined in 30s. Welcome messages paused for this wave; ban checks still running. Admins: check new joiners before they post.` };
  if (kind === 'raid') return { buttons,
    text: `🚨 *Raid pattern detected* — ${cnt(distinct)} accounts sent ${cnt(total)} messages in 10s. Admins: check new joiners; flood guard is counting every sender.` };
  if (Number.isFinite(warns) && Number.isFinite(limit) && warns >= limit)
    return { buttons,
      text: `🌊 *${who}* hit ${cnt(limit)} flood warnings — removed. Slow down next time.` };
  return { buttons,
    text: `🌊 *${who}*, slow down — flood warning ${cnt(warns)}/${cnt(limit)}.` };
}
