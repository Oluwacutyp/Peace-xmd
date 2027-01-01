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


const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => { const t = String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim();
  return [...t].slice(0, cap).join(''); };

const DUR = { m: 60000, h: 3600000, d: 86400000 };
export function parsePollArgs(arg = '') {
  let s = String(arg), hide = false, add = false, quoteImage = false;
  let endsMs = null, selectable = 1, multiSet = false;
  // Flags live after the question: "--hide" inside the question
  // text is words, not a flag that rewrites the question.
  const bar = s.indexOf('|');
  const head = bar < 0 ? s : s.slice(0, bar);
  let tail = bar < 0 ? '' : s.slice(bar);
  tail = tail.replace(/--hide\b/g, () => (hide = true, ''))
       .replace(/--add\b/g, () => (add = true, ''))
       .replace(/--quote\s+image\b/g, () => (quoteImage = true, ''))
       .replace(/--ends\s+(\d+)([mhd])\b/g, (_, n, u) => (endsMs = +n * DUR[u], ''))
       .replace(/--multi\s+(\d+)\b/g, (_, n) => (multiSet = true, selectable = +n, ''));
  const unknown = tail.match(/--[a-z]+/i);
  if (unknown) return { error: `Unknown poll flag ${unknown[0]}. Flags: --hide --add --ends 24h --multi 2 --quote image` };
  const [rawQ, ...rawOpts] = (head + tail).split('|');
  if ([...clean(rawQ, 9999)].length > 255)
    return { error: 'Poll question too long: max 255 characters.' };
  const cleaned = rawOpts.map(o => clean(o, 9999)).filter(Boolean);
  if (cleaned.some(o => [...o].length > 100))
    return { error: 'Poll option too long: max 100 characters each.' };
  if (cleaned.length > 12)
    return { error: `Too many poll options: ${cleaned.length} given, max 12.` };
  if (new Set(cleaned).size !== cleaned.length)
    return { error: 'Duplicate poll options — each option must be different.' };
  const question = clean(rawQ, 255);
  const options = cleaned;
  if (!question || options.length < 2)
    return { error: 'Usage: .poll Question? | Option1 | Option2 [--hide] [--add] [--ends 24h] [--multi 2] [--quote image]' };
  if (endsMs != null && (!Number.isFinite(endsMs) || endsMs <= 0 || endsMs > 366 * DUR.d))
    return { error: 'Poll end must be between 1m and 366d: --ends 24h.' };
  if (multiSet && (selectable < 1 || selectable > options.length))
    return { error: `--multi must be between 1 and ${options.length} for this poll.` };
  return { question, options, hide, add, quoteImage,
    endsMs, selectable };
}

export function buildPollV6({ question, options, hide, add, selectable = 1,
  endTime, chat, botJid, quotedImage } = {}) {
  if (!Array.isArray(options)) throw new Error('poll options required');
  const opts = [...new Set(options.map(o => clean(o, 100)).filter(Boolean))].slice(0, 12);
  if (opts.length < 2) throw new Error('poll options required: at least 2');
  const sel = Number.isFinite(selectable) ? Math.max(1, Math.min(Math.floor(selectable), opts.length)) : 1;
  const v6 = { name: clean(question, 255),
    options: opts.map(optionName => ({ optionName })),
    selectableOptionsCount: sel };
  if (Number.isFinite(endTime) && endTime > 0) v6.endTime = Math.floor(endTime);
  if (hide) v6.hideParticipantName = true;
  if (add) v6.allowAddOption = true;
  if (quotedImage && typeof quotedImage === 'object') v6.contextInfo = {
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
    const botJid = String(sock.user?.id || '').replace(/^(\d+):\d+@/, '$1@');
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
      dropped: [poll.hide && 'hidden names', poll.add && 'add-option',
        poll.endsMs && 'end time', poll.quoteImage && 'quoted image']
        .filter(Boolean),
      msgId: sent?.key?.id || null };
  }
}
