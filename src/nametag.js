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
export function resolveByName(users, arg, { exactOnly = false } = {}) {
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
      return { ambiguous: candidateLabels(exact.slice(0, MAX_NAME_CANDIDATES)) };
  }
  if (exactOnly) return null;
  const q = tokens[0];
  if (q.length < 3 || /^\d+$/.test(q)) return null;
  const pref = rows.filter(r => r.n.startsWith(q) ||
    r.n.split(' ').some(w => w.startsWith(q)));
  if (pref.length === 1)
    return { jid: pref[0].jid, name: pref[0].name, consumed: 1 };
  if (pref.length > 1)
    return { ambiguous: candidateLabels(pref.slice(0, MAX_NAME_CANDIDATES)) };
  return null;
}

// Commands whose target may be named instead of tagged. Core
// economy doors plus anything whose registry text promises @user.
// Name-door audit 2027-01-01: .title/.elderlaw promised @user only
// inside handler usage (registry text silent), .iq/.roast/
// .compliment took a person but never tagged them, and the alias
// .warncount missed the core set its primary .warnings was in.
// .setwelcome/.setgoodbye mention @user as a TEMPLATE placeholder —
// resolving a name there would eat the first word of the template.
const CORE_TARGET = new Set(['give', 'pay', 'rob', 'clash', 'shoot',
  'joint', 'profile', 'level', 'rank', 'rps', 'ttt', 'warn', 'warnings',
  'resetwarn', 'ban', 'fban', 'unban', 'block', 'unblock',
  'addmoney', 'takemoney', 'promote', 'demote', 'kick', 'remove',
  'title', 'elderlaw', 'iq', 'roast', 'compliment', 'tag', 'unfban']);
const NEVER_TARGET = new Set(['setwelcome', 'setgoodbye']);
export const isTargetCommand = (cmd, meta) =>
  !NEVER_TARGET.has(cmd) && !NEVER_TARGET.has(meta?.name) &&
  (CORE_TARGET.has(cmd) || CORE_TARGET.has(meta?.name) ||
  /@(user|ally|target|member|guest)\b/.test(`${meta?.usage || ''} ${meta?.desc || ''}`));

// Subcommand doors: ".fame bond @user", ".clan invite @member" —
// the person is named AFTER a subcommand word, so first-token
// resolution never saw them and every such door demanded a tag.
// Audited from handler usage strings across src/ (2027-01-01);
// bounded static map, no scan. Longest prefix wins; when the
// subcommand form finds no name the engine falls back to direct
// resolution (".sudo Del" can still mean a person called Del).
export const SUBCOMMAND_DOORS = {
  addowner: [['del']], antiduel: [['challenge']],
  arena: [['challenge']],
  bunker: [['eject']],
  clan: [['demote'], ['invite'], ['promote'], ['withdraw', '+']],
  companion: [['contract']], court: [['bail'], ['rescue']],
  elderlaw: [['proxy']],
  fame: [['bond']], family: [['knight']],
  federation: [['admin', 'remove'], ['admin'], ['transfer']],
  forgeryappeal: [['vote']],
  heirduel: [['challenge']], heirinherit: [['designate']],
  hotpotato: [['pass']],
  hunterguild: [['investigate']], icu: [['visit']],
  importaccount: [['approve']], knights: [['appoint'], ['dismiss']],
  mayor: [['vote']], mayorbudget: [['support']],
  mayortax: [['regent', 'appoint']],
  mountrace: [['challenge']], packrules: [['promise']],
  patentsuit: [['sue']], poisoncraft: [['strike']],
  poisonpatent: [['duel', 'challenge']],
  provenancetrial: [['trial']],
  releaselaw: [['compound'], ['grow']],
  renewalratify: [['auth', 'judge']],
  reprieveclaim: [['claim'], ['compoundclaim']],
  reprievecompound: [['compound'], ['grow']],
  reprievedividend: [['dividend'], ['mark']],
  reprievepool: [['pool']], rivalheir: [['steal']],
  royaltyappeal: [['teach']],
  royaltyprecedent: [['lineage'], ['pass']],
  splitreunion: [['lendfee', '*'], ['fee', '*'], ['lend', '*']],
  stableleague: [['marry', 'propose']], sudo: [['del']],
  syndicatesplit: [['lend', '*'], ['loan', '*']],
  taxappeal: [['election', 'vote'], ['support']],
  traitsteal: [['player']],
  treatyrenewal: [['auth', 'judge']],
  vehicle: [['race']], vendettaboard: [['post']],
};
// servercap33: the map above missed every documented
// ".cmd sub @person" door added after the first audit (arena/
// vehicle escrow, court bail/rescue, reprievepool pool, mayor
// vote, the novel appeal/teach/lineage doors…), so those doors
// demanded a tag while ".fame bond Stephanie" worked — a
// name-not-JID dead end, and ".court bail Bola" answered Unknown.
// '*' is the numeric lot slot in ".syndicatesplit lend 1 @borrower":
// the name sits after the amount, and only a number is skipped.
// UX42: the optional-rider doors (".reprievedividend dividend
// [@rider]", ".reprievecompound compound [@rider]",
// ".reprieveclaim claim [@rider]", ".releaselaw compound
// [@rider]") were missing, so a typed rider name was silently
// ignored and the handler acted on the FIRST pool the backer
// funded — ".reprieveclaim claim Chidi" settled the Bola share.
// ".clan withdraw <amount> [@member]" likewise refused the name
// form while the mention paid. '+' is the canonical amount slot
// (plain integer, decimal k/m, or all — mirroring syndicate amt);
// only an amount is skipped, never a name.
const AMOUNT_SLOT = /^([1-9]\d{0,14}|[1-9]\d*(\.\d{1,3})?[km]|all)$/;
export function subcommandDoorOffset(cmd, meta, arg) {
  const doors = SUBCOMMAND_DOORS[cmd] || SUBCOMMAND_DOORS[meta?.name];
  if (!doors) return 0;
  const tokens = String(arg || '').trim().toLowerCase().split(/\s+/);
  let best = 0;
  for (const door of doors)
    if (door.length > best && door.every((w, i) =>
      w === '*' ? /^\d+$/.test(tokens[i] || '')
        : w === '+' ? AMOUNT_SLOT.test(tokens[i] || '')
        : tokens[i] === w))
      best = door.length;
  return best;
}

