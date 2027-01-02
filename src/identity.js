// WhatsApp identity variants — one person, several addresses.
//
// Live 2026-12-31: bot was group creator + sole admin, yet every
// adminOnly command replied "Make Peace-xmd an admin first." Cause:
// in LID-addressed groups Baileys participant rows carry
// { id: '<lid>@lid', phoneNumber: '<phone>@s.whatsapp.net', admin }
// (or the mirror: phone id + lid field), while the adapter compared
// p.id === '<bot phone>@s.whatsapp.net' exactly — never equal.
// Same family as the groupinfo 3-vs-2 member double-count.
//
// Rule: a person matches if ANY of their address variants matches
// ANY variant we hold for them, device suffixes (:12) stripped.
import { normalizeJid } from './selfchat.js';

export const jidVariants = ids => [...new Set(
  (Array.isArray(ids) ? ids : [ids]).filter(Boolean).map(normalizeJid))];

// Every address a participant row carries: id + lid + phoneNumber.
export const participantIds = p => jidVariants([p?.id, p?.lid, p?.phoneNumber]);

export function samePerson(participant, ids) {
  const mine = new Set(participantIds(participant));
  return jidVariants(ids).some(id => mine.has(id));
}

// Is any of `ids` (phone and/or LID variants of one person) an admin
// in this participant list?
export function participantAdmin(participants, ids) {
  if (!Array.isArray(participants) || !participants.length) return false;
  return participants.some(p => p?.admin && samePerson(p, ids));
}

// Canonical display id for a participant: phone JID when known.
export const participantCanonical = p => {
  // servercap18: object p.id passed through and tagOf crashed on
  // .split — the exact crash family jidOf exists to prevent.
  const phone = participantIds(p).find(id => id.endsWith('@s.whatsapp.net'));
  if (phone) return phone;
  return typeof p?.id === 'string' ? normalizeJid(p.id.slice(0, 128)) : '';
};

// ── Crash fix 2026-12-31 ─────────────────────────────────────────────
// group-participants.update from the offline queue delivered participant
// OBJECTS ({id/lid/phoneNumber}), not JID strings; p.split('@') threw
// TypeError and killed the process — bot down live. Rule: anything that
// might be a participant/JID goes through jidOf() before .split('@').

// Canonical JID string from a string JID or participant object; '' if none.
export function jidOf(x) {
  if (typeof x === 'string') return normalizeJid(x) || '';
  if (x && typeof x === 'object') return participantCanonical(x) || '';
  return '';
}

// '@2348…' display tag, never throws.
export const tagOf = x => '@' + (jidOf(x).split('@')[0] || 'unknown');

// Participant list (strings and/or objects) -> deduped canonical JID strings.
export const normalizeParticipants = list =>
  [...new Set((Array.isArray(list) ? list : []).map(jidOf).filter(Boolean))];

// One bad event must never kill the bot: log and continue. Installed once.
let guardsInstalled = false;
export function installProcessGuards(proc = process, log = console.error) {
  if (guardsInstalled) return false;
  guardsInstalled = true;
  proc.on('unhandledRejection', err =>
    log(`[guard] unhandledRejection (continuing): ${err?.stack || err}`));
  proc.on('uncaughtException', err => {
    log(`[guard] uncaughtException: ${err?.stack || err}`);
    // Fatal: flush + exit for clean supervisor restart (audit P1).
    // PEACE_FATAL_EXIT=off keeps legacy continue behaviour.
    if (process.env.PEACE_FATAL_EXIT !== 'off') {
      try { globalThis.__peaceFlush?.(); } catch {}
      setTimeout(() => proc.exit?.(1), 250).unref?.();
    }
  });
  for (const sig of ['SIGTERM', 'SIGINT'])
    proc.on?.(sig, () => { try { globalThis.__peaceFlush?.(); } catch {}
      setTimeout(() => proc.exit?.(0), 250).unref?.(); });
  return true;
}

// ── Identity graph (Batch 1 item 6) ─────────────────────────────────
// One person, several addresses: LID, phone JID, device-suffixed
// forms, pushname. Merge ONLY on strong keys — a LID↔phone pair
// WhatsApp itself reported (participantAlt/remoteJidAlt/participant
// row). Pushname/device alone NEVER merges two people: two members
// called Stephanie, or one phone shared by family, stay distinct.
// Counter-design: a LID already mapped to a phone refuses a second
// phone (conflict keeps the first mapping — no silent re-merge),
// and the persisted map is bounded (oldest evicted).
export const IDENTITY_MAX = 5000;
const LID_RE = /^\d{3,20}@lid$/;
const PHONE_RE = /^\d{3,15}@s\.whatsapp\.net$/;

export function learnIdentityLink(db, a, b) {
  // servercap18: null db / corrupt string identity crashed the
  // message path; a corrupt map resets instead of killing the bot.
  if (!db || typeof db !== 'object') return { linked: false, reason: 'no db' };
  if (!db.identity || typeof db.identity !== 'object' || Array.isArray(db.identity))
    db.identity = {};
  const x = normalizeJid(a || ''), y = normalizeJid(b || '');
  const lid = LID_RE.test(x) ? x : LID_RE.test(y) ? y : null;
  const phone = PHONE_RE.test(x) ? x : PHONE_RE.test(y) ? y : null;
  if (!lid || !phone) return { linked: false, reason: 'not a strong LID↔phone pair' };
  const existing = db.identity[lid];
  if (existing && existing !== phone)
    return { linked: false, conflict: true, existing,
      reason: 'LID already mapped to another number — keeping first' };
  db.identity[lid] = phone;
  const keys = Object.keys(db.identity);
  while (keys.length > IDENTITY_MAX) delete db.identity[keys.shift()];
  return { linked: true, lid, phone };
}

