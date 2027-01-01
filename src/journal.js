// Restart recovery (Batch 1 item 4): bounded pending-command
// journal, idempotency-keyed. A command that begins is journaled;
// completion removes it and (economy/destructive) records its key
// in a bounded done-ring. A restart finds yesterday's pending =
// interrupted commands: safe read-only ones may replay ONCE,
// economy/destructive NEVER auto-replay (they may have landed
// before the crash — replaying would double-apply), and the owner
// gets a back-online digest naming what was interrupted.
//
// Counter-design: retry/replay duplication. journalBegin on a
// completed key returns duplicate — the caller refuses instead of
// re-applying. Bounds: pending ≤100, done ≤200 keys, both in the
// persisted db so they survive the restart they exist for.
import { createHash } from 'node:crypto';

export const JOURNAL_PENDING_MAX = 100;
export const JOURNAL_DONE_MAX = 200;

// Read-only doors safe to replay after a restart (permission is
// still re-checked by normal dispatch — admin/owner commands are
// excluded at replay time by contract permission).
const SAFE = new Set(['ping', 'menu', 'help', 'wallet', 'balance',
  'bal', 'bank', 'profile', 'groupinfo', 'admins', 'stats',
  'delivery', 'settings', 'gcsettings', 'house', 'channel',
  'leaderboard', 'forbes', 'inventory', 'land', 'nextmove', 'today']);
const DESTRUCTIVE = new Set(['kick', 'remove', 'ban', 'fban', 'unban',
  'unfban', 'promote', 'demote', 'add', 'warn', 'resetwarn', 'block',
  'unblock', 'nuke', 'restart', 'stop', 'takemoney', 'addmoney',
  'mute', 'lock', 'revoke', 'delete', 'broadcast']);

export function commandKind(name, category = '') {
  const n = String(name || '').toLowerCase();
  if (SAFE.has(n)) return 'safe';
  if (DESTRUCTIVE.has(n)) return 'destructive';
  if (['economy', 'jianghu', 'arcade'].includes(category))
    return 'economy';
  return 'safe';
}

// Idempotency key for one command invocation. msgId distinguishes
// two identical fresh commands; retry/replay reuse the ORIGINAL
// key, which is what makes duplication detectable.
export const journalKey = ({ chat = '', from = '', text = '',
  msgId = '' } = {}) => createHash('sha256')
  .update(`${chat}|${from}|${String(text).trim().toLowerCase()}|${msgId}`)
  .digest('hex').slice(0, 24);

const KINDS = new Set(['safe', 'economy', 'destructive']);
const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
// Persisted state is untrusted (servercap15): a corrupt journal
// container/row crashed restart recovery outright, and a
// pre-existing oversized ring stayed oversized forever (lowmem).
// Sanitize on touch: valid rows kept (newest window), junk
// dropped, identity/text bounded, rings trimmed to their caps.
export function ensureJournal(db) {
  if (!db.journal || typeof db.journal !== 'object' ||
      Array.isArray(db.journal))
    db.journal = { pending: [], done: [] };
  const j = db.journal;
  j.pending = (Array.isArray(j.pending) ? j.pending.slice(-1000) : [])
    .filter(e => e && typeof e === 'object' &&
      typeof e.key === 'string' && e.key && e.key.length <= 128)
    .map(e => ({ key: e.key, chat: str(e.chat, 128),
      from: str(e.from, 128), text: str(e.text, 200),
      kind: KINDS.has(e.kind) ? e.kind : 'safe',
      at: Number.isFinite(e.at) ? e.at : 0 }))
    .slice(-JOURNAL_PENDING_MAX);
  j.done = (Array.isArray(j.done) ? j.done.slice(-2000) : [])
    .filter(e => e && typeof e === 'object' &&
      typeof e.key === 'string' && e.key && e.key.length <= 128)
    .map(e => ({ key: e.key,
      at: Number.isFinite(e.at) ? e.at : 0 }))
    .slice(-JOURNAL_DONE_MAX);
  return j;
}

export function journalBegin(db, entry) {
  const j = ensureJournal(db);
  if (!entry || typeof entry !== 'object' ||
      typeof entry.key !== 'string' || !entry.key ||
      entry.key.length > 128)
    return { duplicate: false, invalid: true };
  if (j.done.some(d => d.key === entry.key)) return { duplicate: true };
  if (j.pending.some(p => p.key === entry.key)) return { already: true };
  j.pending.push({ key: entry.key, chat: str(entry.chat, 128),
    from: str(entry.from, 128), text: str(entry.text, 200),
    kind: KINDS.has(entry.kind) ? entry.kind : 'safe',
    at: Number.isFinite(entry.at) ? entry.at : Date.now() });
  while (j.pending.length > JOURNAL_PENDING_MAX) j.pending.shift();
  return { duplicate: false };
}

export function journalComplete(db, key, kind = null) {
  const j = ensureJournal(db);
  if (typeof key !== 'string' || !key) return;
  if (!KINDS.has(kind)) kind = null;
  // Kind defaults to the pending entry's own kind — completing an
  // economy command always records its idempotency key.
  kind ??= j.pending.find(p => p.key === key)?.kind || 'safe';
  j.pending = j.pending.filter(p => p.key !== key);
  if (kind === 'economy' || kind === 'destructive') {
    if (!j.done.some(d => d.key === key))
      j.done.push({ key, at: Date.now() });
    while (j.done.length > JOURNAL_DONE_MAX) j.done.shift();
  }
}

// Pending entries a restart inherited = interrupted mid-flight.
// Consumes them (a second restart must not re-report/replay).
export function journalInterrupted(db) {
  const j = ensureJournal(db);
  const out = j.pending.splice(0, j.pending.length);
  return out;
}

export const journalIsDone = (db, key) =>
  ensureJournal(db).done.some(d => d.key === key);

// Back-online digest: honest about what replayed, what did not,
// and what the owner should re-issue by hand.
export function journalDigest(interrupted, replayed = []) {
  interrupted = (Array.isArray(interrupted) ? interrupted : [])
    .filter(e => e && typeof e === 'object')
    .map(e => ({ ...e, text: str(e.text, 200) }));
  replayed = (Array.isArray(replayed) ? replayed : [])
    .filter(e => e && typeof e === 'object')
    .map(e => ({ ...e, text: str(e.text, 200) }));
  if (!interrupted.length) return null;
  const held = interrupted.filter(e => e.kind !== 'safe');
  const lines = [`🥷 *Peace-xmd back online* — ${interrupted.length} ` +
    `command(s) were interrupted by the restart.`];
  if (replayed.length)
    lines.push(`🔁 Replayed once (read-only): ` +
      replayed.map(e => e.text.split(/\s+/)[0]).join(' · '));
  if (held.length) {
    lines.push(`⚠️ NOT replayed (economy/destructive — they may ` +
      `already have landed; re-issue by hand if needed):`);
    for (const e of held.slice(0, 10))
      lines.push(`• ${e.text.slice(0, 60)}`);
    if (held.length > 10) lines.push(`• …and ${held.length - 10} more`);
  }
  lines.push('Ledger: .delivery · Journal: .delivery journal');
  return lines.join('\n');
}
