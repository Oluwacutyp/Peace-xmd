// WhatsApp Status Reaction sticker — the tap-emoji-flood status.
// How it works in the app: poster adds a "Reaction" sticker to a status
// image/video and enlarges it; viewers tapping it flood their screen with
// that emoji and the poster privately gets "1 sticker reaction" naming the
// viewer (even ghost viewers with read receipts off).
// Protocol (Baileys 7.3 proto, verified by encode round-trip):
//  - Posting: image/video status carries interactiveAnnotations[] —
//    InteractiveAnnotation { polygonVertices (field 1, normalized 0..1),
//    sticker (field 10) = StickerMessage { emojis (field 25) } }.
//    Full-screen polygon = any tap triggers, the viral enlarged shape.
//  - Receiving: viewer tap arrives as Message.statusStickerInteractionMessage
//    { key (the status), stickerKey (emoji), type: 1 = REACTION }.
//  - Sending a reaction to someone else's status: same interaction message
//    relayed to status@broadcast with the status key incl. participant;
//    plain emoji reactions use reactionMessage via sendMessage react.

// A reaction token must actually be an emoji (pictographic, allowing ZWJ
// sequences / skin tones / variation selectors / flags), not a word the
// owner typed first by mistake — that used to post emojis:"hello".
const EMOJI_RE = /^[\p{Extended_Pictographic}\p{Regional_Indicator}\u{1F3FB}-\u{1F3FF}️‍]+$/u;
export function isEmojiToken(token) {
  return typeof token === 'string' && token.length > 0 &&
    EMOJI_RE.test(token) && /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(token);
}

export function buildReactionAnnotation(emoji, coverage = 1) {
  if (!isEmojiToken(String(emoji ?? ''))) return null;
  const cov = Number.isFinite(coverage) ? coverage : 1;
  const c = Math.min(1, Math.max(0.05, cov));
  const lo = (1 - c) / 2, hi = 1 - lo;
  return {
    polygonVertices: [
      { x: lo, y: lo }, { x: hi, y: lo }, { x: hi, y: hi }, { x: lo, y: hi }],
    sticker: { emojis: String(emoji) },
  };
}

export function buildStatusReaction(key, emoji) {
  return { statusStickerInteractionMessage: {
    key, stickerKey: String(emoji), type: 1 } }; // 1 = REACTION
}

const USER_JID_RE = /^\d{5,20}(:\d+)?@(s\.whatsapp\.net|lid)$/;
export function parseStatusReaction(msg) {
  if (msg?.key?.remoteJid !== 'status@broadcast') return null;
  const from = msg.key.participant || '';
  // No viewer to name/notify, or a non-user participant (group/channel
  // JID dressed as a viewer) — not a usable reaction.
  if (!USER_JID_RE.test(from)) return null;
  const inter = msg.message?.statusStickerInteractionMessage;
  // type 1 = REACTION; other interaction types and non-emoji sticker
  // keys are not reactions — recording them notified the owner with
  // junk (500-char stickerKey, type 99) as a tap.
  if (inter?.stickerKey && inter.type === 1 && isEmojiToken(inter.stickerKey))
    return { from, emoji: inter.stickerKey,
      statusId: String(inter.key?.id || '').slice(0, 128), kind: 'sticker' };
  const react = msg.message?.reactionMessage;
  if (react?.text && isEmojiToken(react.text))
    return { from, emoji: react.text,
      statusId: String(react.key?.id || '').slice(0, 128), kind: 'reaction' };
  return null;
}

export function parseStatusReactCommand(arg = '') {
  const parts = String(arg).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return null;
  const [emoji, ...rest] = parts;
  if (!isEmojiToken(emoji)) return null;
  return { emoji, caption: rest.join(' ') };
}

// Reaction log is owner-facing history, not an archive: cap it so a viral
// status cannot grow peace.json without bound (one save per tap).
export const STATUS_REACTION_CAP = 500;
export function recordStatusReaction(db, reaction, at = Date.now()) {
  if (!db || !reaction) return null;
  if (!Array.isArray(db.statusReactions)) db.statusReactions = [];
  // Sanitized row only: a junk reaction object must not persist
  // unbounded fields into peace.json.
  const row = { from: String(reaction.from || '').slice(0, 64),
    emoji: String(reaction.emoji || '').slice(0, 32),
    statusId: String(reaction.statusId || '').slice(0, 128),
    kind: reaction.kind === 'sticker' ? 'sticker' : 'reaction', at };
  db.statusReactions.push(row);
  if (db.statusReactions.length > STATUS_REACTION_CAP)
    db.statusReactions.splice(0,
      db.statusReactions.length - STATUS_REACTION_CAP);
  return row;
}

// Black status card (SVG -> PNG in adapter) so .statusreact works with no
// quoted image, matching the viral black-background shape.
export function statusCardSvg(caption = '') {
  const esc = s => String(s).replace(/[<>&"]/g,
    c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  // Hard-wrap over-long words too, else one long token overflows the card.
  const words = esc(caption).split(' ')
    .flatMap(w => w.length > 24 ? w.match(/.{1,24}/g) : [w]);
  const lines = words.reduce((rows, w) => {
    if ((rows.at(-1) + ' ' + w).trim().length > 24) rows.push(w);
    else rows[rows.length - 1] = (rows.at(-1) + ' ' + w).trim();
    return rows;
  }, ['']).filter(Boolean).slice(0, 6);
  const text = lines.map((l, i) =>
    `<text x="540" y="${900 + i * 64}" font-family="sans-serif" font-size="52" ` +
    `fill="#ffffff" text-anchor="middle">${l}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">` +
    `<rect width="1080" height="1920" fill="#000000"/>${text}</svg>`;
}
