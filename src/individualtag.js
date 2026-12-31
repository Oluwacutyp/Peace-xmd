// Individual tag (owner-shared trick, mined clean 2026-12-31): one
// group message where each member's devices receive a per-participant
// encrypted node mentioning only themselves — everyone feels personally
// tagged, nobody sees a wall of @numbers. Self devices get a
// deviceSentMessage copy so the bot account sees its own message.
//
// Errors in the shared snippet NOT inherited:
//  - `rm.no des` typo (syntax error, code never ran as pasted)
//  - encodeSignedDeviceIdentity treated as a global: it is a Baileys
//    export, so `typeof x !== 'undefined'` silently skipped the
//    device-identity node. Here it is injected by the adapter.
//  - addressingMode defaulted to 'lid' even for pn groups.
//  - no timeouts (one hanging query silences the bot — hangfix law),
//    no rate limit beyond a global 30s, sales-pitch self copy.
import { randomBytes } from 'node:crypto';
import { withTimeout } from './watchdog.js';

export class TagRateLimiter {
  constructor(windowMs = 30000) { this.windowMs = windowMs; this.last = new Map(); }
  check(chat, now = Date.now()) {
    if (this.last.has(chat) && now - this.last.get(chat) < this.windowMs) return false;
    this.last.set(chat, now); return true;
  }
}
export const tagLimiter = new TagRateLimiter(30000);

const userOf = jid => String(jid || '').split(':')[0].split('@')[0];
const idsOf = p => [p?.id, p?.lid, p?.phoneNumber].filter(Boolean);

export async function sendIndividualTag({ sock, chat, meta, text,
  encodeIdentity, limiter = tagLimiter, now = Date.now(),
  timeoutMs = 8000, maxParticipants = 512 } = {}) {
  for (const fn of ['getUSyncDevices', 'assertSessions',
    'createParticipantNodes', 'sendNode'])
    if (typeof sock?.[fn] !== 'function')
      throw new Error(`individual tag unavailable: sock.${fn} missing`);
  if (!limiter.check(chat, now)) return { ok: false, reason: 'rate' };

  const mode = meta?.addressingMode === 'lid' ? 'lid' : 'pn';
  const mePn = userOf(sock.user?.id), meLid = userOf(sock.user?.lid);
  const me = new Set([mePn, meLid].filter(Boolean));
  const others = (meta?.participants || [])
    .filter(p => !idsOf(p).some(j => me.has(userOf(j))))
    .slice(0, maxParticipants);
  if (!others.length) return { ok: false, reason: 'empty' };
  const meForGroup = mode === 'lid' && meLid
    ? `${meLid}@lid` : `${mePn}@s.whatsapp.net`;

  const devices = (await withTimeout(
    sock.getUSyncDevices([...others.map(p => p.id), meForGroup], true, false),
    timeoutMs, { label: 'getUSyncDevices' }))
    .map(d => d.jid)
    .filter(j => j !== sock.user?.id && j !== sock.user?.lid);
  await withTimeout(sock.assertSessions(devices), timeoutMs,
    { label: 'assertSessions' });

  const body = String(text || 'Attention everyone!').slice(0, 1000);
  const nodes = [];
  let ident = false, skipped = 0;
  const build = async (devs, message) => {
    if (!devs.length) return;
    const r = await withTimeout(sock.createParticipantNodes(devs, message),
      timeoutMs, { label: 'createParticipantNodes' });
    nodes.push(...(r.nodes || []));
    ident = ident || !!r.shouldIncludeDeviceIdentity;
  };
  // Bounded batches: a 500-member group must not fan out unbounded.
  for (let i = 0; i < others.length; i += 32) {
    await Promise.all(others.slice(i, i + 32).map(async p => {
      const users = new Set(idsOf(p).map(userOf));
      const devs = devices.filter(j => users.has(userOf(j)));
      if (!devs.length) { skipped++; return; }
      await build(devs, { extendedTextMessage: {
        text: `📣 @${userOf(p.id)} ${body}`,
        contextInfo: { mentionedJid: [p.id] } } });
    }));
  }
  const meDevs = devices.filter(j => me.has(userOf(j)));
  await build(meDevs, { deviceSentMessage: { destinationJid: chat,
    message: { extendedTextMessage: { text: `📣 ${body}` } } } });
  if (!nodes.length) return { ok: false, reason: 'no-devices', skipped };

  const content = [
    { tag: 'enc', attrs: { v: '2', type: 'skmsg' } },
    { tag: 'participants', attrs: {}, content: nodes }];
  const account = sock.authState?.creds?.account;
  if (ident && account && typeof encodeIdentity === 'function')
    content.push({ tag: 'device-identity', attrs: {},
      content: encodeIdentity(account, true) });
  await withTimeout(sock.sendNode({ tag: 'message',
    attrs: { id: '3EB0' + randomBytes(18).toString('hex').toUpperCase(),
      to: chat, type: 'text', addressing_mode: mode }, content }),
    timeoutMs, { label: 'sendNode' });
  return { ok: true, mode, nodes: nodes.length,
    tagged: others.length - skipped, skipped };
}
