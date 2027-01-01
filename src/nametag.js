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

// ── Display-name rendering (successor slice) ─────────────────────
// 88 sites across 23 files build reply text as `@${jid.split('@')[0]}`.
// With mentions attached WhatsApp usually substitutes the contact
// name, but where it doesn't (captions, some clients, quoted/list
// surfaces) people read raw digits. Instead of editing every site,
// render at the one reply boundary: a known person's @digits becomes
// @DisplayName in text/caption/button labels, while their JID stays
// in mentions so the tag/notification semantics are intact.
// Unknown digits, nameless users and the freshUser default 'Player'
// keep @digits — the honest fallback, never an invented name.
// Realm name is pushName-sourced (engine ensureUser), so the chain
// realm name > pushName collapses to that one field.
const MAX_RENDER_TAGS = 200;

export function cleanDisplayName(raw) {
  const name = String(raw || '')
    .replace(/[\u0000-\u001f\u007f@*_~`]/g, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 40).trim();
  if (!name || name === 'Player') return '';
  if (!/[\p{L}]/u.test(name)) return ''; // digits/punct/emoji-only is not a name
  return name;
}

// digits -> { jid, name } for known users with a usable name.
// Phone JID wins its digits; a LID names its digits only when no
// phone user shares them (same ambiguity rule as fixLidMentions).
function nameByDigits(users) {
  const phone = new Map(), lid = new Map();
  let scanned = 0;
  for (const [jid, u] of Object.entries(users)) {
    if (++scanned > MAX_NAME_SCAN) break;
    const m = String(jid).match(/^(\d{7,15})@(s\.whatsapp\.net|lid)$/);
    if (!m) continue;
    const name = cleanDisplayName(u?.name);
    if (!name) continue;
    (m[2] === 'lid' ? lid : phone).set(m[1], { jid, name });
  }
  for (const [digits, hit] of lid)
    if (!phone.has(digits)) phone.set(digits, hit);
  return phone;
}

const TAG_RE = /(^|[^\w@])@(\d{7,15})\b/g;

export function renderDisplayNames(reply, users) {
  if (!reply || typeof reply !== 'object' || !users) return reply;
  const surfaces = [];
  if (typeof reply.text === 'string') surfaces.push(['text', reply.text]);
  if (typeof reply.media?.caption === 'string')
    surfaces.push(['caption', reply.media.caption]);
  for (const b of [...(reply.buttons || []), ...(reply.choices || [])])
    if (b && typeof b === 'object' && typeof b.label === 'string')
      surfaces.push(['label', b.label]);
  if (!surfaces.some(([, s]) => /@\d{7,15}\b/.test(s))) return reply;
  const byDigits = nameByDigits(users);
  if (!byDigits.size) return reply;
  const tagged = new Set();
  let rendered = 0;
  const render = s => s.replace(TAG_RE, (whole, pre, digits) => {
    const hit = byDigits.get(digits);
    if (!hit || rendered >= MAX_RENDER_TAGS) return whole;
    rendered++;
    tagged.add(hit.jid);
    return `${pre}@${hit.name}`;
  });
  if (typeof reply.text === 'string') reply.text = render(reply.text);
  if (typeof reply.media?.caption === 'string')
    reply.media.caption = render(reply.media.caption);
  for (const b of [...(reply.buttons || []), ...(reply.choices || [])])
    if (b && typeof b === 'object' && typeof b.label === 'string')
      b.label = render(b.label);
  if (tagged.size)
    reply.mentions = [...new Set([...(reply.mentions || []), ...tagged])];
  return reply;
}

// ── Direct-send rendering (successor slice) ──────────────────────
// Engine replies render names at the decorate boundary, but the
// adapter's ~123 direct sock.sendMessage calls bypass it — e.g.
// .getpp sent caption "@2348…" for a known person, tagall/listonline
// follow-ups likewise. Every direct send funnels through the one
// sock.sendMessage wrapper in whatsapp.js start(), so render there:
// Baileys payload { text | caption, mentions } gets the same
// @digits -> @DisplayName treatment, mentions intact (tagged JIDs
// added exactly as the engine boundary does), unknown/nameless keep
// honest @digits. Non-text payloads (delete/react/pin/sticker/poll/
// forward) and payloads with no @digits return untouched — no scan,
// 256MB-safe. Returns a shallow copy only when something changed;
// the caller's object is never mutated.
export function renderDirectSend(content, users) {
  if (!content || typeof content !== 'object' || !users) return content;
  const hasText = typeof content.text === 'string';
  const hasCaption = typeof content.caption === 'string';
  if (!hasText && !hasCaption) return content;
  const reply = {
    text: hasText ? content.text : undefined,
    media: hasCaption ? { caption: content.caption } : undefined,
    mentions: [...(content.mentions || [])],
  };
  renderDisplayNames(reply, users);
  const text = hasText ? reply.text : content.text;
  const caption = hasCaption ? reply.media.caption : content.caption;
  if (text === content.text && caption === content.caption &&
      reply.mentions.length === (content.mentions || []).length)
    return content;
  const out = { ...content, mentions: reply.mentions };
  if (hasText) out.text = text;
  if (hasCaption) out.caption = caption;
  return out;
}
