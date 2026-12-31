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
export const participantCanonical = p =>
  participantIds(p).find(id => id.endsWith('@s.whatsapp.net')) || p?.id || '';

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
