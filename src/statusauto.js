// Auto status view + react — why it was dead live (2026-12-31):
//  1. Handler dropped every upsert whose type !== 'notify'. Statuses
//     posted while the bot was offline (or queued behind a restart)
//     arrive in the offline backlog as type 'append' (Baileys
//     messages-recv: upsertMessage(msg, node.attrs.offline ?
//     'append' : 'notify')) — never viewed, never reacted.
//  2. View used sock.readMessages(), which downgrades to 'read-self'
//     whenever the account's read-receipt privacy is not 'all' — the
//     poster never sees the view. Owner turning autoview ON is the
//     explicit intent that the poster sees it, so send the receipt
//     directly: sendReceipt(status@broadcast, participant, [id],
//     'read', 'status') — class 'status' is what WA Web stamps on
//     status receipts (WAWebDeliveryReceiptClassUtils).
//  3. React put msg.key.participant in statusJidList; under LID
//     addressing that is '<id>@lid' and the fanout silently failed
//     (every error was .catch(() => {})). Phone alt
//     (participantAlt) goes first, participant is the retry, and
//     failures are logged + recorded for .autostatus status.
// Emoji: settings.statusReactMode = 'content' (default, matches the
// caption/text/media) | 'random' (curated pool) | 'fixed'
// (settings.statusReactEmoji). Set via .autolike random|content|<emoji>.
import { isEmojiToken } from './statusreact.js';

export const STATUS_RANDOM_POOL = ['❤️', '🔥', '😍', '🌌', '✨', '💯',
  '🙌', '😂', '🥰', '👏', '💪', '🎉'];

const CONTENT_RULES = [
  [/birthday|bday|🎂/i, '🎂'], [/wedding|married|bride|groom|💍/i, '💍'],
  [/baby|newborn|👶/i, '👶'], [/congrat|graduat|passed|admission|🎓/i, '🎉'],
  [/christmas|xmas|🎄/i, '🎄'], [/new year|2027|🎆/i, '🎆'],
  [/love|valentine|my heart|❤️|💕/i, '❤️'], [/sad|rip|rest in peace|miss you|😢|💔/i, '😢'],
  [/pray|god|allah|jesus|church|mosque|blessed|🙏/i, '🙏'],
  [/money|rich|cash|alert|paid|💸|🤑/i, '💸'], [/food|jollof|suya|eat|🍔|🍕/i, '😋'],
  [/football|goal|match|arsenal|chelsea|united|madrid|barca|⚽/i, '⚽'],
  [/song|music|album|track|🎵|🎶/i, '🎵'], [/gym|workout|fitness|💪/i, '💪'],
  [/travel|flight|airport|vacation|✈️/i, '✈️'], [/car|benz|bmw|🚗/i, '🚗'],
  [/movie|film|cinema|🎬/i, '🎬'], [/game|gaming|🎮/i, '🎮'],
  [/morning|☀️/i, '☀️'], [/night|sleep|🌙/i, '🌙'], [/rain|🌧️/i, '🌧️'],
  [/fire|hot|lit|🔥/i, '🔥'], [/funny|lol|lmao|😂|🤣/i, '😂'],
  [/work|job|hustle|business|💼/i, '💼'], [/school|exam|class|📚/i, '📚'],
  [/sick|hospital|🤒/i, '🤒'], [/angry|mad|😡/i, '😡'],
];

export function statusTextOf(msg) {
  const m = msg?.message || {};
  const inner = m.ephemeralMessage?.message || m.viewOnceMessage?.message
    || m.viewOnceMessageV2?.message || m;
  return [inner.conversation, inner.extendedTextMessage?.text,
    inner.imageMessage?.caption, inner.videoMessage?.caption,
    inner.documentMessage?.caption].filter(Boolean).join(' ');
}

const POST_KEYS = ['conversation', 'extendedTextMessage', 'imageMessage',
  'videoMessage', 'audioMessage', 'stickerMessage', 'documentMessage',
  'ephemeralMessage', 'viewOnceMessage', 'viewOnceMessageV2',
  'ptvMessage', 'groupStatusMessageV2', 'albumMessage'];
export function isStatusPost(msg) {
  const m = msg?.message;
  if (!m) return false;
  if (m.reactionMessage || m.statusStickerInteractionMessage
      || m.protocolMessage || m.pollUpdateMessage) return false;
  return POST_KEYS.some(k => m[k]);
}

export function pickStatusEmoji({ settings = {}, msg, rng = Math.random }) {
  const mode = settings.statusReactMode || 'content';
  if (mode === 'fixed' && isEmojiToken(settings.statusReactEmoji || ''))
    return settings.statusReactEmoji;
  if (mode === 'random')
    return STATUS_RANDOM_POOL[Math.floor(rng() * STATUS_RANDOM_POOL.length)
      % STATUS_RANDOM_POOL.length];
  const text = statusTextOf(msg);
  for (const [re, emoji] of CONTENT_RULES) if (re.test(text)) return emoji;
  const m = msg?.message || {};
  if (m.audioMessage) return '🎵';
  if (m.videoMessage) return '🎬';
  if (m.stickerMessage) return '😂';
  // No signal in the post: content mode still varies instead of a
  // robotic same-heart on everything.
  return STATUS_RANDOM_POOL[Math.floor(rng() * STATUS_RANDOM_POOL.length)
    % STATUS_RANDOM_POOL.length];
}

