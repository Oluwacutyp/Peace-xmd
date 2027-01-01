// Group-action target resolution + honest action errors.
//
// Live 2027-01-01: ".promote admin" digit-stripped the word
// "admin" into the empty JID '@s.whatsapp.net', sent it to
// groupParticipantsUpdate, and the group got three messages:
// a false "✅ @ promoted.", a leaked Baileys query id, and a
// generic snag. Rules from that screenshot:
//  - A target is a real user JID or it does not exist. Words are
//    never digit-stripped into JIDs.
//  - "admin" / "me" / "myself" on promote/demote means the sender
//    (what the owner meant); a replied-to message names its author.
//  - Action failures speak plainly; internals (query ids, status
//    codes, stack text) go to the log, never to the group.
import { normalizeJid } from './selfchat.js';

// A real addressable user: phone JID (7–15 digits) or LID.
export const validUserJid = jid =>
  /^\d{7,15}@s\.whatsapp\.net$/.test(String(jid || '')) ||
  /^\d{5,20}@lid$/.test(String(jid || ''));

// A typed phone number ("+234 806 557 4087", "2348065574087") →
// phone JID. Anything containing letters is a word, not a number.
export function phoneJidFromArg(arg) {
  const raw = String(arg || '').trim();
  if (!raw || /[a-zA-Z]/.test(raw)) return null;
  const digits = raw.replace(/\D/g, '').replace(/^00/, '');
  return /^\d{7,15}$/.test(digits) ? digits + '@s.whatsapp.net' : null;
}

const SELF_WORDS = new Set(['me', 'myself', 'admin', 'self']);

// Resolve who a group command acts on, in the order people mean:
// explicit @mentions → replied-to author → "me/admin" (when the
// command allows self) → typed phone numbers. Returns
// { targets } — empty when nothing real was named; the caller
// answers with usage + examples and fires NO action.
// Mentions/quoted authors come from WhatsApp itself — authoritative
// even in LID form; only the empty-user JID is rejected. Strict
// digit validation applies to JIDs we construct from typed text.
const namedJid = jid => /^[^\s@]+@(s\.whatsapp\.net|lid)$/.test(String(jid || ''));

export function resolveGroupTargets(ctx, { selfWords = false } = {}) {
  const mentions = [...new Set((ctx.mentions || [])
    .map(j => normalizeJid(j)).filter(namedJid))];
  if (mentions.length) return { targets: mentions };
  const quoted = normalizeJid(ctx.quotedFrom || '');
  const args = (ctx.args || []).map(a => String(a).toLowerCase());
  if (selfWords && args.some(a => SELF_WORDS.has(a)) && validUserJid(ctx.from))
    return { targets: [normalizeJid(ctx.from)] };
  if (namedJid(quoted)) return { targets: [quoted] };
  const numbers = [...new Set((ctx.args || [])
    .map(phoneJidFromArg).filter(Boolean))];
  return { targets: numbers };
}

// Baileys groupParticipantsUpdate resolves with per-target
// statuses ([{ status: '200', jid }, …]); a resolved promise is
// NOT success. 200 = done; anything else is a refusal to report.
export function participantOutcome(result) {
  if (!Array.isArray(result) || !result.length) return { ok: true };
  const bad = result.filter(r => r && String(r.status) !== '200');
  if (!bad.length) return { ok: true };
  const status = String(bad[0].status);
  const reason = status === '403'
    ? 'WhatsApp refused — I may not be an admin here, or that member cannot be changed.'
    : status === '404'
    ? 'That number is not in this group (or not on WhatsApp).'
    : status === '409'
    ? 'They are already in that state — nothing changed.'
    : 'WhatsApp refused that change — nothing changed.';
  return { ok: false, reason, failed: bad.map(r => r.jid).filter(Boolean) };
}

// One honest sentence for an action failure. Errors carrying a
// pre-written `.friendly` line (already-admin, not-a-member…)
// pass through; everything else maps to a plain cause. Raw
// e.message (query ids, codes) never reaches the chat.
export function friendlyActionError(type, e) {
  if (e?.friendly) return `⚠️ ${e.friendly}`;
  const raw = String(e?.message || e || '');
  if (/timed out|timeout/i.test(raw))
    return '⚠️ WhatsApp took too long to answer, so that change may not have landed — check the member list, then try again.';
  if (/not-authorized|forbidden|403/i.test(raw))
    return '⚠️ WhatsApp refused that — I need to be an admin here for it to work.';
  if (/not.*participant|404/i.test(raw))
    return '⚠️ That person is not in this group, so nothing changed.';
  return '⚠️ That change did not land — nothing was altered. Try again in a moment.';
}

export const friendlyError = text =>
  Object.assign(new Error(text), { friendly: text });
