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
  // Raw identities never ride in the display fields: a JID, an
  // international phone (spaced/dashed too) or a bare long digit
  // run would dress a stranger's number as the business.
  .replace(/\b\d{7,15}(?::\d+)?@(s\.whatsapp\.net|lid|g\.us)\b/g, '@member')
  .replace(/\+\d[\d\s().-]{6,}\d/g, '@member')
  .replace(/@\d{7,}\b/g, '@member').replace(/\b\d{11,15}\b/g, '@member')
  // Lone surrogates (a slice through an emoji) corrupt the vcard.
  .replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, ' ')
  .replace(/\s+/g, ' ').trim();
// Slice by code point so a cap never splits a surrogate pair.
const cap = (s, n) => [...s].slice(0, n).join('').trim();
export const cleanBizName = s => cap(clean(s), 64);

export function buildBizCard({ number, name = 'Peace-xmd', description = '', pills = null } = {}) {
  const digits = String(number || '').replace(/\D/g, '');
  // E.164 shape: a leading zero is a national trunk prefix, not a
  // country code — waid/businessJid would name a non-number.
  if (!/^[1-9]\d{6,14}$/.test(digits)) throw new Error('bizcard needs a valid phone number');
  const displayName = cleanBizName(name) || 'Peace-xmd';
  if (pills != null && !Array.isArray(pills))
    throw new Error('pills must be an array of pill types');
  if (Array.isArray(pills) && pills.length > 64)
    throw new Error('pills must be at most 64 pill types');
  if (Array.isArray(pills) && !pills.length)
    throw new Error('pills must name at least one pill type');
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
    `X-WA-BIZ-DESCRIPTION:${esc(cap(clean(description), 200) || displayName)}`,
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
// Targets are normalized (device suffix stripped — relaying to a
// :device jid addresses one device, not the person) and a phone DM
// is preferred over a LID DM when WhatsApp supplies the alt jid, so
// the pills' businessJid and the chat identity agree. Channel,
// broadcast and status chats never receive the card, even when a
// participant is present: the engine refuses there in words, and a
// silent DM would contradict the channel reply.
const normalizeDm = j => {
  if (typeof j !== 'string') return '';
  const m = j.match(/^(\d{7,15})(?::\d+)?@(s\.whatsapp\.net|lid)$/);
  return m ? `${m[1]}@${m[2]}` : '';
};
export function cardTarget(key = {}) {
  const chat = String(key.remoteJid || '');
  if (chat.endsWith('@newsletter') || chat.endsWith('@broadcast'))
    return '';
  // Pair-aware: a DM chat's own jid/alt pair names the recipient;
  // in a group the participant pair does. Searching all four for
  // any phone let a stray remoteJidAlt outrank the actual sender
  // and deliver the card to the wrong person.
  const pair = normalizeDm(chat)
    ? [chat, key.remoteJidAlt] : [key.participant, key.participantAlt];
  const candidates = pair.map(normalizeDm);
  return candidates.find(j => j.endsWith('@s.whatsapp.net'))
    || candidates.find(Boolean) || '';
}

// The card number must be a real phone: a LID owner/bot id is not a
// phone number, and dressing its digits as one sends pills to a
// stranger-shaped businessJid. Bare PEACE_OWNER digits are accepted
// (real hosts set it that way); anything else falls through.
export function cardNumber(owner, botId) {
  for (const v of [owner, botId]) {
    const s = String(v || '').trim();
    const m = s.match(/^([1-9]\d{6,14})(?::\d+)?@s\.whatsapp\.net$/)
      || s.match(/^\+?([1-9]\d{6,14})$/);
    if (m) return m[1];
  }
  return '';
}

const friendly = text => Object.assign(new Error(text), { friendly: text });

// Deliver the card: pills relay first, plain contact card as an
// honest fallback (older proto, or relay refused) with a note in
// the same DM saying pills are absent — never a silent downgrade
// under a "tap a pill" claim. Both paths failing is a friendly
// card-specific error, not the generic change-did-not-land line.
// No target = refused: nothing is sent anywhere (the engine has
// already named the refusal in the originating chat).
export async function deliverBizCard({ key, card, hasPills,
  generate, relay, send, userJid } = {}) {
  const target = cardTarget(key);
  if (!target) return { mode: 'refused', target: '' };
  const plain = async () => {
    await send(target, { contacts: { displayName: card.displayName,
      contacts: [{ vcard: card.vcard }] } });
    await send(target, { text: '🪪 That was the plain contact card — ' +
      'business pills are unavailable on this connection right now.' })
      .catch(() => {});
    return { mode: 'plain', target };
  };
  if (hasPills) {
    try {
      const gen = generate(target, { contactMessage: card }, { userJid });
      await relay(target, gen.message, { messageId: gen.key.id });
      return { mode: 'pills', target };
    } catch { /* fall through to the plain card */ }
  }
  try { return await plain(); }
  catch { throw friendly('The business card could not be delivered ' +
    'to your DM — nothing was sent. Try .pills again in a moment.'); }
}