// Mediavault door: ".mediavault [voice|photo|video]
// [today|yesterday|1am-2pm|last 3h] [@user] [caption word]" —
// the person is named AFTER filter words, so first-token
// resolution never saw them and the name fused into the caption
// query (".mediavault voice today Stephanie galaxy" found
// nothing). Bounded static filter grammar mirroring
// mediavault.js (kind aliases + timeline words); returns how
// many leading tokens are filters, or -1 when the first token
// is a subcommand (off/on/purge/resend) or no filter leads.
// The engine resolves an EXACT full name at that offset only,
// so a caption word after the filters is never eaten as a
// person; no exact hit leaves the caption search untouched.
const VAULT_KIND_WORDS = new Set(['voice', 'voices', 'vn', 'audio',
  'photo', 'photos', 'image', 'images', 'pic', 'video', 'videos',
  'gif', 'doc', 'document', 'sticker', 'stickers']);
const VAULT_SUBCOMMANDS = new Set(['off', 'on', 'purge', 'resend']);
const VAULT_CLOCK = /^\d{1,2}(:\d{2})?(am|pm)?$/;
export function mediavaultNameOffset(cmd, meta, arg) {
  if (cmd !== 'mediavault' && meta?.name !== 'mediavault') return -1;
  const tokens = String(arg || '').trim().toLowerCase().split(/\s+/)
    .filter(Boolean);
  if (!tokens.length || VAULT_SUBCOMMANDS.has(tokens[0])) return -1;
  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i];
    if (VAULT_KIND_WORDS.has(t) || t === 'today' || t === 'yesterday'
      || /^\d{4}-\d{2}-\d{2}$/.test(t)) { i++; continue; }
    if (t === 'last' && /^\d+(h|hr|hours?|m|min|minutes?|d|days?)$/
      .test(tokens[i + 1] || '')) { i += 2; continue; }
    if (/^\d{1,2}(:\d{2})?(am|pm)?[-\u2013]\d{1,2}(:\d{2})?(am|pm)?$/.test(t))
      { i++; continue; }
    if (VAULT_CLOCK.test(t) && (tokens[i + 1] === '-' || tokens[i + 1] === 'to'
      || tokens[i + 1] === '\u2013') && VAULT_CLOCK.test(tokens[i + 2] || ''))
      { i += 3; continue; }
    break;
  }
  return i > 0 && i < tokens.length ? i : -1;
}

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
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff@*_~`]/g, ' ')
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

// Tag forms: @digits (never the head of a JID — @digits@g.us stays
// exactly as typed), raw digits@s.whatsapp.net / digits@lid, and
// the leading-@ form people paste from tag lists. Combined into
// ANY_TAG_RE below.

// Duplicate display names in ONE message rendered identically —
// "@Stephanie vs @Stephanie", mentions carrying identity nobody
// could read. When two distinct known people sharing a name both
// render in the same message, each gains a short honest
// distinguisher: the last digits of their own number, extended
// only until the colliding set separates (never a raw JID). A
// lone Stephanie, or the same Stephanie twice, stays plain
// @Stephanie. Command-by-name ambiguity uses the same labels, so
// candidates are never an identical-name list.
function dupLabels(hits) {
  const byName = new Map();
  for (const hit of hits) {
    const key = norm(hit.name);
    if (!byName.has(key)) byName.set(key, new Map());
    byName.get(key).set(hit.jid, hit);
  }
  const labels = new Map();
  for (const group of byName.values()) {
    const people = [...group.values()];
    if (people.length < 2) {
      if (people.length) labels.set(people[0].jid, people[0].name);
      continue;
    }
    let len = 4;
    const digitsOf = h => String(h.jid).split('@')[0];
    const suffix = h => digitsOf(h).slice(-len);
    // Extend only while different numbers still share a suffix;
    // identical digits (phone/LID twins) split by the LID mark.
    while (len < 10 && people.some((a, i) => people.some((b, j) =>
      j > i && digitsOf(a) !== digitsOf(b) &&
      suffix(a) === suffix(b)))) len++;
    for (const h of people) {
      const lid = String(h.jid).endsWith('@lid') &&
        people.some(o => o !== h &&
          String(o.jid).split('@')[0] === String(h.jid).split('@')[0]);
      labels.set(h.jid, `${h.name} (…${suffix(h)}${lid ? ' LID' : ''})`);
    }
  }
  return labels;
}
function candidateLabels(rows) {
  const labels = dupLabels(rows.map(r =>
    ({ jid: r.jid, name: cleanDisplayName(r.name) || r.name })));
  return rows.map(r => labels.get(r.jid) || r.name);
}
// One left-to-right pass over all three tag forms, so the
// duplicate pre-scan counts occurrences in exactly render order.
const ANY_TAG_RE = new RegExp(
  '(^|[^\\w@])(?:@(\\d{7,15})@(s\\.whatsapp\\.net|lid)(?![\\w.-])' +
  '|(\\d{7,15})@(s\\.whatsapp\\.net|lid)(?![\\w.-])' +
  '|@(\\d{7,15})(?![\\w@]))', 'g');
function hitOf(m, byDigits, byJid) {
  if (m[2]) return byJid.get(`${m[2]}@${m[3]}`);
  if (m[4]) return byJid.get(`${m[4]}@${m[5]}`);
  return byDigits.get(m[6]);
}
function scanHits(strings, byDigits, byJid) {
  const hits = [];
  for (const s of strings) {
    for (const m of String(s).matchAll(ANY_TAG_RE)) {
      const hit = hitOf(m, byDigits, byJid);
      if (hit) hits.push(hit);
      if (hits.length >= MAX_RENDER_TAGS) return hits;
    }
  }
  return hits;
}
// Exact JID -> { jid, name }: a typed raw JID names only its own
// suffix twin — phone digits that happen to equal a known LID (or
// vice versa) are a different person until proven otherwise, so
// raw-JID rendering never resolves by digits alone.
function nameByJid(users) {
  const map = new Map();
  let scanned = 0;
  for (const [jid, u] of Object.entries(users)) {
    if (++scanned > MAX_NAME_SCAN) break;
    if (!/^\d{7,15}@(s\.whatsapp\.net|lid)$/.test(jid)) continue;
    const name = cleanDisplayName(u?.name);
    if (name) map.set(jid, { jid, name });
  }
  return map;
}
// Remaining reply surfaces (2027-01-01 audit): cardTitle, poll
// question/options, nativeCard title/body, list sections/rows and
// header/footer/title/body kept raw @digits while text rendered
// names; a known raw JID in text stayed a JID. Render all of them
// at this boundary; ids/urls are never touched.
const TEXT_FIELDS = ['text', 'cardTitle', 'title', 'body', 'header',
  'footer', 'caption', 'label', 'description', 'question',
  'subtitle', 'name', 'buttonText', 'displayText', 'displayName',
  'address'];
function collectSurfaces(reply) {
  const out = [];
  const seen = new Set();
  const walk = (obj, depth) => {
    if (!obj || typeof obj !== 'object' || depth > 4 || seen.has(obj)) return;
    seen.add(obj);
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'id' || k === 'url' || k === 'mentions') continue;
      if (typeof v === 'string' && TEXT_FIELDS.includes(k)) out.push([obj, k]);
      else if ((k === 'options' || k === 'values') && Array.isArray(v))
        v.forEach((s, i) => { if (typeof s === 'string') out.push([v, i]); });
      else if (v && typeof v === 'object') walk(v, depth + 1);
    }
  };
  walk(reply, 0);
  return out.slice(0, 500);
}

export function renderDisplayNames(reply, users) {
  if (!reply || typeof reply !== 'object' || !users) return reply;
  const surfaces = collectSurfaces(reply);
  if (!surfaces.some(([o, k]) => /@\d{7,15}\b|\d{7,15}@(s\.whatsapp\.net|lid)\b/.test(o[k])))
    return reply;
  const byDigits = nameByDigits(users);
  const byJid = nameByJid(users);
  if (!byDigits.size && !byJid.size) return reply;
  const tagged = new Set();
  let rendered = 0;
  const labels = dupLabels(scanHits(
    surfaces.map(([o, k]) => o[k]), byDigits, byJid));
  const render = s => s.replace(ANY_TAG_RE, (whole, pre, ...rest) => {
    const hit = hitOf([whole, pre, ...rest], byDigits, byJid);
    if (!hit || rendered >= MAX_RENDER_TAGS) return whole;
    rendered++; tagged.add(hit.jid);
    return `${pre}@${labels.get(hit.jid) || hit.name}`;
  });
  for (const [obj, key] of surfaces) obj[key] = render(obj[key]);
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
  // Remaining direct surfaces (2027-01-01 audit): plain-poll
  // name/values (pollv6 non-extended + fallback), contacts
  // displayName, list footer/title/buttonText/sections and
  // location name/address kept raw @digits for a known person —
  // only text/caption rendered. Clone the nested shapes that can
  // carry text (vcard/rowId/id never touched), render the clone
  // through the reply boundary, caller never mutated.
  const clone = v => (v && typeof v === 'object' && !Buffer.isBuffer(v)
    ? (Array.isArray(v) ? v.map(clone) : { ...v }) : v);
  const reply = { mentions: [...(content.mentions || [])] };
  const keys = ['text', 'caption', 'footer', 'title', 'buttonText',
    'poll', 'contacts', 'sections', 'location'];
  let any = false;
  for (const k of keys) {
    if (content[k] == null) continue;
    reply[k] = clone(content[k]);
    if (k === 'poll' && reply.poll && typeof reply.poll === 'object')
      reply.poll = { ...reply.poll,
        values: Array.isArray(reply.poll.values) ? [...reply.poll.values] : reply.poll.values };
    if (k === 'sections' && Array.isArray(reply.sections))
      reply.sections = reply.sections.map(s => ({ ...s,
        rows: Array.isArray(s?.rows) ? s.rows.map(r => ({ ...r })) : s?.rows }));
    any = true;
  }
  if (!any) return content;
  const before = JSON.stringify(reply);
  renderDisplayNames(reply, users);
  if (JSON.stringify(reply) === before) return content;
  const out = { ...content, mentions: reply.mentions };
  for (const k of keys) if (k in reply) out[k] = reply[k];
  return out;
}

// ── Relay rendering (successor slice) ────────────────────────────
// Engine replies and direct sendMessage payloads render names, but
// raw relayMessage proto payloads bypass both: group-status text,
// enccomment parent conversation, poll-v6 question/options,
// interactive-card body/header/buttons, docthumb card title — any
// @digits in user-typed or builder text stayed digits for a known
// person. Every relay funnels through the one sock.relayMessage
// wrapper in whatsapp.js start(), so render there: whitelist proto
// text fields only (never ids, urls, vcards, quoted originals),
// mentions merged into contextInfo.mentionedJid where the container
// supports it, unknown/nameless keep honest @digits. Bounded walk
// (depth/nodes), no scan when no @digits present, 256MB-safe.
// Mutates the generated proto object in place (callers relay it
// immediately); returns it either way.
const RELAY_TEXT_KEYS = new Set(['conversation', 'text', 'caption',
  'title', 'subtitle', 'description', 'footerText', 'buttonText',
  'optionName', 'name', 'label', 'displayName', 'address', 'message']);
const RELAY_SKIP_KEYS = new Set(['quotedMessage', 'vcard',
  'messageContextInfo', 'encPayload', 'encIv']);
const RELAY_MENTION_CONTAINERS = new Set(['extendedTextMessage',
  'interactiveMessage', 'imageMessage', 'videoMessage',
  'documentMessage', 'listMessage', 'buttonsMessage',
  'templateMessage']);
const MAX_RELAY_DEPTH = 10;
const MAX_RELAY_NODES = 1000;

export function renderRelayMessage(message, users) {
  if (!message || typeof message !== 'object' || !users) return message;
  // Collect whitelist surfaces first: no @digits -> untouched, no scan.
  const surfaces = []; // { obj, key, container }
  let nodes = 0;
  const walk = (node, depth, container) => {
    if (!node || typeof node !== 'object' || depth > MAX_RELAY_DEPTH)
      return;
    if (Buffer.isBuffer(node) || node instanceof Uint8Array) return;
    if (++nodes > MAX_RELAY_NODES) return;
    if (Array.isArray(node)) {
      for (const v of node) walk(v, depth + 1, container);
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (RELAY_SKIP_KEYS.has(key)) continue;
      if (typeof value === 'string' && RELAY_TEXT_KEYS.has(key))
        surfaces.push({ obj: node, key, container });
      else if (key === 'buttonParamsJson' && typeof value === 'string')
        surfaces.push({ obj: node, key, container, json: true });
      else if (value && typeof value === 'object')
        walk(value, depth + 1,
          RELAY_MENTION_CONTAINERS.has(key) ? value : container);
    }
  };
  walk(message, 0, null);
  const hasTag = s => /@\d{7,15}\b|\d{7,15}@(s\.whatsapp\.net|lid)\b/.test(s);
  if (!surfaces.some(s => hasTag(s.obj[s.key]))) return message;
  const byDigits = nameByDigits(users);
  const byJid = nameByJid(users);
  if (!byDigits.size && !byJid.size) return message;
  let rendered = 0;
  const taggedByContainer = new Map();
  const surfaceText = s => {
    if (!s.json) return s.obj[s.key];
    try { return JSON.parse(s.obj[s.key])?.display_text || ''; }
    catch { return ''; }
  };
  const labels = dupLabels(scanHits(
    surfaces.map(surfaceText), byDigits, byJid));
  const note = (hit, container) => {
    rendered++;
    if (container) {
      if (!taggedByContainer.has(container))
        taggedByContainer.set(container, new Set());
      taggedByContainer.get(container).add(hit.jid);
    }
    return `@${labels.get(hit.jid) || hit.name}`;
  };
  // Raw typed JIDs resolve by exact JID only (never digits alone);
  // @digits keeps the phone-wins/LID-fallback rule. Unknown raw
  // JIDs stay exactly as typed — honest, never invented.
  const render = (s, container) => s.replace(ANY_TAG_RE,
    (whole, pre, ...rest) => {
      const hit = hitOf([whole, pre, ...rest], byDigits, byJid);
      return hit && rendered < MAX_RENDER_TAGS
        ? `${pre}${note(hit, container)}` : whole;
    });
  for (const s of surfaces) {
    if (s.json) {
      let parsed;
      try { parsed = JSON.parse(s.obj[s.key]); } catch { continue; }
      if (typeof parsed?.display_text !== 'string' ||
          !hasTag(parsed.display_text)) continue;
      const out = render(parsed.display_text, s.container);
      if (out !== parsed.display_text) {
        parsed.display_text = out;
        s.obj[s.key] = JSON.stringify(parsed);
      }
    } else if (hasTag(s.obj[s.key])) {
      s.obj[s.key] = render(s.obj[s.key], s.container);
    }
  }
  for (const [container, tagged] of taggedByContainer) {
    container.contextInfo = container.contextInfo || {};
    const existing = Array.isArray(container.contextInfo.mentionedJid)
      ? container.contextInfo.mentionedJid : [];
    container.contextInfo.mentionedJid =
      [...new Set([...existing, ...tagged])].slice(0, 50);
  }
  return message;
}
