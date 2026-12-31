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
