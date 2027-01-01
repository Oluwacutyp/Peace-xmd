// Poll V6 (owner-shared Silent Tech snippet, mined clean 2026-12-31):
// pollCreationMessageV6 adds endTime, hideParticipantName,
// allowAddOption and a contextInfo that can quote an image+caption
// above the poll. Audit: Baileys 7.3.1 proto NATIVELY supports V6
// (Message field 119; name/options/selectable/contextInfo/endTime/
// hide/add all round-trip encode/decode) and relayMessage already
// stamps meta polltype=creation — so the snippet's proto monkeypatch
// (M.encode/M.fromObject, restored in finally) is unnecessary here
// and NOT inherited. No patch, no leak, direct content + relay.
// Fallback: any V6 failure sends a normal poll, never silent.
import { randomBytes } from 'node:crypto';
import { withTimeout } from './watchdog.js';

const DUR = { m: 60000, h: 3600000, d: 86400000 };
export function parsePollArgs(arg = '') {
  let s = String(arg), hide = false, add = false, quoteImage = false;
  let endsMs = null, selectable = 1;
  s = s.replace(/--hide\b/g, () => (hide = true, ''))
       .replace(/--add\b/g, () => (add = true, ''))
       .replace(/--quote\s+image\b/g, () => (quoteImage = true, ''))
       .replace(/--ends\s+(\d+)([mhd])\b/g, (_, n, u) => (endsMs = +n * DUR[u], ''))
       .replace(/--multi\s+(\d+)\b/g, (_, n) => (selectable = Math.max(1, +n), ''));
  const [question, ...options] = s.split('|').map(x => x.trim()).filter(Boolean);
  if (!question || options.length < 2)
    return { error: 'Usage: .poll Question? | Option1 | Option2 [--hide] [--add] [--ends 24h] [--multi 2] [--quote image]' };
  return { question, options: options.slice(0, 12), hide, add, quoteImage,
    endsMs, selectable: Math.min(selectable, options.length) };
}

export function buildPollV6({ question, options, hide, add, selectable = 1,
  endTime, chat, botJid, quotedImage } = {}) {
  const v6 = { name: question,
    options: options.map(optionName => ({ optionName })),
    selectableOptionsCount: selectable };
  if (endTime) v6.endTime = endTime;
  if (hide) v6.hideParticipantName = true;
  if (add) v6.allowAddOption = true;
  if (quotedImage) v6.contextInfo = {
    stanzaId: '3EB0' + randomBytes(18).toString('hex').toUpperCase(),
    participant: botJid, remoteJid: chat,
    quotedMessage: { imageMessage: quotedImage } };
  return { pollCreationMessageV6: v6,
    messageContextInfo: { messageSecret: randomBytes(32) } };
}

export async function sendPollV6({ sock, chat, poll, prepareImage, messageId,
  now = Date.now(), timeoutMs = 15000 } = {}) {
  // V6 only when an extended feature is actually used: hide/add/
  // ends/quote-image polls show "couldn't load" on Web/accounts
  // without the rollout; a plain poll must stay the plain shape
  // every client renders (research 2027-01-01).
  const extended = !!(poll.hide || poll.add || poll.endsMs || poll.quoteImage);
  if (!extended) {
    const sent = await sock.sendMessage(chat, { poll: { name: poll.question,
      values: poll.options, selectableCount: poll.selectable || 1 } });
    return { ok: true, v6: false, msgId: sent?.key?.id || null };
  }
  try {
    if (typeof sock?.relayMessage !== 'function') throw new Error('relayMessage missing');
    let quotedImage = null;
    if (poll.quoteImage && prepareImage)
      quotedImage = await withTimeout(prepareImage(), timeoutMs, { label: 'poll-quote' });
    const botJid = String(sock.user?.id || '').split(':')[0].split('@')[0] + '@s.whatsapp.net';
    const content = buildPollV6({ ...poll, chat, botJid, quotedImage,
      endTime: poll.endsMs ? now + poll.endsMs : undefined });
    await withTimeout(sock.relayMessage(chat, content,
      { messageId,
        additionalNodes: [{ tag: 'meta', attrs: { polltype: 'creation' } }] }),
      timeoutMs, { label: 'poll-v6' });
    return { ok: true, v6: true, msgId: messageId || null };
  } catch (e) {
    console.error('poll v6 fallback:', e.message);
    const sent = await sock.sendMessage(chat, { poll: { name: poll.question,
      values: poll.options, selectableCount: poll.selectable || 1 } });
    return { ok: false, fallback: true, error: e.message,
      msgId: sent?.key?.id || null };
  }
}
