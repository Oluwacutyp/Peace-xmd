// Native interactive card — the shape phones actually render as a
// card (Septorch/XMD family): unwrapped interactiveMessage
// (viewOnce-wrapped is blocked Web/iOS, live 2026-12-31), header
// carrying a PREPARED imageMessage/
// videoMessage (prepareWAMessageMedia upload), hasMediaAttachment,
// dense body, footer, nativeFlow quick_reply buttons, relayed raw.
// The previous sendMessage({interactive:{header:{image:buffer}}})
// shape rendered as direct image / download prompt on phone —
// "card still don't work" (owner live 2026-12-31).
import { createReadStream, statSync } from 'node:fs';
import { replyButtons, normList, BUTTON_FOOTER } from './buttons.js';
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
  || String(chat || '').endsWith('@broadcast')
  ? BIZ_INTERACTIVE_NODES
  : [...BIZ_INTERACTIVE_NODES, { tag: 'bot', attrs: { biz_bot: '1' } }];

export const isChannelJid = jid => String(jid || '').endsWith('@newsletter');

const cleanTitle = s => [...String(s ?? '')
  .replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, ' ')
  .replace(/\d{5,}(?::\d+)?@(?:s\.whatsapp\.net|lid|g\.us|newsletter)/g, '@member')
  .replace(/\+?\d[\d\s-]{6,}\d/g, '@member')
  .replace(/\s+/g, ' ').trim()].slice(0, 80).join('');
// Surrogate-safe truncation with an honest marker.
const truncTo = (t, cap) => {
  if (t.length <= cap) return t;
  let cut = t.slice(0, Math.max(0, cap - 14));
  if (/[\ud800-\udbff]$/.test(cut)) cut = cut.slice(0, -1);
  return cut + '… (truncated)';
};
const capOf = (v, dflt) => Number.isFinite(v) && v > 0 ? Math.floor(v) : dflt;

export function nativeCardContent(reply, mediaMsg = {}, mentions = []) {
  const btns = replyButtons(reply);
  const header = { title: cleanTitle(reply?.cardTitle) || '🥷🏼 Peace-xmd',
    hasMediaAttachment: !!(mediaMsg.imageMessage || mediaMsg.videoMessage),
    // One header medium only: both set is a shape clients drop.
    ...(mediaMsg.imageMessage ? { imageMessage: mediaMsg.imageMessage }
      : mediaMsg.videoMessage ? { videoMessage: mediaMsg.videoMessage } : {}) };
  // Unwrapped: viewOnce-wrapped interactive is blocked on
  // WhatsApp Web/iOS and couldn't-load live (2026-12-31).
  return { interactiveMessage: {
    header,
    body: { text: truncTo(String(reply?.text ?? ''), 4096) },
    footer: { text: BUTTON_FOOTER },
    nativeFlowMessage: { messageVersion: 1, buttons: [
      ...(() => { const list = normList(reply?.list); return list ? [{
        name: 'single_select',
        buttonParamsJson: JSON.stringify({ title: list.text, sections: list.sections }),
      }] : []; })(),
      ...btns.map(b => ({
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: truncTo(String(b.label), 40), id: String(b.id).slice(0, 256) }),
      })) ] },
    ...(() => { const ms = [...new Set((Array.isArray(mentions) ? mentions : [])
      .map(j => typeof j === 'string' ? j.replace(/^(\d+):\d+@/, '$1@') : '')
      .filter(j => /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}@s\.whatsapp\.net$/.test(j)
        || /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}@lid$/.test(j)))].slice(0, 50);
      return ms.length ? { contextInfo: { mentionedJid: ms } } : {}; })(),
  } };
}

// Channels (newsletters) accept plain posts only: no interactive
// buttons, no quoted reply, no polls. Caption carries the body.
export function channelPayload(reply, opts = {}) {
  const maxMediaBytes = capOf(opts.maxMediaBytes, 16e6);
  const maxCaption = capOf(opts.maxCaption, 1024);
  const maxText = capOf(opts.maxText, 4096);
  const m = reply?.media;
  const raw = String(reply?.text ?? '');
  const omitted = why => ({ text: truncTo(
    raw + `\n(media omitted — ${why})`, maxText) });
  if (!m) return { text: truncTo(raw, maxText) };
  const mime = String(m.mimetype || '').toLowerCase().split(';')[0].trim();
  const kind = mime.startsWith('image/') ? 'image'
    : mime.startsWith('video/') ? 'video'
    : mime.startsWith('audio/') ? 'audio' : null;
  if (!kind || mime === 'image/svg+xml')
    return omitted('unsupported type for a channel post');
  const caption = truncTo(raw, maxCaption);
  let payload;
  if (m.buffer != null) {
    if (!Buffer.isBuffer(m.buffer) || !m.buffer.length) return omitted('unreadable media');
    if (m.buffer.length > maxMediaBytes)
      return omitted('too large for a channel post');
    payload = kind === 'audio'
      ? { audio: m.buffer, mimetype: mime }
      : { [kind]: m.buffer, caption };
  } else if (m.filePath) {
    // Streamed files bypassed every bound (boundPayload cannot size
    // a stream): stat first, missing/oversize is named, never sent.
    let size; try { const st = statSync(m.filePath);
      if (!st.isFile() || !st.size) return omitted('file unavailable');
      size = st.size; }
    catch { return omitted('file unavailable'); }
    if (size > maxMediaBytes) return omitted('too large for a channel post');
    payload = kind === 'audio'
      ? { audio: { stream: createReadStream(m.filePath) }, mimetype: mime }
      : { [kind]: { stream: createReadStream(m.filePath) }, caption };
  } else return omitted('unreadable media');
  // Channel audio cannot carry a caption: keep the words, name the
  // omission, never silently drop either half.
  if (kind === 'audio' && raw.trim())
    return omitted('channel audio cannot carry a caption');
  const bound = boundPayload(payload, { maxBytes: maxMediaBytes + maxText });
  return bound.ok ? payload : omitted('payload too large');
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
  // Native-card SVG law (mirrors buttons.js): body carries the
  // figures; SVG header omitted, never a tappable PNG fallback.
  const svgCard = reply.nativeCard && m
    && String(m.mimetype || '').toLowerCase().split(';')[0].trim() === 'image/svg+xml';
  if (m && !svgCard) {
    // Media the header cannot carry must throw into the direct
    // fallback, never silently vanish from a card claiming it.
    const mime = String(m.mimetype || '').toLowerCase().split(';')[0].trim();
    const kind = mime.startsWith('image/') && mime !== 'image/svg+xml' ? 'image'
      : mime.startsWith('video/') ? 'video' : null;
    if (!kind || !Buffer.isBuffer(m.buffer) || !m.buffer.length
        || m.buffer.length > 16e6)
      throw new Error('card media not header-safe');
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
