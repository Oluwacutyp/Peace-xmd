// Native interactive card — the shape phones actually render as a
// card (Septorch/XMD family): viewOnceMessage-wrapped
// interactiveMessage, header carrying a PREPARED imageMessage/
// videoMessage (prepareWAMessageMedia upload), hasMediaAttachment,
// dense body, footer, nativeFlow quick_reply buttons, relayed raw.
// The previous sendMessage({interactive:{header:{image:buffer}}})
// shape rendered as direct image / download prompt on phone —
// "card still don't work" (owner live 2026-12-31).
import { replyButtons, BUTTON_FOOTER } from './buttons.js';

// The biz/interactive/native_flow stanza node WhatsApp requires to
// render an interactiveMessage as a card. Raw relayMessage does NOT
// add it (sendMessage({interactive}) does, but that shape renders the
// header as a direct image/download prompt). Without this node the
// viewOnce-wrapped card arrived as plain media — "all cards not
// working" live even after the wrapper (owner 2026-12-31).
export const BIZ_INTERACTIVE_NODES = [{ tag: 'biz', attrs: {}, content: [
  { tag: 'interactive', attrs: { type: 'native_flow', v: '1' }, content: [
    { tag: 'native_flow', attrs: { v: '2', name: 'quick_reply' } }] }] }];

export const isChannelJid = jid => String(jid || '').endsWith('@newsletter');

export function nativeCardContent(reply, mediaMsg = {}, mentions = []) {
  const btns = replyButtons(reply);
  const header = { title: reply.cardTitle || '🥷🏼 Peace-xmd',
    hasMediaAttachment: !!(mediaMsg.imageMessage || mediaMsg.videoMessage),
    ...(mediaMsg.imageMessage ? { imageMessage: mediaMsg.imageMessage } : {}),
    ...(mediaMsg.videoMessage ? { videoMessage: mediaMsg.videoMessage } : {}) };
  return { viewOnceMessage: { message: { interactiveMessage: {
    header,
    body: { text: reply.text },
    footer: { text: BUTTON_FOOTER },
    nativeFlowMessage: { messageVersion: 1, buttons: btns.map(b => ({
      name: 'quick_reply',
      buttonParamsJson: JSON.stringify({ display_text: String(b.label).slice(0, 40), id: b.id }),
    })) },
    ...(mentions.length ? { contextInfo: { mentionedJid: mentions } } : {}),
  } } } };
}

// Channels (newsletters) accept plain posts only: no interactive
// buttons, no quoted reply, no polls. Caption carries the body.
export function channelPayload(reply) {
  const m = reply.media;
  if (m?.buffer && m.mimetype?.startsWith('image/'))
    return { image: m.buffer, caption: reply.text || '' };
  if (m?.buffer && m.mimetype?.startsWith('video/'))
    return { video: m.buffer, caption: reply.text || '' };
  return { text: reply.text || '' };
}

// deps injectable for tests: {prepare, generate, relay, userJid}
export async function sendNativeCard(sock, chat, reply, deps) {
  const m = reply.media;
  let mediaMsg = {};
  if (m?.buffer && /^(image|video)\//.test(m.mimetype || '')) {
    const kind = m.mimetype.startsWith('image/') ? 'image' : 'video';
    mediaMsg = await deps.prepare({ [kind]: m.buffer },
      { upload: sock.waUploadToServer });
    if (!mediaMsg?.imageMessage && !mediaMsg?.videoMessage)
      throw new Error('card media prepare failed');
  }
  const content = nativeCardContent(reply, mediaMsg, reply.mentions || []);
  const msg = deps.generate(chat, content, { userJid: deps.userJid,
    ...(deps.quoted ? { quoted: deps.quoted } : {}) });
  await deps.relay(chat, msg.message, { messageId: msg.key.id,
    additionalNodes: BIZ_INTERACTIVE_NODES });
  return msg;
}
