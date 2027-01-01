// Defence detection (Stephanie direction 2027-01-01): own server-side,
// zero-token (pure deterministic, no AI call), name-not-JID display.
// Existing guards (antilink/antitag/antisticker/antipromote…) stay;
// this adds what was missing: flood warns that actually reach the
// kick limit, command-flood counting, coordinated-raid detection
// (many accounts, each under the per-user limit), and admin-event
// decisions that never silently trust an unknown author.
const BIDI = /[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
const CTRL = /[\u0000-\u001f\u007f]/g;

// Display name for defence text: the person's name, never their
// JID/number. Garbage (digits-only, @-address, controls) -> 'member'.
export function defenceName(name) {
  const s = String(name ?? '').replace(BIDI, '').replace(CTRL, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 40);
  if (!s || /^\+?[\d\s()-]+$/.test(s) || s.includes('@')) return 'member';
  return s;
}

export const FLOOD_LIMIT = 6;        // msgs per user per window
export const FLOOD_WINDOW_MS = 10000;
export const RAID_DISTINCT = 5;      // distinct senders…
export const RAID_TOTAL = 15;        // …sending this many in window
export const RAID_COOLDOWN_MS = 60000;

// Track one message in group defence state (mutates g.defence,
// migrates legacy g.flood). Returns {kind:'flood'|'raid'|null, …}.
// Bounded: events capped, stale users pruned — flood state itself
// must never become the memory attack.
export function trackDefence(g, from, now = Date.now()) {
  const d = (g.defence ??= { users: {}, events: [], lastRaid: 0 });
  if (g.flood && !d.migrated) { d.migrated = true;
    for (const [k, v] of Object.entries(g.flood))
      if (Array.isArray(v)) d.users[k] = v.filter(t => Number.isFinite(t)); }
  const win = (d.users[from] = (d.users[from] || [])
    .filter(t => now - t < FLOOD_WINDOW_MS));
  win.push(now);
  d.events = d.events.filter(e => now - e[1] < FLOOD_WINDOW_MS);
  d.events.push([from, now]);
  if (d.events.length > 300) d.events = d.events.slice(-300);
  for (const k of Object.keys(d.users))
    if (!d.users[k].some(t => now - t < 60000)) delete d.users[k];
  if (win.length >= FLOOD_LIMIT) { d.users[from] = [];
    return { kind: 'flood', count: win.length }; }
  const distinct = new Set(d.events.map(e => e[0])).size;
  if (distinct >= RAID_DISTINCT && d.events.length >= RAID_TOTAL &&
      now - (d.lastRaid || 0) >= RAID_COOLDOWN_MS) {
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
  const d = (g.defence ??= { users: {}, events: [], lastRaid: 0 });
  d.joins = (Array.isArray(d.joins) ? d.joins : [])
    .filter(t => Number.isFinite(t) && now - t < JOIN_WINDOW_MS);
  const valid = (Array.isArray(participants) ? participants : [])
    .filter(p => typeof p === 'string' && p.includes('@'));
  for (let i = 0; i < valid.length; i++) d.joins.push(now);
  if (d.joins.length > 100) d.joins = d.joins.slice(-100);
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
  if (!author) return { revert: false, alert: true, reason: 'author_unknown' };
  if (trusted.includes(author))
    return { revert: false, alert: false, reason: 'trusted' };
  return { revert: true, alert: true, reason: 'unauthorised' };
}

// Zero-token defence reply: named person, honest counts, tap doors
// (existing commands only — no census move).
export function defenceReply(kind, { name, warns, limit, distinct, total, count } = {}) {
  const who = defenceName(name);
  const buttons = [
    { label: '🛡️ Anti-spam', id: '.antispam on' },
    { label: '⚠️ Warnings', id: '.warnings' },
    { label: '🎒 Sticker packs', id: '.stickerpack' }];
  if (kind === 'joinflood') return { buttons,
    text: `🚨 *Join flood detected* — ${count} people joined in 30s. Welcome messages paused for this wave; ban checks still running. Admins: check new joiners before they post.` };
  if (kind === 'raid') return { buttons,
    text: `🚨 *Raid pattern detected* — ${distinct} accounts sent ${total} messages in 10s. Admins: check new joiners; flood guard is counting every sender.` };
  if (warns >= limit) return { buttons,
    text: `🌊 *${who}* hit ${limit} flood warnings — removed. Slow down next time.` };
  return { buttons,
    text: `🌊 *${who}*, slow down — flood warning ${warns}/${limit}.` };
}
