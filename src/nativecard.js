// Native interactive card — the shape phones actually render as a
// card (Septorch/XMD family): unwrapped interactiveMessage
// (viewOnce-wrapped is blocked Web/iOS, live 2026-12-31), header
// carrying a PREPARED imageMessage/
// videoMessage (prepareWAMessageMedia upload), hasMediaAttachment,
// dense body, footer, nativeFlow quick_reply buttons, relayed raw.
// The previous sendMessage({interactive:{header:{image:buffer}}})
// shape rendered as direct image / download prompt on phone —
// "card still don't work" (owner live 2026-12-31).
import { createReadStream } from 'node:fs';
import { replyButtons, BUTTON_FOOTER } from './buttons.js';
import { withTimeout } from './watchdog.js';
import { boundPayload } from './lowmem.js';

// The biz/interactive/native_flow stanza node WhatsApp requires to
// render an interactiveMessage as a card. Raw relayMessage does NOT
// add it (sendMessage({interactive}) does, but that shape renders the
// header as a direct image/download prompt). Without this node the
// viewOnce-wrapped card arrived as plain media — "all cards not
// working" live even after the wrapper (owner 2026-12-31).
// Generic buttons (quick_reply/cta_*) classify as native_flow
// v=9 name=mixed — the shape WA Web/Android/iPhone render.
// v=2+button-name is only for special flows (cta_catalog,
// send_location...); quick_reply under v2 = buttons invisible
// (research 2027-01-01, baileys.wiki interactive-internals).
export const BIZ_INTERACTIVE_NODES = [{ tag: 'biz', attrs: {}, content: [
  { tag: 'interactive', attrs: { type: 'native_flow', v: '1' }, content: [
    { tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }] }] }];

// Private chats also carry the bot node; groups biz only.
export const bizNodesFor = chat => String(chat || '').endsWith('@g.us')
  || String(chat || '').endsWith('@newsletter')
  ? BIZ_INTERACTIVE_NODES
  : [...BIZ_INTERACTIVE_NODES, { tag: 'bot', attrs: { biz_bot: '1' } }];

export const isChannelJid = jid => String(jid || '').endsWith('@newsletter');

export function nativeCardContent(reply, mediaMsg = {}, mentions = []) {
  const btns = replyButtons(reply);
  const header = { title: reply.cardTitle || '🥷🏼 Peace-xmd',
    hasMediaAttachment: !!(mediaMsg.imageMessage || mediaMsg.videoMessage),
    ...(mediaMsg.imageMessage ? { imageMessage: mediaMsg.imageMessage } : {}),
    ...(mediaMsg.videoMessage ? { videoMessage: mediaMsg.videoMessage } : {}) };
  // Unwrapped: viewOnce-wrapped interactive is blocked on
  // WhatsApp Web/iOS and couldn't-load live (2026-12-31).
  return { interactiveMessage: {
    header,
    body: { text: reply.text },
    footer: { text: BUTTON_FOOTER },
    nativeFlowMessage: { messageVersion: 1, buttons: btns.map(b => ({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: String(b.label).slice(0, 40), id: b.id }),
    })) },
    ...(mentions.length ? { contextInfo: { mentionedJid: mentions } } : {}),
  } };
}

// Channels (newsletters) accept plain posts only: no interactive
// buttons, no quoted reply, no polls. Caption carries the body.
export function channelPayload(reply, { maxMediaBytes = 16e6,
  maxCaption = 1024, maxText = 4096 } = {}) {
  const m = reply.media;
  const raw = String(reply.text || '');
  const trunc = (t, cap) => t.length > cap
    ? t.slice(0, cap - 14) + '… (truncated)' : t;
  if (m?.buffer && m.buffer.length > maxMediaBytes)
    return { text: trunc(raw + '\n(media omitted — too large for a channel post)', maxText) };
  const caption = trunc(raw, maxCaption);
  const payload = m?.buffer && m.mimetype?.startsWith('image/')
    ? { image: m.buffer, caption }
    : m?.buffer && m.mimetype?.startsWith('video/')
    ? { video: m.buffer, caption }
    : m?.filePath && m.mimetype?.startsWith('video/')
    ? { video: { stream: createReadStream(m.filePath) }, caption }
    : m?.filePath && m.mimetype?.startsWith('audio/')
    ? { audio: { stream: createReadStream(m.filePath) }, mimetype: m.mimetype }
    : { text: trunc(raw, maxText) };
  const bound = boundPayload(payload, { maxBytes: maxMediaBytes + maxText });
  return bound.ok ? payload
    : { text: trunc(raw + '\n(media omitted — payload too large)', maxText) };
}

// deps injectable for tests: {prepare, generate, relay, userJid, timeoutMs}
// Bounded law: prepare/relay are network awaits — unbounded, a hang
// was total silence (.wallet/.menu live 2026-12-31 18:39, queue
// poisoned, whatsapp.js fallback never fired). Timeout throws into
// that fallback: direct image + caption + footer, always visible.
// No quoted on the card generate: 5fda542 added quoted+biz together
// and cards stopped arriving at all (a9e4a17 without quoted arrived);
// biz node stays (Silent shape), quoted goes.
export async function sendNativeCard(sock, chat, reply, deps) {
  const timeoutMs = deps.timeoutMs || 12000;
  const m = reply.media;
  let mediaMsg = {};
  if (m?.buffer && /^(image|video)\//.test(m.mimetype || '')) {
    const kind = m.mimetype.startsWith('image/') ? 'image' : 'video';
    mediaMsg = await withTimeout(
      deps.prepare({ [kind]: m.buffer }, { upload: sock.waUploadToServer }),
      timeoutMs, { label: 'card prepare' });
    if (!mediaMsg?.imageMessage && !mediaMsg?.videoMessage)
      throw new Error('card media prepare failed');
  }
  const content = nativeCardContent(reply, mediaMsg, reply.mentions || []);
  const msg = deps.generate(chat, content, { userJid: deps.userJid });
  const t0 = Date.now();
  await withTimeout(
    deps.relay(chat, msg.message, { messageId: msg.key.id,
      additionalNodes: bizNodesFor(chat) }),
    timeoutMs, { label: 'card relay' });
  console.log(`card relay ok chat=${chat} ms=${Date.now() - t0}`);
  return msg;
}

// Card send order (live timeline 2026-12-31): sendMessage
// ({interactive}) is the shape clients RENDERED (menu 18:28, imagine
// 18:32, Quick Actions 18:27 on Web). The viewOnce-relay card
// couldn't-load (18:27 wallet), and moving every button reply to
// relay (5fda542) made .wallet/.menu invisible while relay itself
// succeeded — relay-accepted is not rendered. Proven shape primary,
// relay fallback, caller direct media/text final. Never silence.
export async function sendCardWithFallback({ sendInteractive, relayCard }) {
  try {
    const sent = await sendInteractive();
    return { mode: 'interactive', sent };
  } catch (e) {
    console.error('interactive card fallback to relay:', e.message);
    const sent = await relayCard();
    return { mode: 'relay', sent };
  }
}
