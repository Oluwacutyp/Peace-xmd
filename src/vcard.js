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

export function buildBizCard({ number, name = 'Peace-xmd', description = '', pills = null } = {}) {
  const digits = String(number || '').replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) throw new Error('bizcard needs a valid phone number');
  const displayName = String(name || 'Peace-xmd').trim().slice(0, 64) || 'Peace-xmd';
  if (pills != null && !Array.isArray(pills))
    throw new Error('pills must be an array of pill types');
  const types = [...new Set(pills == null
    ? Object.values(PILL_TYPES)
    : pills.map(p => {
        const t = typeof p === 'number' ? p : PILL_TYPES[String(p).toUpperCase()];
        if (!Object.values(PILL_TYPES).includes(t)) throw new Error(`unknown pill: ${p}`);
        return t;
      }))];
  const vcard = [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:;;;;', `FN:${esc(displayName)}`,
    `item1.TEL;waid=${digits}:+${digits}`, 'item1.X-ABLabel:Mobile',
    `X-WA-BIZ-NAME:${esc(displayName)}`,
    `X-WA-BIZ-DESCRIPTION:${esc(String(description || displayName).slice(0, 200))}`,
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
export function cardTarget(key = {}) {
  const chat = key.remoteJid || '';
  if (!chat.endsWith('@g.us')) return chat;
  return key.participantAlt || key.participant || chat;
}
