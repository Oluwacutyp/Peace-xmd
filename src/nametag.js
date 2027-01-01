// Name-not-JID identity UX (Stephanie/Merlin direction 2027-01-01):
// tag properly, never paste JIDs, command by name resolves.
//
// Before: every target command (.give/.rob/.profile/.ban/…) only
// understood a WhatsApp @mention. Typing the person's name —
// ".give Stephanie 500", ".profile Stephanie" — hit usage or
// "Unknown target", and the only workaround was pasting a raw
// number/JID. Now a unique display name in this realm resolves to
// that person exactly as a mention would; ambiguity is answered
// with candidate NAMES (never JIDs) and no action fires.
//
// Bounded for the 256MB tier: one pass over realm users, capped
// scan, capped candidates, no retained state.

const norm = s => String(s || '').normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

export const MAX_NAME_SCAN = 5000;
export const MAX_NAME_CANDIDATES = 5;

// users: { jid: { name } } realm map. arg: raw text after command.
// Returns { jid, name, consumed } on a unique match,
// { ambiguous: [names] } when several people match, else null.
// Longest exact full-name prefix wins (".give Mary Jane 500");
// otherwise a unique name-prefix (".profile Steph") resolves.
export function resolveByName(users, arg) {
  const tokens = norm(String(arg || '').replace(/^@+/, '')).split(' ')
    .filter(Boolean).slice(0, 4);
  if (!tokens.length || !users || typeof users !== 'object') return null;
  const rows = [];
  let scanned = 0;
  for (const [jid, u] of Object.entries(users)) {
    if (++scanned > MAX_NAME_SCAN) break;
    const name = String(u?.name || '').trim();
    const n = norm(name);
    if (n) rows.push({ jid, name, n });
  }
  if (!rows.length) return null;
  for (let take = Math.min(3, tokens.length); take >= 1; take--) {
    const q = tokens.slice(0, take).join(' ');
    if (/^\d+$/.test(q)) continue; // amounts are not names
    const exact = rows.filter(r => r.n === q);
    if (exact.length === 1)
      return { jid: exact[0].jid, name: exact[0].name, consumed: take };
    if (exact.length > 1)
      return { ambiguous: exact.slice(0, MAX_NAME_CANDIDATES).map(r => r.name) };
  }
  const q = tokens[0];
  if (q.length < 3 || /^\d+$/.test(q)) return null;
  const pref = rows.filter(r => r.n.startsWith(q) ||
    r.n.split(' ').some(w => w.startsWith(q)));
  if (pref.length === 1)
    return { jid: pref[0].jid, name: pref[0].name, consumed: 1 };
  if (pref.length > 1)
    return { ambiguous: pref.slice(0, MAX_NAME_CANDIDATES).map(r => r.name) };
  return null;
}

// Commands whose target may be named instead of tagged. Core
// economy doors plus anything whose registry text promises @user.
const CORE_TARGET = new Set(['give', 'pay', 'rob', 'clash', 'shoot',
  'joint', 'profile', 'level', 'rank', 'rps', 'ttt', 'warn', 'warnings',
  'resetwarn', 'ban', 'fban', 'unban', 'block', 'unblock',
  'addmoney', 'takemoney', 'promote', 'demote', 'kick', 'remove']);
export const isTargetCommand = (cmd, meta) =>
  CORE_TARGET.has(cmd) ||
  /@(user|ally|target|member)\b/.test(`${meta?.usage || ''} ${meta?.desc || ''}`);

// Reply mention correction: decorateReply tags every @digits as a
// phone JID. When those digits belong to a known LID user (and no
// known phone user shares them), the phone JID is a wrong-person
// tag — swap it for the real LID so the tag lands on its person.
export function fixLidMentions(reply, users) {
  if (!reply?.mentions?.length || !users) return reply;
  const byDigits = new Map();
  let scanned = 0;
  for (const jid of Object.keys(users)) {
    if (++scanned > MAX_NAME_SCAN) break;
    const m = String(jid).match(/^(\d+)@(s\.whatsapp\.net|lid)$/);
    if (m) byDigits.set(m[1], [...(byDigits.get(m[1]) || []), jid]);
  }
  reply.mentions = [...new Set(reply.mentions.map(jid => {
    const m = String(jid).match(/^(\d+)@s\.whatsapp\.net$/);
    if (!m) return jid;
    const known = byDigits.get(m[1]) || [];
    const lid = known.find(k => k.endsWith('@lid'));
    return lid && !known.some(k => k.endsWith('@s.whatsapp.net'))
      ? lid : jid;
  }))];
  return reply;
}