// Resolve who someone is from whatever evidence a message carries.
// strong=true only when a LID↔phone link (held or freshly reported)
// ties the forms together; pushName is display data, never a key.
export function resolvePerson(db, { id = '', altId = '',
  pushName = '' } = {}) {
  const self = normalizeJid(id || '');
  const alt = normalizeJid(altId || '');
  let strong = false;
  if (self && alt && self !== alt)
    strong = learnIdentityLink(db, self, alt).linked;
  const forms = new Set([self, alt].filter(Boolean));
  // servercap18: the whole persisted map was scanned per message
  // and corrupt unbounded values entered forms/canonical.
  const map = db?.identity && typeof db.identity === 'object' ? db.identity : {};
  for (const f of [...forms]) {
    const phone = map[f];
    if (typeof phone === 'string' && PHONE_RE.test(phone)) {
      forms.add(phone); strong = true;
    }
  }
  if (forms.size === 1) {
    const only = [...forms][0];
    if (PHONE_RE.test(only))
      for (const [lid, phone] of Object.entries(map).slice(0, IDENTITY_MAX))
        if (phone === only && LID_RE.test(lid)) { forms.add(lid); strong = true; break; }
  }
  const canonical = [...forms].find(f => PHONE_RE.test(f)) || self;
  return { canonical, forms: [...forms], strong,
    name: displayNameFor({ name: pushName }, canonical) };
}

// Display name law: never undefined, never 'Player', never a raw
// JID. Unknown people are Galaxy travellers with a short tail so
// two unknowns in one message stay distinguishable.
const PLACEHOLDER = new Set(['', 'player', 'undefined', 'null',
  'nan', 'unknown', 'traveller']);
export function displayNameFor(user, id = '') {
  // servercap18: pushName newline/control chars rendered raw —
  // a member could fake owner/system lines in any card.
  const raw = [user?.name, user?.pushName, user?.displayName,
    user?.notify].map(v => (typeof v === 'string' ? v.slice(0, 80) : '')
      .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ')
      .replace(/\s+/g, ' ').trim())
    .find(v => !PLACEHOLDER.has(v.toLowerCase()) &&
      !/@(s\.whatsapp\.net|lid|g\.us|newsletter)$/.test(v) &&
      /\p{L}/u.test(v));
  if (raw) return raw.slice(0, 40);
  const tail = String(id || user?.id || '').replace(/\D/g, '').slice(-4);
  return tail ? `Galaxy traveller #${tail}` : 'Galaxy traveller';
}

// PersonIdentity entity (audit 2.1): one person, many address forms,
// account preferences and security metadata — separate from any
// world character. Bounded + junk-tolerant; only strong LID↔phone
// evidence ever merges forms (resolvePerson above), pushname never.
export const PEOPLE_MAX = 5000;
const plainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
export function ensurePeople(db) {
  if (!db || typeof db !== 'object') return {};
  if (!plainObj(db.people)) db.people = {};
  for (const [id, person] of Object.entries(db.people)) {
    if (!plainObj(person)) { delete db.people[id]; continue; }
    person.id = id;
    person.forms = [...new Set((Array.isArray(person.forms) ? person.forms : [id])
      .filter(f => typeof f === 'string' && f.length <= 80))].slice(0, 8);
    if (!person.forms.includes(id)) person.forms.unshift(id);
    if (!plainObj(person.prefs)) person.prefs = {};
    person.prefs = Object.fromEntries(Object.entries(person.prefs)
      .filter(([k, v]) => k.length <= 40 &&
        ['string', 'number', 'boolean'].includes(typeof v)).slice(0, 24));
    if (!plainObj(person.security)) person.security = {};
    person.security = { strongLinks: Math.max(0, Math.min(100,
        Math.floor(Number(person.security.strongLinks) || 0))),
      lastSeenAt: Number.isFinite(person.security.lastSeenAt)
        ? person.security.lastSeenAt : 0 };
    person.createdAt = Number.isFinite(person.createdAt)
      ? person.createdAt : Date.now();
  }
  const keys = Object.keys(db.people);
  while (keys.length > PEOPLE_MAX) delete db.people[keys.shift()];
  return db.people;
}
export function personEntity(db, resolved = {}, prefs = null) {
  const people = ensurePeople(db);
  const canonical = normalizeJid(resolved.canonical || '');
  if (!canonical) return null;
  const person = people[canonical] ??= { id: canonical, forms: [],
    prefs: {}, security: { strongLinks: 0, lastSeenAt: 0 },
    createdAt: Date.now() };
  for (const f of resolved.forms || [])
    if (typeof f === 'string' && f && !person.forms.includes(f))
      person.forms.push(f);
  person.forms = person.forms.slice(0, 8);
  if (resolved.strong)
    person.security.strongLinks = Math.min(100,
      (person.security.strongLinks || 0) + 1);
  person.security.lastSeenAt = Date.now();
  if (plainObj(prefs))
    for (const [k, v] of Object.entries(prefs).slice(0, 24))
      if (k.length <= 40 && ['string', 'number', 'boolean'].includes(typeof v))
        person.prefs[k] = typeof v === 'string' ? v.slice(0, 120) : v;
  return person;
}
