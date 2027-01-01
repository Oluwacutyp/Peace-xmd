// Owner business vcard with WhatsApp business-interaction pills.
// Shape credited to Silent Tech's shared snippet; implementation original.
//
// Verified against @whiskeysockets/baileys 7.3.1 (pinned in package.json):
// proto.ContextInfo carries businessInteractionPills natively (field 78,
// tag f204), PillType enum 1..12 as below, EntryPoint 2 =
// CONTACT_CARD_SHARING. Encode/decode round-trip proven in tests, so no
// raw-protobuf field injection / encode monkeypatching is needed — the
// adapter relays the generated message and Baileys encodes field 78 itself.
// Pills render in DM; in a group the card is sent to the sender's DM.

export const PILL_TYPES = {
  VIEW_BUSINESS: 1, CHAT: 2, CALL: 3, CATALOG: 4, CHANNEL: 5,
  BOOK_APPOINTMENT: 6, OFFERS: 7, BESTSELLERS: 8, MENU: 9, ABOUT: 10,
  SHOP: 11, ORDER: 12,
};
export const ENTRY_POINT_CONTACT_CARD = 2;

const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;')
  .replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// Name/description are user-typed (.pills <name>): strip C0/C1/DEL,
// bidi overrides/isolates and lone CR so a name cannot inject extra
// vcard lines or spoof the displayed business; raw phone mentions
// become @member (never a ping/identity claim in a contact card).
const clean = s => String(s ?? '')
  .replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, ' ')
  .replace(/@\d{7,}\b/g, '@member').replace(/\s+/g, ' ').trim();

export function buildBizCard({ number, name = 'Peace-xmd', description = '', pills = null } = {}) {
  const digits = String(number || '').replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) throw new Error('bizcard needs a valid phone number');
  const displayName = clean(name).slice(0, 64).trim() || 'Peace-xmd';
  if (pills != null && !Array.isArray(pills))
    throw new Error('pills must be an array of pill types');
  if (Array.isArray(pills) && pills.length > 64)
    throw new Error('pills must be at most 64 pill types');
  const types = [...new Set(pills == null
    ? Object.values(PILL_TYPES)
    : pills.map(p => {
        const t = typeof p === 'number' ? p : PILL_TYPES[String(p).toUpperCase()];
        if (!Object.values(PILL_TYPES).includes(t)) throw new Error(`unknown pill: ${String(p).slice(0, 40)}`);
        return t;
      }))];
  const vcard = [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:;;;;', `FN:${esc(displayName)}`,
    `item1.TEL;waid=${digits}:+${digits}`, 'item1.X-ABLabel:Mobile',
    `X-WA-BIZ-NAME:${esc(displayName)}`,
    `X-WA-BIZ-DESCRIPTION:${esc((clean(description) || displayName).slice(0, 200))}`,
    'END:VCARD',
  ].join('\n');
  return {
    displayName, vcard,
    contextInfo: { businessInteractionPills: {
      businessJid: `${digits}@s.whatsapp.net`,
      entryPoint: ENTRY_POINT_CONTACT_CARD,
      pills: types.map(pillType => ({ pillType })),
    } },
  };
}

// Pills only work in DM: group invocations deliver the card to the sender.
const isDm = j => typeof j === 'string'
  && (j.endsWith('@s.whatsapp.net') || j.endsWith('@lid'));
// DM only: a channel/group/broadcast target never receives the card
// (pills are DM-only); '' lets the caller name the refusal instead
// of relaying to a foreign-shaped jid.
export function cardTarget(key = {}) {
  const chat = key.remoteJid || '';
  if (isDm(chat)) return chat;
  if (isDm(key.participantAlt)) return key.participantAlt;
  if (isDm(key.participant)) return key.participant;
  return '';
}