const SEEN_CAP = 500;
export async function handleStatusAuto({ sock, db, msg, type,
    log = console.log, rng = Math.random, now = Date.now() }) {
  const st = db?.settings || {};
  const view = !!(st.autostatus || st.autoview);
  const react = !!(st.autostatus || st.autolike);
  if (!view && !react) return { skipped: 'off' };
  if (msg?.key?.remoteJid !== 'status@broadcast') return { skipped: 'not-status' };
  if (msg.key.fromMe) return { skipped: 'own' };
  if (!isStatusPost(msg)) return { skipped: 'not-post' };
  const ts = Number(msg.messageTimestamp) * 1000;
  if (ts && now - ts > 24 * 3600 * 1000) return { skipped: 'expired' };
  const participant = msg.key.participant || '';
  if (!participant) return { skipped: 'no-participant' };
  db.statusAuto ??= { seen: [], last: null };
  // Dedupe on BOTH identities (LID + phone alt): same status can be
  // redelivered addressed either way. Seen is marked only AFTER a
  // successful view/react — marking first meant one failed receipt
  // (LID fanout) permanently suppressed every retry (owner live).
  const seenKeys = [...new Set([participant, msg.key.participantAlt]
    .filter(Boolean).map(j => `${j}:${msg.key.id}`))];
  if (seenKeys.some(k => db.statusAuto.seen.includes(k)))
    return { skipped: 'seen' };
  const markSeen = () => { for (const k of seenKeys)
      if (!db.statusAuto.seen.includes(k)) db.statusAuto.seen.push(k);
    if (db.statusAuto.seen.length > SEEN_CAP)
      db.statusAuto.seen.splice(0, db.statusAuto.seen.length - SEEN_CAP); };
  const bounded = (promise, label) => Promise.race([promise,
    new Promise((_, rej) => setTimeout(() =>
      rej(new Error(label + ' timed out')), 10000))]);
  // Phone alt first for BOTH receipt and react: LID-addressed status
  // fanout silently fails; raw participant is the retry.
  const targets = [...new Set([msg.key.participantAlt, participant]
    .filter(Boolean))];

  const out = { viewed: false, reacted: null, errors: [] };
  if (view) {
    for (const target of targets) {
      try {
        if (typeof sock.sendReceipt === 'function')
          await bounded(sock.sendReceipt('status@broadcast', target,
            [msg.key.id], 'read', 'status'), 'status receipt');
        else await bounded(sock.readMessages([msg.key]), 'status read');
        out.viewed = true; out.viewTarget = target;
        break;
      } catch (e) { out.errors.push(`view(${target}): ${e.message}`); }
    }
  }
  if (react) {
    const emoji = pickStatusEmoji({ settings: st, msg, rng });
    // LID participant: phone alt first (fanout addressing), raw
    // participant as retry. Reaction key stays exactly as received.
    for (const target of targets) {
      try {
        await bounded(sock.sendMessage('status@broadcast',
          { react: { text: emoji, key: msg.key } },
          { statusJidList: [target] }), 'status react');
        out.reacted = emoji;
        break;
      } catch (e) { out.errors.push(`react(${target}): ${e.message}`); }
    }
  }
  if (out.viewed || out.reacted) markSeen();
  db.statusAuto.last = { at: now, from: participant,
    alt: msg.key.participantAlt || null, type: type || 'notify',
    viewed: out.viewed, reacted: out.reacted,
    errors: out.errors.slice(-2) };
  log(`status auto: ${participant} alt=${msg.key.participantAlt || '-'} type=${type || 'notify'} ` +
    `viewed=${out.viewed} reacted=${out.reacted || '-'} ` +
    (out.errors.length ? `errors=${out.errors.join('; ')}` : 'ok'));
  return out;
}

export function statusAutoReport(db) {
  const st = db?.settings || {};
  const last = db?.statusAuto?.last;
  const mode = st.statusReactMode || 'content';
  return `👁️ *Status automation*\n` +
    `view: ${(st.autostatus || st.autoview) ? 'on' : 'off'} · ` +
    `react: ${(st.autostatus || st.autolike) ? 'on' : 'off'} ` +
    `(${mode}${mode === 'fixed' ? ' ' + (st.statusReactEmoji || '❤️') : ''})\n` +
    (last ? `Last: ${last.from} · viewed=${last.viewed} ` +
      `reacted=${last.reacted || '-'} (${last.type})` +
      (last.errors?.length ? `\n⚠️ ${last.errors.join('; ')}` : '')
      : 'Last: no status processed yet — post one from another number and check again.') +
    `\nSet: .autostatus on|off · .autoview on|off · ` +
    `.autolike on|off|content|random|<emoji>`;
}
