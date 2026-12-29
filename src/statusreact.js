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
export function buildReactionAnnotation(emoji, coverage = 1) {
  const c = Math.min(1, Math.max(0.05, coverage));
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

export function parseStatusReaction(msg) {
  if (msg?.key?.remoteJid !== 'status@broadcast') return null;
  const from = msg.key.participant || '';
  const inter = msg.message?.statusStickerInteractionMessage;
  if (inter) return { from, emoji: inter.stickerKey || '',
    statusId: inter.key?.id || '', kind: 'sticker' };
  const react = msg.message?.reactionMessage;
  if (react?.text) return { from, emoji: react.text,
    statusId: react.key?.id || '', kind: 'reaction' };
  return null;
}

export function parseStatusReactCommand(arg = '') {
  const parts = String(arg).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return null;
  const [emoji, ...rest] = parts;
  return { emoji, caption: rest.join(' ') };
}

// Black status card (SVG -> PNG in adapter) so .statusreact works with no
// quoted image, matching the viral black-background shape.
export function statusCardSvg(caption = '') {
  const esc = s => String(s).replace(/[<>&"]/g,
    c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const lines = esc(caption).split(' ').reduce((rows, w) => {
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
