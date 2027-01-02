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
  // Flags are standalone tokens: --hide=true, --multi 2.5 and
  // --ends 24h30m are malformed, never glued onto the last option.
  const flagCount = name =>
    (tail.match(new RegExp('--' + name + '\\b', 'g')) || []).length;
  for (const name of ['hide', 'add', 'quote', 'ends', 'multi'])
    if (flagCount(name) > 1)
      return { error: `Duplicate poll flag --${name} — give it once.` };
  tail = tail.replace(/--hide(?=$|[\s|])/g, () => (hide = true, ''))
       .replace(/--add(?=$|[\s|])/g, () => (add = true, ''))
       .replace(/--quote\s+image(?=$|[\s|])/g, () => (quoteImage = true, ''))
       .replace(/--ends\s+(\d+)([mhd])(?=$|[\s|])/g, (_, n, u) => (endsMs = +n * DUR[u], ''))
       .replace(/--multi\s+(\d+)(?=$|[\s|])/g, (_, n) => (multiSet = true, selectable = +n, ''));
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

// One validator for every poll shape (plain, V6, ghost, choice):
// nothing is silently sliced, deduped or truncated into a
// different poll than the one that was asked for.
export function validatePoll({ question, options, selectable = 1 } = {}) {
  const q = clean(question, 9999);
  if (!q) return { error: 'poll question required' };
  if ([...q].length > 255) return { error: 'poll question too long: max 255 characters' };
  if (!Array.isArray(options)) return { error: 'poll options required' };
  const opts = options.map(o => clean(o, 9999));
  if (opts.some(o => !o)) return { error: 'poll options must not be empty' };
  if (opts.some(o => [...o].length > 100))
    return { error: 'poll option too long: max 100 characters each' };
  if (opts.length < 2) return { error: 'poll options required: at least 2' };
  if (opts.length > 12) return { error: `too many poll options: ${opts.length} given, max 12` };
  if (new Set(opts).size !== opts.length)
    return { error: 'duplicate poll options — each option must be different' };
  const sel = selectable == null ? 1 : selectable;
  if (!Number.isInteger(sel) || sel < 1 || sel > opts.length)
    return { error: `poll selectable count must be between 1 and ${opts.length}` };
  return { question: q, options: opts, selectable: sel };
}

export function buildPollV6({ question, options, hide, add, selectable = 1,
  endTime, chat, botJid, quotedImage } = {}) {
  const v = validatePoll({ question, options, selectable });
  if (v.error) throw new Error(v.error);
  const v6 = { name: v.question,
    options: v.options.map(optionName => ({ optionName })),
    selectableOptionsCount: v.selectable };
  if (endTime != null) {
    if (!Number.isFinite(endTime) || endTime <= Date.now())
      throw new Error('poll end time must be in the future');
    v6.endTime = Math.floor(endTime);
  }
  if (hide) v6.hideParticipantName = true;
  if (add) v6.allowAddOption = true;
  if (quotedImage != null) {
    if (typeof quotedImage !== 'object' || !chat || !botJid)
      throw new Error('quoted poll image needs chat and bot identity');
    v6.contextInfo = {
      stanzaId: '3EB0' + randomBytes(18).toString('hex').toUpperCase(),
      participant: botJid, remoteJid: chat,
      quotedMessage: { imageMessage: quotedImage } };
  }
  return { pollCreationMessageV6: v6,
    messageContextInfo: { messageSecret: randomBytes(32) } };
}

export async function sendPollV6({ sock, send, chat, poll, prepareImage, messageId,
  now = Date.now(), timeoutMs = 15000 } = {}) {
  // V6 only when an extended feature is actually used: hide/add/
  // ends/quote-image polls show "couldn't load" on Web/accounts
  // without the rollout; a plain poll must stay the plain shape
  // every client renders (research 2027-01-01).
  const v = validatePoll(poll || {});
  if (v.error) throw new Error(v.error);
  poll = { ...poll, ...v };
  const extended = !!(poll.hide || poll.add || poll.endsMs || poll.quoteImage);
  if (!extended) {
    const sent = await (send || ((c, m, o) => sock.sendMessage(c, m, o)))(chat, { poll: { name: poll.question,
      values: poll.options, selectableCount: poll.selectable } });
    return { ok: true, v6: false, msgId: sent?.key?.id || null, sent };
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
    // Creation envelope for the adapter's message store: vote
    // decryption needs the creation proto + secret, and the relay
    // echo may never land in the store.
    return { ok: true, v6: true, msgId: messageId || null,
      creation: { key: { id: messageId || null, remoteJid: chat,
        fromMe: true }, message: content } };
  } catch (e) {
    console.error('poll v6 fallback:', e.message);
    const sent = await (send || ((c, m, o) => sock.sendMessage(c, m, o)))(chat, { poll: { name: poll.question,
      values: poll.options, selectableCount: poll.selectable } });
    return { ok: false, fallback: true, error: e.message, sent,
      dropped: [poll.hide && 'hidden names', poll.add && 'add-option',
        poll.endsMs && 'end time', poll.quoteImage && 'quoted image']
        .filter(Boolean),
      msgId: sent?.key?.id || null };
  }
}
