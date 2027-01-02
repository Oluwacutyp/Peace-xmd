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
import { recordEvent } from './smdpack.js';

export const STATUS_RANDOM_POOL = ['❤️', '🔥', '😍', '🌌', '✨', '💯',
  '🙌', '😂', '🥰', '👏', '💪', '🎉'];

const CONTENT_RULES = [
  [/birthday|bday|🎂/i, '🎂'], [/wedding|married|bride|groom|💍/i, '💍'],
  [/baby|newborn|👶/i, '👶'], [/congrat|graduat|passed|admission|🎓/i, '🎉'],
  [/christmas|xmas|🎄/i, '🎄'], [/new year|happy 20\d{2}|🎆/i, '🎆'],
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
// Allow/deny lists (full audit statusAutomation shape): digits
// only, bounded, deny wins, non-empty allow = only those posters.
// Both identities (LID + phone alt) are checked by digit tail so
// a LID-addressed status cannot slip a denied number.
export const statusDigits = v => String(v || '').split('@')[0]
  .replace(/\D/g, '').slice(-15);
export function cleanStatusList(v) {
  return [...new Set((Array.isArray(v) ? v : [])
    .map(statusDigits).filter(d => d.length >= 7))].slice(0, 200);
}
export function statusListVerdict(settings, ids) {
  const deny = cleanStatusList(settings?.statusDeny);
  const allow = cleanStatusList(settings?.statusAllow);
  const mine = (Array.isArray(ids) ? ids : [ids]).map(statusDigits)
    .filter(Boolean);
  if (mine.some(d => deny.includes(d))) return 'denied';
  if (allow.length && !mine.some(d => allow.includes(d)))
    return 'not-allowed';
  return 'ok';
}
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
  // A far-future timestamp is clock skew/forgery, not a fresh status:
  // viewing/reacting to it burns the dedupe slot for the real post.
  if (ts && ts - now > 5 * 60 * 1000) return { skipped: 'future' };
  const participant = msg.key.participant || msg.key.participantAlt || '';
  if (!participant) return { skipped: 'no-participant' };
  const verdict = statusListVerdict(st,
    [participant, msg.key.participantAlt]);
  if (verdict !== 'ok') return { skipped: verdict };
  // Persisted state is untrusted: a corrupt seen (string/object)
  // threw on push and killed every status; junk entries bloat it.
  if (!db.statusAuto || typeof db.statusAuto !== 'object')
    db.statusAuto = { seen: [], last: null };
  if (!Array.isArray(db.statusAuto.seen)) db.statusAuto.seen = [];
  db.statusAuto.seen = db.statusAuto.seen
    .filter(k => typeof k === 'string' && k.length <= 128).slice(-SEEN_CAP);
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
  const bounded = (promise, label) => { let t;
    return Promise.race([promise,
      new Promise((_, rej) => { t = setTimeout(() =>
        rej(new Error(label + ' timed out')), 10000); })])
      .finally(() => clearTimeout(t)); };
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
        else if (st.statusPrivacyFallback === 'readMessages')
          await bounded(sock.readMessages([msg.key]), 'status read');
        else throw new Error('sendReceipt unavailable (readMessages fallback off — .autostatus fallback on to allow)');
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
  if (out.viewed || out.reacted) { markSeen();
    try { recordEvent(db, { type: 'automation.status', from: participant,
      detail: `viewed=${out.viewed} reacted=${out.reacted || '-'}` }); } catch {} }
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
  const rawLast = db?.statusAuto?.last;
  const last = rawLast && typeof rawLast === 'object' ? rawLast : null;
  const mode = ['content', 'random', 'fixed'].includes(st.statusReactMode)
    ? st.statusReactMode : 'content';
  const fixed = isEmojiToken(st.statusReactEmoji || '')
    ? st.statusReactEmoji : '❤️';
  // Name, never a raw JID: known realm name, else honest @digits.
  const from = String(last?.from || '');
  const known = String(db?.users?.[from]?.name || '').trim()
    .replace(/[\u0000-\u001f]/g, '').slice(0, 64);
  const who = known || (from ? '@' + from.split('@')[0].replace(/\D/g, '')
    .slice(-15) : 'unknown');
  const reacted = isEmojiToken(String(last?.reacted || ''))
    ? last.reacted : '-';
  const errors = (Array.isArray(last?.errors) ? last.errors : [])
    .filter(e => typeof e === 'string').slice(-2)
    .map(e => e.replace(/[\w.+-]+@(s\.whatsapp\.net|lid|g\.us|newsletter)/g,
      m => '@' + m.split('@')[0].replace(/\D/g, '').slice(-15)).slice(0, 160));
  return `👁️ *Status automation*\n` +
    `view: ${(st.autostatus || st.autoview) ? 'on' : 'off'} · ` +
    `react: ${(st.autostatus || st.autolike) ? 'on' : 'off'} ` +
    `(${mode}${mode === 'fixed' ? ' ' + fixed : ''})\n` +
    (last ? `Last: ${who} · viewed=${!!last.viewed} ` +
      `reacted=${reacted} (${last.type === 'append' ? 'append' : 'notify'})` +
      (errors.length ? `\n⚠️ ${errors.join('; ')}` : '')
      : 'Last: no status processed yet — post one from another number and check again.') +
    `\nLists: allow ${cleanStatusList(st.statusAllow).length || 'everyone'} · deny ${cleanStatusList(st.statusDeny).length} (deny wins) — .autostatus allow|deny <number>, .autostatus lists` +
    `\nQueue: depth ${statusQueue.length} · dropped ${Number(db?.statusAuto?.dropped)||0} (bounded, counted — never silent)` +
    `\nSet: .autostatus on|off|status · .autoview on|off|status · ` +
    `.autolike on|off|status|content|random|<emoji>`;
}

// Bounded low-priority queue (full audit): a status backlog must
// never block ordinary command processing in the message loop.
const statusQueue = []; let statusRunning = false;
export function enqueueStatusAuto(job, onDone) {
  if (statusQueue.length >= 50) { const db=job?.db;
    if(db){ if(!db.statusAuto||typeof db.statusAuto!=='object')db.statusAuto={seen:[],last:null};
      db.statusAuto.dropped=(Number(db.statusAuto.dropped)||0)+1; }
    return { queued: false, dropped: 'queue-full' }; }
  statusQueue.push({ job, onDone });
  if (!statusRunning) { statusRunning = true;
    (async () => { while (statusQueue.length) {
      const { job: j, onDone: cb } = statusQueue.shift();
      try { const r = await handleStatusAuto(j); cb?.(r); }
      catch (e) { cb?.({ errors: [e.message] }); }
    } statusRunning = false; })(); }
  return { queued: true, depth: statusQueue.length };
}
export const statusQueueDepth = () => statusQueue.length;
