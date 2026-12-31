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
//
// v2 (owner-shared chunked revision, audited 2026-12-31) mechanics
// adopted where superior: 12 participants per sendNode chunk (one
// giant stanza for 512 members risks server rejection), same msgId
// across chunks, 1.5s pacing between chunks, targetOf lid/pn mention
// target, per-chunk assertSessions, per-participant error collection
// with partial success (one bad node must not throw the whole tag
// into a double-send fallback), diagnostics in the result. Kept
// ours: every await timeout-bounded, 30s/group limiter (stronger
// than v2's 10s lock), injected identity encoder, caller fallback
// only when zero chunks landed.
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
  timeoutMs = 8000, maxParticipants = 512, chunkSize = 12,
  paceMs = 1500, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  for (const fn of ['getUSyncDevices', 'assertSessions',
    'createParticipantNodes', 'sendNode'])
    if (typeof sock?.[fn] !== 'function')
      throw new Error(`individual tag unavailable: sock.${fn} missing`);
  if (!limiter.check(chat, now)) return { ok: false, reason: 'rate', errs: [] };

  const mode = meta?.addressingMode === 'lid' ? 'lid' : 'pn';
  const mePn = userOf(sock.user?.id), meLid = userOf(sock.user?.lid);
  const me = new Set([mePn, meLid].filter(Boolean));
  const others = (meta?.participants || [])
    .filter(p => !idsOf(p).some(j => me.has(userOf(j))))
    .slice(0, maxParticipants);
  if (!others.length) return { ok: false, reason: 'empty', errs: [] };
  // v2 targetOf: mention/device target follows group addressing mode.
  const targetOf = p => mode === 'lid' ? (p.lid || p.id) : (p.phoneNumber || p.id);
  const meForGroup = mode === 'lid' && meLid
    ? `${meLid}@lid` : `${mePn}@s.whatsapp.net`;

  const devices = (await withTimeout(
    sock.getUSyncDevices([...others.map(targetOf), meForGroup], true, false),
    timeoutMs, { label: 'getUSyncDevices' }))
    .map(d => d.jid)
    .filter(j => j !== sock.user?.id && j !== sock.user?.lid);
  const devsOf = p => {
    const users = new Set(idsOf(p).map(userOf));
    return devices.filter(j => users.has(userOf(j)));
  };
  const body = String(text || 'Attention everyone!').slice(0, 1000);
  const msgId = '3EB0' + randomBytes(18).toString('hex').toUpperCase();
  const chunks = [];
  for (let i = 0; i < others.length; i += chunkSize)
    chunks.push(others.slice(i, i + chunkSize));
  const errs = [];
  let totalNodes = 0, noDev = 0, tagged = 0, sentChunks = 0, identAny = false;

  for (let ci = 0; ci < chunks.length; ci++) {
    const nodes = [];
    let ident = false;
    const chunkDevs = chunks[ci].flatMap(devsOf);
    if (ci === 0) chunkDevs.push(...devices.filter(j => me.has(userOf(j))));
    try {
      await withTimeout(sock.assertSessions(chunkDevs), timeoutMs,
        { label: 'assertSessions' });
    } catch (e) { errs.push(`assert${ci}:${String(e.message || e).slice(0, 80)}`); }
    for (const p of chunks[ci]) {
      const devs = devsOf(p);
      if (!devs.length) { noDev++; continue; }
      const tj = targetOf(p);
      try {
        const r = await withTimeout(sock.createParticipantNodes(devs,
          { extendedTextMessage: { text: `📣 @${userOf(tj)} ${body}`,
            contextInfo: { mentionedJid: [tj] } } }),
          timeoutMs, { label: 'createParticipantNodes' });
        nodes.push(...(r.nodes || []));
        ident = ident || !!r.shouldIncludeDeviceIdentity;
        tagged++;
      } catch (e) { errs.push(`node ${userOf(tj)}:${String(e.message || e).slice(0, 80)}`); }
    }
    if (ci === 0) { // self copy once, first chunk (v2)
      const meDevs = devices.filter(j => me.has(userOf(j)));
      if (meDevs.length) try {
        const rm = await withTimeout(sock.createParticipantNodes(meDevs,
          { deviceSentMessage: { destinationJid: chat,
            message: { extendedTextMessage: { text: `📣 ${body}` } } } }),
          timeoutMs, { label: 'createParticipantNodes' });
        nodes.push(...(rm.nodes || []));
        ident = ident || !!rm.shouldIncludeDeviceIdentity;
      } catch (e) { errs.push(`dsm:${String(e.message || e).slice(0, 80)}`); }
    }
    if (!nodes.length) { errs.push(`chunk${ci} empty`); continue; }
    const content = [
      { tag: 'enc', attrs: { v: '2', type: 'skmsg' } },
      { tag: 'participants', attrs: {}, content: nodes }];
    const account = sock.authState?.creds?.account;
    if (ident) {
      identAny = true;
      if (account && typeof encodeIdentity === 'function')
        content.push({ tag: 'device-identity', attrs: {},
          content: encodeIdentity(account, true) });
      else errs.push('ident needed but encode fn missing');
    }
    try {
      await withTimeout(sock.sendNode({ tag: 'message',
        attrs: { id: msgId, to: chat, type: 'text', addressing_mode: mode },
        content }), timeoutMs, { label: 'sendNode' });
      sentChunks++; totalNodes += nodes.length;
    } catch (e) { errs.push(`send${ci}:${String(e.message || e).slice(0, 80)}`); }
    if (ci < chunks.length - 1) await sleep(paceMs);
  }
  if (!sentChunks)
    return { ok: false, reason: 'no-devices', mode, chunks: chunks.length,
      sentChunks, nodes: totalNodes, tagged: 0, skipped: noDev, noDev,
      ident: identAny, id: msgId, errs };
  return { ok: true, mode, chunks: chunks.length, sentChunks,
    nodes: totalNodes, tagged, skipped: noDev, noDev,
    ident: identAny, id: msgId, errs };
}
