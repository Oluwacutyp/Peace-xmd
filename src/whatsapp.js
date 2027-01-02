// Peace-xmd WhatsApp adapter — Baileys session, QR/pairing, reconnect with
// backoff, action execution (group admin, media, sticker, view-once, poll,
// broadcast, presence, status), welcome/goodbye, anti-call, reminders,
// health endpoint for Fly. Run: npm start
// Env: PEACE_OWNER=<jid> PEACE_PAIR_NUMBER=<number> PEACE_PAIR_MODE=qr|code
//      (legacy PEACE_PAIRING=<number> = code) PEACE_DATA=data/peace.json
//      PEACE_CREDS=.creds PORT=8080 GROQ_API_KEY=... (optional, .ai)
import makeWASocket, { useMultiFileAuthState, DisconnectReason,
  fetchLatestBaileysVersion, downloadMediaMessage,
  generateWAMessageFromContent, prepareWAMessageMedia, proto,
  encryptedStream, MEDIA_HKDF_KEY_MAPPING, MEDIA_PATH_MAP,
  encodeSignedDeviceIdentity } from '@whiskeysockets/baileys';
import { AlbumStore, clampAlbumCount, collectAlbum, sendVoAlbum }
  from './voalbum.js';
import { buildBizCard, cardNumber, deliverBizCard } from './vcard.js';
import { buildAdminBadge } from './adminbadge.js';
import { buildReactionAnnotation, parseStatusReaction, statusCardSvg,
  recordStatusReaction }
  from './statusreact.js';
import { enqueueStatusAuto } from './statusauto.js';
import { isEmojiToken } from './statusreact.js';
import qrcode from 'qrcode-terminal';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { Peace } from './engine.js';
import { joinCountryCode, jidList } from './settings.js';
import { cardArt } from './cardart.js';
// House card art via cardArt so the manifest-gated photoreal
// override serves poll/livephoto/products headers and sticker
// packs; direct file read stays the sparse-deploy fallback.
function houseCardArt(file) {
  const rel = String(file || '').replace(/^assets\/cards\//, '');
  const buf = cardArt(rel);
  return buf.length ? buf : fs.readFileSync(file);
}
import { ALL_COMMANDS } from './registry.js';
import { mediaPayload } from './menucard.js';
import { cardTextFallback, scrubIncoherent } from './coherence.js';
import { ensureMedia, sniffMime, inspectArt, cleanupMediaFile, readBoundedBody,
  readBoundedJson, readBoundedText, boundedMediaDownload } from './mediaguard.js';
import { formatPairingCode, pairingInstructions, sessionStatus, resolvePairConfig,
  requestPairingCodeWithRetry, normalizeCustomCode, normalizePhone,
  PairingController, sanitizeUnpairedCreds } from './pairing.js';
import { checkForUpdate, updateMessage } from './update.js';
import { buildVcf } from './xmdallgaps.js';
import { webAuthorized, pairingPage, resolvePort, routePath } from './webpair.js';
import { dueChanPosts, completeChanPost, noteChanPostFailure, CHAN_ART, isChannelJid as isNewsletterJid, draftCaption, ensureChan } from './chanauto.js';
import { castVote, fetchTally, myVote, formatTally } from './chanpoll.js';
import { sendEncComments, extractQuotedTarget } from './enccomment.js';
import { sendNativeForm, parseFormAnswer, formSessions, textFormSessions, webviewContent, iconButtons } from './nativeform.js';
import { sendAuraBanners } from './aurabanner.js';
import { sendVoiceWaves, toOggOpus, houseChimeOgg } from './voicewave.js';
import { sendDocThumbs } from './docthumb.js';
import { SendQueue, sendTimeoutForReply, metricsSnapshot, webhookEvent,
  scopeFor, scopeUsers, GroupMetaCache } from './corepack.js';
import { renderDirectSend, renderRelayMessage } from './nametag.js';
import { pulseTick } from './pulse.js';
import { decorateReply } from './nextactions.js';
import { aiDownText, scrubEnvLeak } from './replyquality.js';
import { COMMANDS } from './commands.js';
const KNOWN_CMDS=new Set(COMMANDS.flatMap(c=>[c.name,...(c.aliases||[])]));
const META_CMDS=new Map(COMMANDS.flatMap(c=>[c.name,...(c.aliases||[])].map(n=>[n,c]))); // built once, not per pulse tick
import { interactivePayload, nativeCardPayloads, replyButtons, buttonTapId } from './buttons.js';
import { sendNativeCard, sendCardWithFallback, bizNodesFor, isChannelJid, channelPayload } from './nativecard.js';
import { renderShape, contentKind } from './rendermatrix.js';
import { ledgerStateForStatus } from './delivery.js';
import { changeOutfit, downloadOutfitResult, outfitCaption, OutfitSessions, createOutfitQueue } from './outfit.js';
const outfitSessions=new OutfitSessions(); const outfitQueue=createOutfitQueue();
import { errorReply } from './errors.js';
import { isSelfChatKey, SelfCommandGuard, normalizeJid, ownJids,
  admitSelfMessage, selfReplyEnabled, ensureDotReply } from './selfchat.js';
import { participantAdmin, participantIds, participantCanonical, jidOf, tagOf,
  normalizeParticipants, installProcessGuards, samePerson } from './identity.js';
import { validUserJid, participantOutcome, friendlyActionError,
  friendlyError } from './grouptargets.js';
import { fedBanHit, formatCommunity } from './useful.js';
installProcessGuards(); // one bad event never kills the bot
import { createWaLogger } from './wa-logger.js';
import { createAntiBanGate } from './antiban.js';
import { adminEventDecision, trackJoins, defenceReply, warnLimitOf } from './defence.js';
import { registerChoices, resolveReaction, resolvePollVote } from './choices.js';
import { withTimeout, collectOnline } from './watchdog.js';
import { sendIndividualTag } from './individualtag.js';
import { sendPollV6, validatePoll } from './pollv6.js';
import { dueInvent, completeDue, ghostCloseCard, requeueGhost, recordGhostVote, noteGhostVoteUnavailable, cancelGhost, store as inventStore } from './invent.js';
import { randomBytes as inventRandom } from 'node:crypto';
import { sendLivePhoto, makeZoomClip } from './livephoto.js';
import { sendProductList, productsCard, PEACE_PRODUCTS } from './products.js';
import { revealViewOnce, vaultRecord } from './viewonce.js';
import { indexMedia, tombstoneMedia, vaultEnvelope } from './mediavault.js';
import { prewarmYtdlp } from './download.js';
import { lowMem, startMemTimeline, memLine, rssMbSafe, memLevel,
  nextDegrade, cardFallback, conversionDecision, outputBound,
  vvRevealDecision } from './lowmem.js';
import { callTarget, placeFakeCall, stopFakeCall, fakeCallState,
  fcUser, fcSettings, fcList, fcAddVideo, fcSelect, fcRemove, fcSelected,
  fcDir, probeMedia, prepareFakeCallMedia, fakeCallHelp, fakeCallListCard,
  FC_MAX_BYTES } from './fakecall.js';
import { packById, packCard, buildWastickers, userPackAdd, userPackFiles,
  packUser, stickerExif, sendNativeStickerPack, stickerForEvent,
  stickerById } from './stickerpacks.js';
import { AsyncLocalStorage } from 'node:async_hooks';
// Sends issued from inside a send-queue task (action follow-ups like
// .listonline) must bypass the queue — re-entering the serial queue
// from its own task is a self-deadlock that silenced the whole bot
// (owner live 2026-12-31). Already paced by the outer task.
const sendContext = new AsyncLocalStorage();
const antiBanGateP = createAntiBanGate(); // optional rung, PEACE_ANTIBAN=on
const sendQueue = new SendQueue({ composing: async chat => {
  if (sock && connected && chat) await sock.sendPresenceUpdate('composing', chat).catch(() => {});
} });

const VERSION = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
let updateInfo = { current: VERSION, latest: null, updateAvailable: false };

const peace = new Peace({
  file: process.env.PEACE_DATA || 'data/peace.json',
  owner: process.env.PEACE_OWNER || '',
  ownerName: process.env.PEACE_OWNER_NAME || '',
});
let sock = null, backoff = 2000, connected = false, lastQr = '';
peace.queueStats = () => sendQueue.laneStats(); // .delivery queue
// Self-command guard: bot-sent ids persist (ring in db) so a restart
// replay of our own self-chat reply cannot re-execute it.
const selfGuard = new SelfCommandGuard({
  sentIds: peace.db.selfSentIds || [],
  onSent: ids => {
    peace.db.selfSentIds = [...(peace.db.selfSentIds || []), ...ids].slice(-200);
    peace.save();
  },
});
const isSelfChat = chat => isSelfChatKey({ remoteJid: chat, fromMe: true }, sock?.user);
// One pairing request per connection generation — rotation/retry
// hammering invalidated codes + rate-limited companion_hello live.
const pairCtl = new PairingController({ request: (number, customCode) =>
  customCode ? sock.requestPairingCode(number, customCode)
             : sock.requestPairingCode(number) });
const presenceCache = new Map(); // jid -> lastKnownPresence
// Group metadata: cached/coalesced (60s, negative 10s, bounded) —
// inbound no longer awaits a fresh fetch per group message.
// Invalidated on participant updates, admin actions, reconnect;
// groups.update patches subject/desc/settings changed by others;
// groups.upsert primes full metadata on join/sync.
const metaCache = new GroupMetaCache();
const groupMeta = (chat, opts) => metaCache.get(chat, () =>
  withTimeout(sock.groupMetadata(chat), 5000,
    { label: 'groupMetadata', fallback: null }).catch(() => null), opts);
const queueBusyNotice = new Map(); // chat -> last busy-line ts (coalesced)
const msgCache = new Map(); // chat:id -> {from, text} for antidelete/antiedit
const waMsgStore = new Map(); // id -> message, LRU for getMessage retries
const rememberWaMsg = msg => {
  if (!msg?.key?.id || !msg.message) return;
  waMsgStore.delete(msg.key.id);
  waMsgStore.set(msg.key.id, msg.message);
  while (waMsgStore.size > 400) waMsgStore.delete(waMsgStore.keys().next().value);
};
const albumStore = new AlbumStore(120); // recent media for .voalbum
const cacheMsg = (chat, id, from, text) => {
  if (!text) return;
  msgCache.set(`${chat}:${id}`, { from, text: text.slice(0, 500) });
  while (msgCache.size > 300) msgCache.delete(msgCache.keys().next().value);
};

const healthServer = http.createServer(async (req, res) => {
  // Token/QR/health answers must never be cached or framed; a
  // throw anywhere below must answer 500, not hang the socket or
  // reject unhandled and take the bot down with the health port.
  res.setHeader('cache-control', 'no-store');
  res.setHeader('x-content-type-options', 'nosniff');
  res.setHeader('referrer-policy', 'no-referrer');
  res.setHeader('x-frame-options', 'DENY');
  try {
  const path = routePath(req.url);
  const methodOk = path === '/pair'
    ? (req.method === 'GET' || req.method === 'POST')
    : (req.method === 'GET' || req.method === 'HEAD');
  if ((path === '/pair' || path === '/metrics' ||
       path === '/healthz' || path === '/') && !methodOk) {
    res.writeHead(405, { 'content-type': 'text/plain',
      allow: path === '/pair' ? 'GET, POST' : 'GET, HEAD' });
    return res.end('Method not allowed.');
  }
  if (path === '/pair') {
    if (!webAuthorized(req.url, process.env.PEACE_WEB_TOKEN)) {
      res.writeHead(403, { 'content-type': 'text/plain' });
      return res.end('Forbidden — set PEACE_WEB_TOKEN and pass ?token=');
    }
    if (req.method === 'POST') {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4096) {
          res.writeHead(413, { 'content-type': 'text/plain' });
          res.end('Pairing form too large.');
          req.destroy();
          return;
        }
      }
      const params = new URLSearchParams(body);
      const phone = normalizePhone(params.get('phone'));
      if (!sock || !phone) {
        res.writeHead(400, { 'content-type': 'text/plain' });
        return res.end('Bad phone or bot not started.');
      }
      try {
        const r = await pairCtl.ensure(phone,
          normalizeCustomCode(params.get('custom')));
        if (!r.code) throw r.error || new Error('pairing cooling down, retry shortly');
        const code = r.code;
        res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
        return res.end(`<body style="font-family:system-ui;text-align:center;margin-top:60px">` +
          `<h2>Pairing code</h2><p style="font-size:32px;letter-spacing:3px"><strong>${formatPairingCode(code)}</strong></p>` +
          `<p>WhatsApp → Linked devices → Link with phone number instead</p></body>`);
      } catch (e) {
        res.writeHead(500, { 'content-type': 'text/plain' });
        console.error('pairing failed:', e.message);
        return res.end('Pairing failed — retry shortly.');
      }
    }
    const url = new URL(req.url, 'http://x');
    const mode = url.searchParams.get('mode') === 'qr' ? 'qr' : 'code';
    let qrText = '';
    if (mode === 'qr' && lastQr)
      await new Promise(r => qrcode.generate(lastQr, { small: true },
        q => { qrText = q; r(); }));
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    return res.end(pairingPage({ connected, commands: ALL_COMMANDS.length,
      version: VERSION, mode, token: process.env.PEACE_WEB_TOKEN, qrText,
      paired: sessionStatus(process.env.PEACE_CREDS || '.creds').paired,
      uptimeMin: Math.floor((Date.now() - peace.startedAt) / 60000) }));
  }
  if (path === '/metrics') {
    if (!webAuthorized(req.url, process.env.PEACE_WEB_TOKEN)) {
      res.writeHead(403, { 'content-type': 'text/plain' });
      return res.end('Forbidden — set PEACE_WEB_TOKEN and pass ?token=');
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify(metricsSnapshot(peace,
      { connected, commands: ALL_COMMANDS.length,
        queue: { sent: sendQueue.sent, failed: sendQueue.failed, pending: sendQueue.pending, shed: sendQueue.shed, timedOut: sendQueue.timedOut },
        antiban: (await antiBanGateP).stats() })));
  }
  if (path === '/healthz' || path === '/') {
    // Public liveness only (audit P1); detail needs web token.
    const detail = webAuthorized(req.url, process.env.PEACE_WEB_TOKEN);
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify(detail
      ? { ok: true, connected, version: VERSION,
          updateAvailable: updateInfo.updateAvailable, latestVersion: updateInfo.latest,
          session: sessionStatus(process.env.PEACE_CREDS || '.creds').paired,
          commands: ALL_COMMANDS.length,
          users: Object.keys(peace.db.scopes?.arena?.users || {}).length }
      : { ok: true, connected }));
  } else { res.writeHead(404); res.end(); }
  } catch (e) {
    console.error('health handler error:', e.message);
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain' });
    if (!res.writableEnded) res.end('Internal error.');
  }
});
healthServer.headersTimeout = 10000;
healthServer.requestTimeout = 30000;
healthServer.keepAliveTimeout = 5000;
healthServer.maxRequestsPerSocket = 100;
healthServer.on('error', e => console.error('health server error:', e.message))
  .listen(resolvePort(process.env.PORT));

async function postToChannel({ jid, caption, art, autoReact, aiDraft, topic }) {
  // Defense in depth: never post art+caption to a non-channel JID
  // (a corrupt schedule target once could).
  if (!isNewsletterJid(jid)) throw new Error('not a channel jid');
  let text = caption;
  if (aiDraft && topic) text = (await draftCaption(topic)).caption;
  const img = art && fs.existsSync(art) ? fs.readFileSync(art) : null;
  const sent = await sendBounded(jid, img ? { image: img, caption: text } : { text },
    undefined, 'channel post', 30000);
  if (autoReact && sent?.key) {
    // server_id arrives on ack; react best-effort, never block the post.
    setTimeout(() => sendBounded(jid,
      { react: { text: '🥷🏼', key: sent.key } }, undefined,
      'chan auto-react', 10000)
      .catch(e => console.error('chan auto-react', e.message)), 4000).unref?.();
  }
  return { sent, artMissing: !!art && !img };
}
let pulseTicks = 0;
setInterval(async () => {
  pulseTicks++;
  pulseTick(peace, async (chat, text) => {
    // Pulse announces carry next-action buttons too (raid/world/nextmove).
    if (sock && connected) await sendReply(
      decorateReply({ text, buttons: [], lane: 'background' }, { cmd: 'pulse', category: 'jianghu', known: KNOWN_CMDS, isGroup: true,
        meta: META_CMDS }),
      null, chat);
  }).then(() => { if (!lowMem() || pulseTicks % 4 === 0) peace.save(); }).catch(() => {}); // lowmem: whole-db stringify every 60s, not 15s
  if (sock && connected) {
    for (const post of dueChanPosts(peace.db)) {
      // Peek/complete: a refused scheduled post stays queued
      // (paced by the floor), never consumed or counted.
      try { await postToChannel(post);
        completeChanPost(peace.db, post.scheduleId); peace.save(); }
      catch (e) { console.error('chanpost', e.message);
        noteChanPostFailure(peace.db); peace.save(); }
    }
  }
  // Outbox (audit P0 partial): background sends share queue/gate.
  for (const s of peace.dueSchedules())
    if (sock && connected) sendReply({ text: `🗓️ ${s.text}`, buttons: [], lane: 'background' }, null, s.chat).catch(() => {});
  for (const r of peace.dueReminders())
    if (sock && connected) sendReply({ text: `⏰ ${tagOf(r.from)} reminder: ${r.text}`,
      buttons: [], mentions: [r.from], lane: 'background' }, null, r.chat).catch(() => {});
  if (sock && connected) {
    for (const d of dueInvent(peace.db)) {
      try {
        if (d.kind === 'announce') {
          await sendReply({ text: `📣 ${d.text}`,
            buttons: (d.buttons || []).map(b => ({ id: b.id, label: b.label })),
            exactButtons: true }, null, d.chat);
          completeDue(peace.db, 'announce', d.id);
        }
        else { // ghost poll close: delete itself, then closing card
          let deleted = false;
          if (d.msgId) deleted = await sendBounded(d.chat,
            { delete: { remoteJid: d.chat, id: d.msgId, fromMe: true } },
            undefined, 'ghost delete', 10000)
            .then(() => true).catch(() => false);
          if (!deleted && requeueGhost(peace.db, d.id)) continue;
          // Card first, complete after: a failed card send leaves
          // the lease to refire instead of losing the result.
          await sendActionText(d.chat, ghostCloseCard(d, deleted),
            { buttons: [{ id: '.ghostpoll Best? | Yes | No --for 10m', label: '👻 New ghost poll' },
              { id: '.menu group', label: '👥 Group tools' }] });
          completeDue(peace.db, 'ghost', d.id);
        }
      } catch (e) { console.error('invent due', e.message); }
    }
    peace.save();
  }
}, lowMem() ? 60000 : 15000).unref?.(); // lowmem pulse cadence
setInterval(async () => {
  const bio = peace.db.settings?.autobio;
  if (bio && sock && connected) {
    const up = Math.floor((Date.now() - peace.startedAt) / 60000);
    await sock.updateProfileStatus(`${bio} · up ${Math.floor(up / 60)}h ${up % 60}m`).catch(() => {});
  }
}, 3600e3).unref?.();

const ffmpegPipe = (args, input) => new Promise((resolve, reject) => {
  const p = execFile(process.env.FFMPEG_BIN || 'ffmpeg', args,
    { timeout: 60000, maxBuffer: 16 * 1024 * 1024, encoding: 'buffer' },
    (err, stdout) => err ? reject(err) : resolve(stdout));
  p.stdin.end(input);
});
// Every quoted-media buffer download goes through the declared-
// size bound (servercap7): huge quoted video/document refuses
// before downloading onto the 96MB heap. capMB by kind: image/
// sticker/vision 16, video/document/vault 64 (ensureMedia MAX).
const dlMedia = (m, capMB = 16, ctx) => boundedMediaDownload(m,
  () => downloadMediaMessage(m, 'stream', {}, ctx), capMB * 1024 * 1024);
let memDegraded = false; // hysteresis state for card/media degrade
const memNow = () => { const rss = rssMbSafe();
  memDegraded = nextDegrade(memDegraded, rss);
  return { rss, level: memLevel(rss), degraded: memDegraded }; };
// Mediaconv gate: defer/refuse throws the honest decision message
// (callers surface it, never claim converted); degrade proceeds
// at the already-small target size.
const conversionGate = (kind, bytes) => {
  const d = conversionDecision(kind, { bytes }, { rssMb: rssMbSafe() });
  if (d.action === 'defer' || d.action === 'refuse') throw new Error(d.message);
  return d;
};
const toSticker = async buf => {
  conversionGate('sticker', buf?.length);
  // Animated-creation bounds: a long/high-fps video must not
  // become an unbounded animated sticker on the 256MB host.
  const out = await ffmpegPipe(['-t', '10', '-i', 'pipe:0', '-vf',
    'fps=12,scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000',
    '-frames:v', '120', '-loop', '0', '-f', 'webp', 'pipe:1'], buf);
  const art = inspectArt(out);
  if (!art.ok || art.width !== 512 || art.height !== 512)
    throw new Error('That sticker came back unreadable — try a shorter clip or a still image.');
  const bound = outputBound('sticker', { bytes: out.length });
  if (!bound.ok) throw new Error(bound.message);
  return out;
};
// SVG needs a seekable input: piping it into ffmpeg's svg_pipe demuxer
// yields no stream, so scene/slot cards silently fell back to text.
const PNG_CACHE = new Map(); // svg hash -> png, bounded LRU
const toPng = async buf => {
  const key = createHash('sha1').update(buf).digest('hex');
  const hit = PNG_CACHE.get(key);
  if (hit) { PNG_CACHE.delete(key); PNG_CACHE.set(key, hit); return hit; }
  const tmp = path.join(os.tmpdir(), `peace-svg-${process.pid}-${Date.now()}.svg`);
  await fs.promises.writeFile(tmp, buf);
  try {
    const png = await ffmpegPipe(['-i', tmp, '-frames:v', '1', '-f', 'image2pipe',
      '-vcodec', 'png', 'pipe:1'], Buffer.alloc(0));
    PNG_CACHE.set(key, png);
    while (PNG_CACHE.size > 24) PNG_CACHE.delete(PNG_CACHE.keys().next().value);
    return png;
  } finally { fs.promises.unlink(tmp).catch(() => {}); }
};

function quotedOf(msg) {
  const ctx = msg.message?.extendedTextMessage?.contextInfo
    || Object.values(msg.message || {}).find(v => v?.contextInfo?.quotedMessage)?.contextInfo;
  if (!ctx?.quotedMessage) return null;
  return { key: { remoteJid: msg.key.remoteJid,
      remoteJidAlt: msg.key.remoteJidAlt, id: ctx.stanzaId,
      participant: ctx.participant,
      participantAlt: ctx.participantAlt },
    message: ctx.quotedMessage };
}

// Action follow-ups are replies too: footer + buttons, never raw text.
async function sendActionText(chat, text, { mentions = [], buttons = [] } = {}) {
  return sendReply({ text, mentions, buttons, exactButtons: true }, null, chat);
}
// WhatsApp lists one person twice (phone JID + LID) — count people, not rows.
function dedupeParticipants(participants = []) {
  const byKey = new Map();
  for (const raw of participants) {
    const p = typeof raw === 'string' ? { id: raw } : (raw || {});
    const ids = participantIds(p);
    const key = participantCanonical(p) || p.id;
    if (!key) continue;
    const prev = byKey.get(key);
    if (prev) { prev.admin = prev.admin || p.admin; prev.allIds.push(...ids); }
    else byKey.set(key, { ...p, canonical: key, allIds: ids });
  }
  return [...byKey.values()];
}
async function runAction(action, msg, chat, replyText = '') {
  if (action?.type === 'tagadmins' && replyText) action = { ...action, text: replyText };
  if (!action || !sock) return;
  // Admin actions read fresh metadata (accuracy over speed here);
  // the fetch still populates the inbound cache.
  const meta = chat.endsWith('@g.us') ? await groupMeta(chat, { fresh: true }) : null;
  switch (action.type) {
    case 'participants': {
      // Defense in depth (live .promote admin): never send an
      // empty/invalid JID to the participants query — it hangs
      // until the Baileys query timeout and leaks its id.
      const targets = [...new Set((action.targets || [])
        .map(t => normalizeJid(t)).filter(validUserJid))];
      if (!targets.length)
        throw friendlyError('Nobody was named for that change — mention them, reply to their message, or use .promote me.');
      const rows = meta?.participants || [];
      if (rows.length && !participantAdmin(rows,
          [sock.user?.id?.split(':')[0] + '@s.whatsapp.net', ...ownJids(sock.user)]))
        throw friendlyError('I am not an admin in this group, so WhatsApp will not let me change members. Make Peace-xmd an admin first.');
      const wire = targets.map(t => {
        const row = rows.find(r => samePerson(r, [t]));
        if (rows.length && action.op !== 'add' && !row)
          throw friendlyError(`${tagOf(t)} is not in this group, so nothing changed.`);
        if (row && action.op === 'promote' && row.admin)
          throw friendlyError(`${tagOf(t)} is already an admin — nothing to promote.`);
        if (row && action.op === 'demote' && !row.admin)
          throw friendlyError(`${tagOf(t)} is not an admin — nothing to demote.`);
        if (row && action.op === 'add')
          throw friendlyError(`${tagOf(t)} is already in this group.`);
        // Address the row the way this group's metadata does
        // (LID-addressed groups reject/ignore phone-form targets).
        return row?.id || t;
      });
      const result = await withTimeout(
        sock.groupParticipantsUpdate(chat, wire, action.op),
        20000, { label: 'participants:' + action.op });
      const outcome = participantOutcome(result);
      metaCache.invalidate(chat); // membership/admin state changed
      if (!outcome.ok) throw friendlyError(outcome.reason);
      break; }
    case 'groupSetting': await sock.groupSettingUpdate(chat, action.setting); metaCache.invalidate(chat); break;
    case 'groupSubject': await sock.groupUpdateSubject(chat, action.value); metaCache.invalidate(chat); break;
    case 'groupDescription': await sock.groupUpdateDescription(chat, action.value); metaCache.invalidate(chat); break;
    case 'groupLink': {
      const code = await sock.groupInviteCode(chat);
      await sendActionText(chat, `🔗 *Group invite link*\nhttps://chat.whatsapp.com/${code}\nShare it to invite people. Revoke: .revoke`,
        { buttons: ['.groupinfo', '.gcsettings', '.menu group'] }); break; }
    case 'groupRevoke': await sock.groupRevokeInvite(chat); break;
    case 'groupInfo': {
      if (!meta) break;
      const people = dedupeParticipants(meta.participants);
      const admins = people.filter(p => p.admin);
      const g = (peace.db.groups[chat] ??= {});
      g.name = meta.subject; peace.save();
      const prot = ['antibadword','antitag','antistatusmention','antidelete',
        'antiedit','antiviewonce','welcome','goodbye']
        .filter(k => g[k] === true);
      if (g.antilinkMode && g.antilinkMode !== 'off') prot.unshift(`antilink (${g.antilinkMode})`);
      else if (g.antilink === true || g.deletelinks === true || g.antilinkkick === true) prot.unshift('antilink');
      await sendActionText(chat,
        `👥 *${String(meta.subject || 'Group').slice(0, 100)}*\nMembers: ${people.length} · Admins: ${admins.length}` +
        (admins.length ? ` (${admins.slice(0, 50).map(a => tagOf(a.canonical)).join(' ')}${admins.length > 50 ? ` +${admins.length - 50} more` : ''})` : '') +
        (Number.isFinite(meta.creation) && meta.creation > 0
          ? `\nCreated: ${new Date(meta.creation * 1000).toDateString()}` : '') +
        (meta.desc ? `\n${String(meta.desc).slice(0, 512)}` : '') +
        `\n🛡️ Protection: ${prot.length ? prot.join(', ') + ' ON' : 'all OFF — .gcsettings to toggle'}` +
        `\n💓 World pulse: ${g.worldPulse ? 'ON' : 'OFF'} · World: ${['real','galaxy','blend','cultivation'].includes(g.worldMode) ? g.worldMode : 'blend'} · Warn limit: ${warnLimitOf(g)}` +
        `\n🌌 Realm: ${peace.db.realmLinks?.[chat] ? 'Arena (linked, shared economy)' : 'own group realm (isolated economy)'} — .realm info`,
        { mentions: admins.map(a => a.canonical),
          buttons: ['.gcsettings', '.listonline', '.admins', '.worldpulse status'] });
      break; }
    case 'groupAdmins': {
      const admins = dedupeParticipants(meta?.participants).filter(p => p.admin).map(p => p.canonical);
      await sendActionText(chat, `👑 *Admins (${admins.length})*\n${admins.slice(0, 100).map(a => tagOf(a)).join('\n') || 'None found.'}${admins.length > 100 ? `\n…and ${admins.length - 100} more.` : ''}`,
        { mentions: admins.slice(0, 100), buttons: ['.groupinfo', '.gcsettings', '.tagadmins'] }); break; }
    case 'tagall': case 'hidetag': {
      // Individual variant first: each member sees only their own
      // @mention (per-participant encrypted nodes). Any failure or
      // rate limit falls back to the normal wall/hidden mention.
      const all = normalizeParticipants(meta?.participants);
      let done = false;
      if (meta && process.env.PEACE_INDIVIDUAL_TAG !== 'off') {
        try {
          const r = await sendIndividualTag({ sock, chat, meta,
            text: action.text || (action.type === 'hidetag' ? '👀' : 'Attention everyone!'),
            encodeIdentity: encodeSignedDeviceIdentity });
          done = r.ok;
          if (r.reason === 'rate')
            await sendActionText(chat, '⏳ Individual tag cooling down (30s per group) — normal tag sent instead.');
        } catch (e) { console.error('individual tag fallback:', e.message); }
      }
      if (!done)
        await sendBounded(chat, { text: action.type === 'tagall'
          ? `📣 ${action.text || 'Attention everyone!'}\n${all.map(a => tagOf(a)).join(' ')}`
          : (action.text || '👀'), mentions: all });
      break; }
    case 'deleteQuoted': { const q = quotedOf(msg);
      if (!q) throw friendlyError('Reply to the message you want deleted with bare .delete — nothing was deleted.');
      await sendBounded(chat, { delete: q.key }); break; }
    case 'deleteCurrent': {
      // Belt to the engine law: a command bubble is never
      // deleted, whatever guard asked (retap vanishing bubble).
      const b = msg.message?.conversation
        || msg.message?.extendedTextMessage?.text || '';
      if (/^[.!/#]\w+/.test(b.trim()))
        console.log('deleteCurrent refused: command bubble');
      else await sendBounded(chat, { delete: msg.key });
      break; }
    case 'poll': {
      const poll = action.poll || { question: action.question, options: action.options, selectable: 1 };
      const pr = await sendPollV6({ sock, send: sendBounded, chat, poll, prepareImage: async () => {
        const img = houseCardArt('assets/cards/breakthrough-lotus.jpg');
        const media = await prepareWAMessageMedia(
          { image: img, caption: '🌌 Peace-xmd — Think Creativity · Think Peace 🥷🏼' },
          { upload: sock.waUploadToServer });
        return media.imageMessage;
      } });
      if (pr.creation) rememberWaMsg(pr.creation);
      else if (pr.sent) rememberWaMsg(pr.sent);
      if (pr.fallback && pr.dropped?.length)
        await sock.sendMessage(chat, { text:
          `🗳️ Poll sent as a normal poll — ${pr.dropped.join(', ')} not available here.` })
          .catch(() => {});
      break; }
    case 'ghostpoll': {
      const messageId = '3EB0' + inventRandom(18).toString('hex').toUpperCase();
      let r;
      try {
        r = await sendPollV6({ sock, send: sendBounded, chat, poll: action.poll, messageId });
      } catch (e) {
        // No poll, no record: no closing card for a ghost that
        // never existed. Confirm-after keeps the claim unsent.
        cancelGhost(peace.db, action.recId); peace.save();
        throw e;
      }
      if (r.creation) rememberWaMsg(r.creation);
      else if (r.sent) rememberWaMsg(r.sent);
      const rec = inventStore(peace.db).ghosts.find(g => g.id === action.recId);
      if (rec) { rec.msgId = r.msgId || messageId; peace.save(); }
      break; }
    case 'broadcast': {
      const groups = await sock.groupFetchAllParticipating();
      for (const jid of Object.keys(groups))
        await sendBounded(jid, { text: `📢 ${action.text}` }).catch(() => {});
      break; }
    case 'block': await sock.updateBlockStatus(action.target, action.op); break;
    case 'dmNotice':
      await sendBounded(action.target, { text: action.text }).catch(() => {}); break;
    case 'communityList': {
      // Baileys exposes only groups the bot participates in; metadata
      // linkedParent = community JID. Invite code needs bot admin there.
      const fetched = await sock.groupFetchAllParticipating().catch(() => ({}));
      const all = (fetched && typeof fetched === 'object' && !Array.isArray(fetched)) ? fetched : {};
      const me = sock.user?.id?.split(':')[0] + '@s.whatsapp.net';
      const hereRaw = all[chat];
      const here = (hereRaw && typeof hereRaw === 'object' && !Array.isArray(hereRaw)) ? hereRaw : null;
      const parent = (typeof here?.linkedParent === 'string' && here.linkedParent)
        || (here?.isCommunity ? chat : null);
      const groups = [];
      let invites = 0;
      for (const [jid, metaRaw] of Object.entries(all)) {
        const meta = (metaRaw && typeof metaRaw === 'object' && !Array.isArray(metaRaw)) ? metaRaw : {};
        const botAdmin = (Array.isArray(meta.participants) ? meta.participants : []).some(pt =>
          pt && typeof pt === 'object' && pt.admin && [pt.id, pt.phoneNumber, pt.lid].includes(me));
        let invite = null;
        if (botAdmin && parent && meta.linkedParent === parent && invites < 20) {
          invites++;
          const code = await sock.groupInviteCode(jid).catch(() => null);
          if (code) invite = `https://chat.whatsapp.com/${code}`;
        }
        groups.push({ jid, subject: meta.subject, linkedParent: meta.linkedParent || null,
          isCommunityAnnounce: !!meta.isCommunityAnnounce, botAdmin, invite });
      }
      await sock.sendMessage(chat, { text: formatCommunity(groups, chat, parent) }).catch(() => {});
      break; }
    case 'status': {
      // Fanout list is user JIDs only, bounded: junk keys in the
      // users map (group/channel/LID-shaped rows) must not ride it.
      const statusJidList = Object.keys(peace.db.users || {})
        .filter(j => /^\d{5,20}(:\d+)?@s\.whatsapp\.net$/.test(j))
        .slice(-5000);
      await sock.sendMessage('status@broadcast', { text: action.text },
        { statusJidList }); break; }
    case 'statusreact': {
      // Full-screen reaction annotation: any viewer tap floods the emoji
      // and sends a private sticker reaction back to this account.
      const annotation = buildReactionAnnotation(action.emoji);
      if (!annotation) throw new Error('reaction emoji not usable');
      const q = quotedOf(msg);
      const inner = q?.message?.viewOnceMessageV2?.message
        || q?.message?.viewOnceMessage?.message || q?.message;
      let payload;
      if (inner?.imageMessage || inner?.videoMessage) {
        const kind = inner.imageMessage ? 'image' : 'video';
        payload = { [kind]: await dlMedia(q, 64),
          caption: action.caption || '',
          interactiveAnnotations: [annotation] };
      } else {
        payload = { image: await toPng(Buffer.from(statusCardSvg(action.caption))),
          caption: '', interactiveAnnotations: [annotation] };
      }
      const statusJidList = Object.keys(peace.db.users || {})
        .filter(j => /^\d{5,20}(:\d+)?@s\.whatsapp\.net$/.test(j))
        .slice(-5000);
      await sock.sendMessage('status@broadcast', payload,
        { statusJidList });
      break; }
    case 'presence':
      try { await sock.sendPresenceUpdate(action.value, chat); }
      catch (e) {
        // Last-set was persisted before delivery: restore the
        // previous state so .presence status stays truthful.
        if ('prev' in action) {
          if (action.prev) peace.db.settings.presence = action.prev;
          else delete peace.db.settings.presence;
        }
        throw e;
      }
      break;
    case 'viewonce': {
      const dlCtx = typeof sock.updateMediaMessage === 'function'
        ? { reuploadRequest: u => sock.updateMediaMessage(u) } : {};
      const qv = quotedOf(msg);
      console.log(`vv action chat=${chat} quoted=${qv?.key?.id || 'none'} ` +
        `participant=${qv?.key?.participant || '-'} alt=${qv?.key?.participantAlt || '-'} ` +
        `vault=${Object.keys(peace.db.vvVault || {}).length}`);
      const vvGate = vvRevealDecision({ mem: memNow().level });
      if (!vvGate.reveal) { await sendActionText(chat, '👁️ ' + vvGate.text); break; }
      await revealViewOnce({ quoted: qv, store: albumStore, chat, msg,
        vault: peace.db, waMsg: qv?.key?.id ? waMsgStore.get(qv.key.id) : null,
        download: env => dlMedia(env, 64, dlCtx),
        send: payload => sock.sendMessage(chat, payload, { quoted: msg }) });
      break; }
    case 'mediavaultResend': {
      const env = vaultEnvelope(peace.db, chat, action.id);
      if (!env) { await sendActionText(chat,
        '🗄️ That vault item is gone (purged or deleted). `.mediavault` shows what I still hold.'); break; }
      try {
        const dlCtx = typeof sock.updateMediaMessage === 'function'
          ? { reuploadRequest: u => sock.updateMediaMessage(u) } : {};
        const buf = await dlMedia(env, 64, dlCtx);
        const kind = { voice: 'audio', audio: 'audio', photo: 'image',
          video: 'video', gif: 'video', document: 'document',
          sticker: 'sticker' }[action.kind] || 'document';
        const payload = { [kind]: buf };
        if (action.kind === 'voice') {
          payload.ptt = true;
          const orig = env.message?.audioMessage;
          if (orig?.waveform?.length) payload.waveform = Buffer.from(orig.waveform);
          if (orig?.seconds) payload.seconds = orig.seconds;
        }
        if (kind === 'document')
          payload.fileName = action.fileName || env.entry.fileName
            || env.entry.caption || 'peace-file';
        if (kind === 'video' && action.kind === 'gif') payload.gifPlayback = true;
        if (env.entry.mimetype) payload.mimetype = env.entry.mimetype;
        if (kind !== 'audio' && kind !== 'sticker') payload.caption = action.context;
        await sock.sendMessage(chat, payload, { quoted: msg });
        if (kind === 'audio' || kind === 'sticker')
          await sendActionText(chat, action.context, { mentions: action.mentions || [] });
      } catch (e) {
        console.error('mediavault resend', e.message);
        await sendActionText(chat, '🗄️ Could not resend that vault item — WhatsApp may have expired the media. The index entry stays; ask the sender to re-send it.');
      }
      break; }
    case 'sticker': case 'toimg': {
      const q = quotedOf(msg) || msg;
      try {
        const dlCtx = typeof sock.updateMediaMessage === 'function'
          ? { reuploadRequest: u => sock.updateMediaMessage(u) } : {};
        const buf = await dlMedia(q, 16, dlCtx);
        if (action.type === 'sticker')
          await sock.sendMessage(chat, { sticker: await toSticker(buf) }, { quoted: msg });
        else
          await sock.sendMessage(chat, { image: await toPng(buf) }, { quoted: msg });
      } catch (e) {
        await sock.sendMessage(chat, { text: action.type === 'sticker'
          ? '🎨 Reply to an image/video with `.sticker` to make a sticker — that media could not be downloaded.'
          : '🖼️ Reply to a sticker with `.toimg` — that media could not be downloaded.' },
          { quoted: msg }).catch(() => {});
      }
      break; }
    case 'stickerpack': case 'stickerpackMine': case 'stickerpackAdd': {
      const sender = msg.key.participant || msg.key.remoteJid;
      const u = packUser(peace.db, sender); // arena record, same as remove/list/exif
      if (action.type === 'stickerpackAdd') {
        const q = quotedOf(msg) || msg;
        try {
          const webp = await toSticker(await dlMedia(q, 16));
          const r = userPackAdd(u, webp.toString('base64'));
          await sendActionText(chat, r.ok
            ? `🎒 Added to your pack (${r.count}/30). \`.stickerpack mine\` sends it.`
            : `⚠️ ${r.why}.`,
            { buttons: ['.stickerpack mine', '.stickerpack list'] });
          if (r.ok) await sock.sendMessage(chat, { sticker: webp });
        } catch { await sock.sendMessage(chat, { text:
          '🎒 Reply to an image/sticker with `.stickerpack add` to save it to your pack.' }, { quoted: msg }); }
        break;
      }
      if (action.type === 'stickerpackMine') {
        const { files: myFiles, dropped } = userPackFiles(u);
        if (!myFiles.length) { await sendActionText(chat,
          '🎒 Your pack is empty. Reply to an image with `.stickerpack add`, or grab `.stickerpack peacethefirst`.',
          { buttons: ['.stickerpack peacethefirst', '.stickerpack'] }); break; }
        // Native pack first (tap → add whole pack); loose stickers
        // only as honest fallback / below the 3-sticker WA floor.
        let native = null;
        if (myFiles.length >= 3) {
          try { native = await sendNativeStickerPack({ sock, chat,
            pack: { id: 'peace-my-pack',
              name: stickerExif(u).name || 'My Peace Pack 🌌',
              publisher: stickerExif(u).publisher || 'peacethefirst',
              description: 'My own Peace-xmd sticker pack' },
            files: myFiles, trayWebp: myFiles[0].buffer,
            baileys: { encryptedStream, MEDIA_HKDF_KEY_MAPPING, MEDIA_PATH_MAP },
            generate: generateWAMessageFromContent }); }
          catch (e) { console.error('stickerpack mine native:', e.message); }
        }
        if (native) { await sendActionText(chat,
          `🎒 *Your sticker pack*${stickerExif(u).name ? ` — ${stickerExif(u).name}` : ''} — ${native.count} sticker(s)${native.animated ? ` · ${native.animated} animated` : ''}\nTap the pack above to add it whole.`,
          { buttons: ['.stickerpack list', '.stickerpack'] }); break; }
        await sock.sendMessage(chat, { text: `🎒 *Your sticker pack* — ${myFiles.length} sticker(s)${dropped ? ` · ${dropped} unreadable/over-cap skipped` : ''}${myFiles.length < 3 ? ' · add ' + (3 - myFiles.length) + ' more for a native tap-to-add pack' : ''}` });
        for (const f of myFiles) await sock.sendMessage(chat, { sticker: f.buffer });
        break;
      }
      const pack = packById(action.pack);
      if (!pack) break;
      await sock.sendMessage(chat, { text: packCard(pack) });
      const files = [];
      for (const [i, st] of pack.stickers.entries()) {
        const webp = await toSticker(houseCardArt(st.file));
        files.push({ name: `${i}.webp`, buffer: webp, emojis: st.emojis,
          label: st.label });
      }
      // Native stickerPackMessage first: one tap adds the whole
      // pack (animated metadata rides along). Loose stickers +
      // .wastickers only if the native relay honestly fails.
      let native = null;
      try { native = await sendNativeStickerPack({ sock, chat, pack, files,
        trayWebp: await toSticker(houseCardArt(pack.tray)),
        baileys: { encryptedStream, MEDIA_HKDF_KEY_MAPPING, MEDIA_PATH_MAP },
        generate: generateWAMessageFromContent }); }
      catch (e) { console.error('stickerpack native:', e.message); }
      if (native) { await sendActionText(chat,
        `🌌 *${pack.name}* sent — tap the pack above to add it whole.`,
        { buttons: ['.stickerpack mine', '.stickerpack'] }); break; }
      for (const f of files) await sock.sendMessage(chat, { sticker: f.buffer });
      const tray = await ffmpegPipe(['-i', 'pipe:0', '-vf', 'scale=96:96', '-frames:v', '1',
        '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1'], houseCardArt(pack.tray));
      await sock.sendMessage(chat, { document: buildWastickers(pack, files, tray),
        fileName: `${pack.id}.wastickers`, mimetype: 'application/octet-stream',
        caption: `🌌 ${pack.name} — native pack could not send, import this in a sticker-maker app to install the whole pack` });
      break; }
    case 'fakecall': {
      // Library/settings live per sender; media files on disk under
      // the data dir (db keeps metadata only — no video in json).
      const sender = callTarget(msg.key, { selfJid: sock.user?.id })
        || msg.key.participant || chat;
      const db = peace.db;
      const settings = fcSettings(db, sender);
      const lib = () => fcList(db, sender);
      const say = (text, buttons = ['.fakecall list', '.fakecall preview', '.fakecall settings']) =>
        sendActionText(chat, text, { buttons });
      const q = quotedOf(msg);
      const inner = q?.message?.viewOnceMessageV2?.message || q?.message?.viewOnceMessage?.message || q?.message;
      const quotedVideo = inner?.videoMessage ? q : (msg.message?.videoMessage ? msg : null);
      const quotedAudio = inner?.audioMessage ? q : (msg.message?.audioMessage ? msg : null);
      if (action.sub === 'stop') {
        const s = await stopFakeCall();
        await say(s.ok ? '📵 Fake call ended.'
          : `📵 ${s.why}. \`.fakecall\` rings you with your saved video.`);
        break;
      }
      if (action.sub === 'settings') { await say(fakeCallHelp(settings, lib())); break; }
      if (action.sub === 'list') { await say(fakeCallListCard(lib())); break; }
      if (action.sub === 'on' || action.sub === 'off') {
        fcSettings(db, sender, { enabled: action.sub === 'on' }); peace.save();
        await say(action.sub === 'on'
          ? '📞 Fake call *ON* — `.fakecall` rings you with your saved video.'
          : '📵 Fake call *OFF* — `.fakecall on` re-enables. Library and settings kept.');
        break;
      }
      if (['mode', 'frame', 'speed', 'loop', 'mute', 'audio', 'zoom', 'pos'].includes(action.sub)) {
        const key = action.sub;
        const next = fcSettings(db, sender, { [key]: action.value }); peace.save();
        await say(`📞 Fake call ${key} → *${action.value}*` +
          (key === 'frame' && action.value === 'stretch'
            ? '\n⚠️ Stretch distorts the picture. `frame smart` keeps your clip shape.'
            : '') +
          `\n${fakeCallHelp(next, lib()).split('\n')[0]}`,
          ['.fakecall preview', '.fakecall', '.fakecall settings']);
        break;
      }
      if (action.sub === 'duration') {
        fcSettings(db, sender, { durationSec: action.value }); peace.save();
        await say(action.value
          ? `📞 Fake call auto-hangup after *${action.value}s*.`
          : '📞 Fake call runs until either side hangs up.');
        break;
      }
      if (action.sub === 'pan') {
        fcSettings(db, sender, action.value); peace.save();
        await say(`📞 Fake call pan → x ${action.value.panX}% y ${action.value.panY}%. \`.fakecall preview\` checks framing.`);
        break;
      }
      if (action.sub === 'use') {
        const r = fcSelect(db, sender, action.index); peace.save();
        await say(r.ok ? `🎬 Now using *${r.video.name}* for fake calls.`
          : `⚠️ ${r.why}`);
        break;
      }
      if (action.sub === 'delete') {
        const r = fcRemove(db, sender, action.index);
        if (r.ok && r.video.file) fs.promises.unlink(r.video.file).catch(() => {});
        peace.save();
        await say(r.ok ? `🗑️ Deleted *${r.video.name}* from your fake-call library.`
          : `⚠️ ${r.why}`);
        break;
      }
      if (action.sub === 'set') {
        const srcMsg = action.audio ? (quotedAudio || quotedVideo) : quotedVideo;
        if (!srcMsg) {
          await say(action.audio
            ? '🔊 Reply to an audio/voice note with `.fakecall set audio` to save it as your call soundtrack.'
            : '🎬 Reply to a video with `.fakecall set [name]` — it is saved and reused for every fake call.');
          break;
        }
        const buf = await dlMedia(srcMsg, FC_MAX_BYTES / 1048576);
        if (!buf?.length || buf.length > FC_MAX_BYTES) {
          await say(`⚠️ That media is over ${FC_MAX_BYTES / 1048576}MB — trim/compress it, then \`.fakecall set\` again.`);
          break;
        }
        const dir = fcDir(sender);
        await fs.promises.mkdir(dir, { recursive: true });
        if (action.audio) {
          const file = path.join(dir, 'soundtrack.bin');
          await fs.promises.writeFile(file, buf);
          fcUser(db, sender).audioFile = file; peace.save();
          await say('🔊 Soundtrack saved — fake calls play it instead of the clip audio. `.fakecall audio none` mutes, delete it by saving another.');
          break;
        }
        const tmp = path.join(dir, `incoming-${Date.now()}.mp4`);
        await fs.promises.writeFile(tmp, buf);
        const probe = await probeMedia(tmp);
        const r = fcAddVideo(db, sender, { name: action.name || 'clip',
          file: tmp, ...probe, bytes: buf.length });
        if (!r.ok) { fs.promises.unlink(tmp).catch(() => {}); await say(`⚠️ ${r.why}`); break; }
        const file = path.join(dir, `${r.video.id}.mp4`);
        await fs.promises.rename(tmp, file).catch(() => {});
        r.video.file = file; peace.save();
        await say(`🎬 Saved *${r.video.name}*${probe.width ? ` ${probe.width}×${probe.height}` : ''}` +
          `${probe.durationSec ? ` ${probe.durationSec}s` : ''} — it now loops on every fake call.\n` +
          `\`.fakecall preview\` checks framing · \`.fakecall\` rings you · frame is *${settings.frame}*` +
          `${probe.width && probe.height && probe.height > probe.width && settings.frame === 'smart' ? ' (portrait clip → portrait call frame, no stretch)' : ''}`,
          ['.fakecall preview', '.fakecall', '.fakecall list']);
        break;
      }
      // preview + call share source resolution: replied video wins
      // one-off, else the saved selection.
      let sourceFile = null, sourceMeta = null, oneOffBuf = null;
      const saved = fcSelected(db, sender);
      if (quotedVideo) {
        oneOffBuf = await dlMedia(quotedVideo, 64);
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-fakecall-src-'));
        sourceFile = path.join(dir, 'src.mp4');
        fs.writeFileSync(sourceFile, oneOffBuf);
        sourceMeta = await probeMedia(sourceFile);
      } else if (saved?.file && fs.existsSync(saved.file)) {
        sourceFile = saved.file; sourceMeta = saved;
      }
      if (action.sub === 'preview') {
        if (!sourceFile) {
          await say('🎬 Nothing to preview — reply to a video with `.fakecall set`, or reply to one with `.fakecall preview`.');
          break;
        }
        try {
          const prep = await prepareFakeCallMedia({ input: sourceFile,
            settings, source: sourceMeta, previewSec: 3 });
          await sock.sendMessage(chat, {
            video: fs.readFileSync(prep.videoFile), gifPlayback: true,
            caption: `🎬 *Framing preview* ${prep.width}×${prep.height} · frame ${settings.frame} · speed ${settings.speed}× · zoom ${settings.zoom} · pos ${settings.pos}\nThis shape is what the call camera sends. Adjust with \`.fakecall frame|zoom|pos|pan\`, then \`.fakecall\`.` },
            { quoted: msg });
          fs.rmSync(prep.dir, { recursive: true, force: true });
        } catch (e) {
          await say(`⚠️ Preview could not render (${String(e.message || e).slice(0, 120)}). The call itself would use the raw clip letterboxed.`);
        }
        break;
      }
      // call
      if (!settings.enabled) {
        await say('📵 Fake call is *OFF* for you — `.fakecall on` re-enables it.');
        break;
      }
      if (fakeCallState().active) {
        await say('📞 A fake call is already ringing/live. `.fakecall stop` ends it first.');
        break;
      }
      const target = callTarget(msg.key, { selfJid: sock.user?.id });
      if (!target) {
        await say('📵 Cannot ring the bot itself — run `.fakecall` from your personal number.');
        break;
      }
      const soundtrack = lib().audioFile && fs.existsSync(lib().audioFile)
        ? lib().audioFile : null;
      if (!sourceFile && !(settings.mode === 'voice' && soundtrack)) {
        await say(fakeCallHelp(settings, lib()));
        break;
      }
      let prep = null, prepError = null;
      if (sourceFile) {
        try {
          prep = await prepareFakeCallMedia({ input: sourceFile, settings,
            source: sourceMeta });
        } catch (e) { prepError = String(e.message || e).slice(0, 120); }
      }
      const r = await placeFakeCall({ sock, target, mode: settings.mode,
        videoFile: prep?.videoFile || sourceFile,
        videoBuf: prep ? null : oneOffBuf,
        audioFile: settings.mute || settings.audio === 'none' ? null
          : (soundtrack || prep?.audioFile || null),
        width: prep?.width || 640, height: prep?.height || 360,
        loop: settings.loop, durationSec: settings.durationSec });
      if (r.ok) {
        await say(settings.mode === 'voice'
          ? '📞 Ringing you now — answer the voice call and your saved audio plays. `.fakecall stop` ends it.'
          : `📞 Ringing you now — answer the video call and ${saved && !quotedVideo ? `*${saved.name}*` : 'your video'} loops as the camera (${prep ? `${prep.width}×${prep.height} ${settings.frame}` : 'raw clip, letterboxed'}). \`.fakecall stop\` ends it.`,
          ['.fakecall stop', '.fakecall settings']);
      } else {
        // Honest fallback: no ring happened; looping video in chat.
        const fb = oneOffBuf || (sourceFile ? fs.readFileSync(sourceFile) : null);
        if (fb) await sock.sendMessage(chat, { video: fb, gifPlayback: true,
          caption: `📵 Call could not ring: ${r.error}${prepError ? ` (framing: ${prepError})` : ''}\nLooping your video here instead — reply \`.fakecall\` to retry.` },
          { quoted: msg });
        else await say(`📵 Call could not ring: ${r.error}`);
      }
      break; }
    case 'livephoto': {
      const q = quotedOf(msg);
      const inner = q?.message?.viewOnceMessageV2?.message || q?.message?.viewOnceMessage?.message || q?.message;
      let still;
      if (inner?.imageMessage) still = await dlMedia(q, 16);
      else if (msg.message?.imageMessage) still = await dlMedia(msg, 16);
      else still = houseCardArt('assets/cards/breakthrough-lotus.jpg');
      const clip = await makeZoomClip(still);
      const assoc = proto.MessageAssociation?.AssociationType?.MOTION_PHOTO;
      await sendLivePhoto({ sock, send: sendBounded, chat, stillBuf: still, clipBuf: clip,
        caption: action.caption || '🌌 Peace-xmd live photo — long-press 🥷🏼',
        prepare: prepareWAMessageMedia, generate: generateWAMessageFromContent, assoc });
      break; }
    case 'products': {
      const headerImage = houseCardArt('assets/cards/breakthrough-lotus.jpg');
      await sendProductList({ sock, send: sendBounded, chat, headerImage,
        prepare: prepareWAMessageMedia, generate: generateWAMessageFromContent });
      break; }
    case 'voalbum': {
      const q = quotedOf(msg);
      const want = clampAlbumCount(action.count);
      const dlCtx = typeof sock.updateMediaMessage === 'function'
        ? { reuploadRequest: u => sock.updateMediaMessage(u) } : {};
      const { items, failed, quotedMedia } = await collectAlbum({
        quoted: q, store: albumStore, chat, want,
        download: env => dlMedia(env, 64, dlCtx) });
      if (!quotedMedia) {
        await sock.sendMessage(chat, { text:
          '❄️ Send 2-10 images/videos, then reply to the last one with .voalbum\nOptional: .voalbum 3 = only last 3' },
          { quoted: msg });
        break;
      }
      if (items.length < 2) {
        await sock.sendMessage(chat, { text:
          `❄️ Only ${items.length} media found${failed ? ` (${failed} download failed)` : ''}. Send the images/videos first in this chat, then reply to the last one with .voalbum` },
          { quoted: msg });
        break;
      }
      await sendVoAlbum({ sock, send: sendBounded, chat, items,
        prepare: prepareWAMessageMedia, generate: generateWAMessageFromContent });
      if (failed) await sock.sendMessage(chat, { text:
        `⚠️ Album sent with ${items.length}; ${failed} download(s) failed.` },
        { quoted: msg });
      break; }
    case 'bizcard': {
      // Owner card (PEACE_OWNER) else the bot's own number; pills
      // are DM-only. A LID id is never dressed as a phone number.
      const number = cardNumber(peace.owner, sock.user?.id);
      if (!number) throw friendlyError(
        'The owner number is not configured as a phone number, so ' +
        'no business card was sent. Owner: set PEACE_OWNER to a number.');
      const card = buildBizCard({ number,
        name: action.name || process.env.PEACE_BIZ_NAME || 'Peace-xmd',
        // Description was a buildBizCard field nothing ever fed:
        // the card always repeated its name as the description.
        description: process.env.PEACE_BIZ_DESCRIPTION || '' });
      const out = await deliverBizCard({ key: msg.key, card,
        hasPills: 'businessInteractionPills' in proto.ContextInfo.prototype,
        generate: generateWAMessageFromContent,
        relay: (t, m, o) => sock.relayMessage(t, m, o),
        send: (t, c) => sock.sendMessage(t, c),
        userJid: sock.user?.id });
      // Refused (no DM target) must fail the confirm-after gate:
      // logging alone let the "card sent" claim post anyway.
      if (out.mode === 'refused') throw friendlyError(
        'I could not find a DM to deliver the business card to, ' +
        'so nothing was sent. Message me directly for the card.');
      break; }
    case 'adminbadge': {
      // Native proto field-3 showAdminBadge via relayMessage; no monkeypatch.
      const { message, options } = buildAdminBadge({
        on: action.on,
        // ?? not ||: an explicit empty label (clear) must remove the
        // tag, not resurrect the default label.
        label: action.label ?? process.env.PEACE_ADMIN_LABEL ?? 'PEACE' });
      await sock.relayMessage(chat, message, options);
      break; }
    case 'tagadmins': {
      const admins = dedupeParticipants(meta?.participants).filter(p => p.admin).map(p => p.canonical);
      await sock.sendMessage(chat, { text: action.text || '👑 Admins, attention please.',
        mentions: admins }); break; }
    case 'foreigners': {
      if (!/^[1-9]\d{0,3}$/.test(String(action.code || '')))
        throw friendlyError('No anti-foreign code is set here — set one first: .antiforeign <country code>.');
      const bad = dedupeParticipants(meta?.participants).map(p => p.canonical)
        .filter(id => id.endsWith('@s.whatsapp.net') && !jidOf(id).split('@')[0].startsWith(action.code));
      await sock.sendMessage(chat, { text: bad.length
        ? `🌍 Outside +${action.code} (${bad.length}):\n${bad.slice(0, 100).map(a => tagOf(a)).join('\n')}${bad.length > 100 ? `\n…and ${bad.length - 100} more.` : ''}`
        : `✅ Everyone is +${action.code}.`, mentions: bad.slice(0, 100) }); break; }
    case 'groupRequests': case 'groupRequestsApprove': case 'groupRequestsReject': {
      // A failed list fetch is NOT "no pending requests".
      const reqs = (await sock.groupRequestParticipantsList(chat))
        .filter(r => r?.jid).slice(0, 512);
      if (action.type === 'groupRequests') {
        await sock.sendMessage(chat, { text: reqs.length
          ? `📥 Join requests (${reqs.length}):\n${reqs.slice(0, 100).map(r => tagOf(r.jid)).join('\n')}${reqs.length > 100 ? `\n…and ${reqs.length - 100} more.` : ''}`
          : '📥 No pending join requests.',
          mentions: normalizeParticipants(reqs.slice(0, 100).map(r => r.jid)) });
      } else if (reqs.length) {
        const res = await sock.groupRequestParticipantsUpdate(chat, normalizeParticipants(reqs.map(r => r.jid)),
          action.type === 'groupRequestsApprove' ? 'approve' : 'reject');
        const outcome = participantOutcome(res);
        if (!outcome.ok) throw friendlyError(outcome.reason);
        await sock.sendMessage(chat, { text: `✅ ${reqs.length} request(s) ${action.type === 'groupRequestsApprove' ? 'approved' : 'rejected'}.` });
      } else await sock.sendMessage(chat, { text: '📥 No pending join requests.' });
      break; }
    case 'pin': { const q = quotedOf(msg);
      if (!q) throw friendlyError(`Reply to the message you want ${action.pin ? 'pinned' : 'unpinned'} — nothing was ${action.pin ? 'pinned' : 'unpinned'}.`);
      await sock.sendMessage(chat, { pin: q.key, type: action.pin ? 1 : 2, time: 604800 });
      break; }
    case 'listOnline': {
      const people = dedupeParticipants(meta?.participants);
      const online = await collectOnline({ people, presenceCache,
        subscribe: id => sock.presenceSubscribe(id) });
      await sendActionText(chat, (online.length
        ? `🟢 *Online now (${online.length}/${people.length})*\n${online.map(a => tagOf(a)).join('\n')}`
        : `⚪ Nobody showing online right now (0/${people.length}).`) +
        '\nWhatsApp only shares presence for people recently active or typing — everyone else reads offline here even with the app open.',
        { mentions: online, buttons: ['.listonline', '.groupinfo', '.gcsettings'] });
      break; }
    case 'clearChat':
      await sock.chatModify({ clear: { messages: [{ id: msg.key.id, fromMe: !!msg.key.fromMe,
        timestamp: msg.messageTimestamp }] } }, chat); break;
    case 'privacy':
      await sock.updatePrivacySettings(action.key, action.value); break;
    case 'privacyShow': {
      const p = await sock.fetchPrivacySettings(true).catch(() => null);
      await sock.sendMessage(chat, { text: p
        ? '🔒 *Privacy*\n' + Object.entries(p).map(([k, v]) => `${k}: ${v}`).join('\n')
        : '⚠️ Could not fetch privacy settings.' });
      break; }
    case 'vision': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const key = process.env.GROQ_API_KEY;
      if (!key) { await sock.sendMessage(chat, { text: aiDownText() }); break; }
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
        body: JSON.stringify({ model: process.env.GROQ_VISION_MODEL || 'qwen/qwen3.8-27b',
          messages: [{ role: 'user', content: [{ type: 'text', text: action.prompt },
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${buf.toString('base64')}` } }] }] }),
        signal: AbortSignal.timeout(60000) });
      const j = await readBoundedJson(res).catch(() => ({}));
      await sock.sendMessage(chat, { text: `👁️ ${scrubEnvLeak(j.choices?.[0]?.message?.content || '').slice(0, 2000) || `Vision provider returned ${res.status} — try again.`}` },
        { quoted: msg });
      break; }
    case 'transcribe': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const key = process.env.GROQ_API_KEY;
      if (!key) { await sock.sendMessage(chat, { text: aiDownText() }); break; }
      const form = new FormData();
      form.append('file', new Blob([buf], { type: 'audio/ogg' }), 'voice.ogg');
      form.append('model', process.env.GROQ_STT_MODEL || 'whisper-large-v3-turbo');
      const res = await fetch('https://api.groq.com/openai/v1/audio/transcriptions',
        { method: 'POST', headers: { authorization: `Bearer ${key}` }, body: form,
          signal: AbortSignal.timeout(60000) });
      const j = await readBoundedJson(res).catch(() => ({}));
      await sock.sendMessage(chat, { text: `🎙️ ${scrubEnvLeak(j.text || '') || `Transcription provider returned ${res.status} — try again.`}` }, { quoted: msg });
      break; }
    case 'enhance': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const out = await ffmpegPipe(['-i', 'pipe:0', '-vf',
        'scale=iw*2:ih*2:flags=lanczos,unsharp=5:5:1.0:5:5:0.0', '-f', 'image2pipe',
        '-vcodec', 'png', 'pipe:1'], buf);
      await sock.sendMessage(chat, { image: out, caption: '✨ Enhanced' }, { quoted: msg });
      break; }
    case 'clearTmp': {
      for (const d of [os.tmpdir(), 'tmp', 'data/tmp']) {
        try { for (const f of fs.readdirSync(d))
          if (/^(peace|ytdlp|wa-)/i.test(f)) fs.rmSync(path.join(d, f), { recursive: true, force: true });
        } catch {}
      }
      break; }
    case 'leaveGroup': await sock.groupLeave(chat); break;
    case 'joinGroup': {
      const id = await sock.groupAcceptInvite(action.code).catch(() => null);
      await sock.sendMessage(chat, { text: id ? '✅ Joined group.' : '⚠️ Could not join — link invalid/expired.' });
      break; }
    case 'blocklist': {
      const list = await sock.fetchBlocklist().catch(() => []);
      await sock.sendMessage(chat, { text: list.length
        ? `🚫 Blocked:\n${list.map(a => tagOf(a)).join('\n')}` : 'Nobody blocked.',
        mentions: list });
      break; }
    case 'fullpp': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      await sock.updateProfilePicture(sock.user.id, buf); break; }
    case 'saveMedia': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 64);
      const inner = q.message?.viewOnceMessageV2?.message || q.message;
      const kind = inner?.videoMessage ? 'video' : inner?.audioMessage ? 'audio' : 'image';
      if (peace.owner) await sock.sendMessage(peace.owner,
        { [kind]: buf, caption: `💾 Saved from ${chat}` });
      break; }
    case 'autobio': {
      const bio = peace.db.settings?.autobio;
      if (bio) await sock.updateProfileStatus(bio).catch(() => {});
      break; }
    case 'vcfExport': {
      const { vcf, count } = buildVcf(meta?.participants || [], meta?.subject || 'group');
      if (!count) { await sock.sendMessage(chat,
        { text: '📇 No exportable numbers (members hidden behind LIDs).' }); break; }
      await sock.sendMessage(chat, { document: Buffer.from(vcf),
        mimetype: 'text/vcard',
        fileName: `${(meta?.subject || 'group').replace(/[^\w.-]+/g, '_')}.vcf`,
        caption: `📇 ${count} contacts from ${meta?.subject || 'this group'}` },
        { quoted: msg });
      break; }
    case 'getpp': {
      const url = await sock.profilePictureUrl(action.target, 'image').catch(() => null);
      if (url) await sock.sendMessage(chat,
        { image: { url }, caption: `🖼️ @${String(action.target).split('@')[0]}`,
          mentions: String(action.target).endsWith('@s.whatsapp.net') ? [action.target] : [] },
        { quoted: msg });
      else await sock.sendMessage(chat,
        { text: '🖼️ No profile picture visible (none set, or privacy hides it).' },
        { quoted: msg });
      break; }
    case 'setpp': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      await sock.updateProfilePicture(
        action.scope === 'group' ? chat : sock.user.id, buf);
      await sock.sendMessage(chat, { text: '🖼️ Profile picture updated.' }, { quoted: msg });
      break; }
    case 'imgEffect': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const vf = action.effect === 'blur' ? 'gblur=sigma=14'
        : "format=gray,eq=contrast=1.35:brightness=-0.08,vignette=PI/4," +
          "drawtext=text='WASTED':fontcolor=red:fontsize=h/8:x=(w-text_w)/2:y=h*0.78:borderw=3:bordercolor=black";
      const out = await ffmpegPipe(['-i', 'pipe:0', '-vf', vf,
        '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1'], buf);
      await sock.sendMessage(chat, { image: out,
        caption: action.effect === 'blur' ? '🌫️ Blurred' : '💀 WASTED' }, { quoted: msg });
      break; }
    case 'removebg': {
      const key = process.env.REMOVEBG_API_KEY;
      if (!key) { await sock.sendMessage(chat,
        { text: '🖼️ Background removal is resting on this host right now. Try .sticker or .toimg meanwhile. (owner: connect the service on the host)' },
        { quoted: msg }); break; }
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const form = new FormData();
      form.append('image_file', new Blob([buf], { type: 'image/jpeg' }), 'image.jpg');
      form.append('size', 'auto');
      const res = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST', headers: { 'X-Api-Key': key }, body: form,
        signal: AbortSignal.timeout(60000) });
      if (!res.ok) { await sock.sendMessage(chat,
        { text: `⚠️ remove.bg returned ${res.status} — check the key/credits.` },
        { quoted: msg }); break; }
      const outBuf = await readBoundedBody(res, 16 * 1024 * 1024).catch(() => null);
      if (!outBuf) { await sock.sendMessage(chat,
        { text: '⚠️ Background removal returned an oversized file — try a smaller image.' },
        { quoted: msg }); break; }
      if (!sniffMime(outBuf)?.startsWith('image/')) { await sock.sendMessage(chat,
        { text: '⚠️ Background removal returned non-image data — try again.' }, { quoted: msg }); break; }
      await sock.sendMessage(chat,
        { image: outBuf, caption: '🖼️ Background removed' }, { quoted: msg });
      break; }
    case 'toGif': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const out = await ffmpegPipe(['-i', 'pipe:0', '-vf',
        'fps=15,scale=360:-2:flags=lanczos', '-an', '-pix_fmt', 'yuv420p',
        '-movflags', 'frag_keyframe+empty_moov', '-f', 'mp4', 'pipe:1'], buf);
      await sock.sendMessage(chat, { video: out, gifPlayback: true, caption: '🎞️ GIF' },
        { quoted: msg });
      break; }
    case 'forwardQuoted': {
      const q = quotedOf(msg);
      if (!q) { await sock.sendMessage(chat,
        { text: '↪️ Reply to a message with .forward [@user].' }, { quoted: msg }); break; }
      await sock.sendMessage(action.target || chat, { forward: q });
      if (action.target && action.target !== chat)
        await sock.sendMessage(chat, { text: '↪️ Forwarded.' }, { quoted: msg });
      break; }
    case 'uploadUrl': {
      const q = quotedOf(msg) || msg;
      const inner = q.message?.viewOnceMessageV2?.message || q.message || {};
      const kind = inner.videoMessage ? ['mp4', 'video/mp4']
        : inner.audioMessage ? ['ogg', 'audio/ogg']
        : inner.stickerMessage ? ['webp', 'image/webp']
        : inner.documentMessage ? [(inner.documentMessage.fileName || 'file.bin').split('.').pop(),
            inner.documentMessage.mimetype || 'application/octet-stream']
        : ['jpg', 'image/jpeg'];
      const buf = await dlMedia(q, 64);
      const form = new FormData();
      form.append('reqtype', 'fileupload');
      form.append('fileToUpload', new Blob([buf], { type: kind[1] }), `peace.${kind[0]}`);
      const res = await fetch('https://catbox.moe/user/api.php',
        { method: 'POST', body: form, signal: AbortSignal.timeout(60000) });
      const text = (await readBoundedText(res).catch(() => '')).trim();
      await sock.sendMessage(chat, { text: res.ok && text.startsWith('http')
        ? `🔗 ${text}` : '⚠️ Upload failed — catbox refused the file.' }, { quoted: msg });
      break; }
    case 'telegramSticker': {
      const token = process.env.TELEGRAM_BOT_TOKEN;
      if (!token) { await sock.sendMessage(chat,
        { text: '✈️ Telegram stickers are resting on this host right now. (owner: connect the service on the host)' },
        { quoted: msg }); break; }
      const api = `https://api.telegram.org/bot${token}`;
      const set = await readBoundedJson(await fetch(
        `${api}/getStickerSet?name=${encodeURIComponent(action.pack)}`,
        { signal: AbortSignal.timeout(30000) })).catch(() => ({}));
      const sticker = set.result?.stickers?.[action.index || 0];
      if (!sticker) { await sock.sendMessage(chat,
        { text: `✈️ Pack "${action.pack}" not found or index out of range.` },
        { quoted: msg }); break; }
      if (sticker.is_animated) { await sock.sendMessage(chat,
        { text: '✈️ That sticker is animated (.tgs) — WhatsApp cannot take it. Try another index.' },
        { quoted: msg }); break; }
      const file = await readBoundedJson(await fetch(
        `${api}/getFile?file_id=${encodeURIComponent(sticker.file_id)}`,
        { signal: AbortSignal.timeout(30000) })).catch(() => ({}));
      const path = file.result?.file_path;
      if (!path) throw new Error('telegram file lookup failed');
      const fileRes = await fetch(`https://api.telegram.org/file/bot${token}/${path}`,
        { signal: AbortSignal.timeout(30000) });
      if (!fileRes.ok) throw new Error(`telegram file download ${fileRes.status}`);
      const buf = await readBoundedBody(fileRes, 16 * 1024 * 1024);
      if (!sniffMime(buf)?.startsWith('image/')) throw new Error('telegram sticker was not an image');
      await sock.sendMessage(chat, { sticker: await toSticker(buf) }, { quoted: msg });
      break; }
    case 'clearSession': {
      const dir = process.env.PEACE_CREDS || '.creds';
      let removed = 0;
      for (const f of fs.readdirSync(dir)) {
        if (f === 'creds.json') continue;
        fs.rmSync(path.join(dir, f), { recursive: true, force: true });
        removed++;
      }
      await sock.sendMessage(chat,
        { text: `🧹 Session cleared: ${removed} file(s) removed, login kept.` },
        { quoted: msg });
      break; }
    case 'stickerAlt': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const vf = action.variant === 'full'
        ? 'scale=512:512:force_original_aspect_ratio=increase,crop=512:512'
        : "scale=512:512:force_original_aspect_ratio=increase,crop=512:512,format=rgba," +
          "geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(pow(X-256,2)+pow(Y-256,2),65025),255,0)'";
      const out = await ffmpegPipe(['-i', 'pipe:0', '-vf', vf,
        '-frames:v', '1', '-f', 'webp', 'pipe:1'], buf);
      await sock.sendMessage(chat, { sticker: out }, { quoted: msg });
      break; }
    case 'textSticker': {
      const png = await peace.maker(action.text, action.style || 'attp');
      await sock.sendMessage(chat, { sticker: await toSticker(png) }, { quoted: msg });
      break; }
    case 'channelId': {
      // Newsletter invite-code -> JID via the w:mex GraphQL-ish query
      // (same protocol shape every XMD channelid uses; own code).
      const res = await sock.query({ tag: 'iq',
        attrs: { id: 'peace' + Date.now(), type: 'get', to: 's.whatsapp.net', xmlns: 'w:mex' },
        content: [{ tag: 'query', attrs: { query_id: '6563316087068696' },
          content: Buffer.from(JSON.stringify({ variables: {
            fetch_creation_time: true, fetch_full_image: true, fetch_viewer_metadata: true,
            input: { key: action.code, type: 'INVITE' } } })) }] }).catch(() => null);
      const child = res?.content?.find(x => x.tag === 'result');
      const match = child?.content?.toString().match(/(\d{10,30}@newsletter)/);
      await sock.sendMessage(chat, { text: match
        ? `📡 Channel ID: ${match[1]}` : '⚠️ Could not resolve that channel invite.' },
        { quoted: msg });
      break; }
    case 'groupStatus': {
      // Silent group status: groupStatusMessageV2 wrapping text (coloured
      // background) or quoted image/video/audio, relayed to the group.
      const q = quotedOf(msg);
      const inner0 = q?.message?.viewOnceMessageV2?.message || q?.message;
      let inner;
      if (inner0?.imageMessage || inner0?.videoMessage || inner0?.audioMessage) {
        const kind = inner0.imageMessage ? 'image' : inner0.videoMessage ? 'video' : 'audio';
        const buf = await dlMedia(q, 64);
        const media = await prepareWAMessageMedia(
          { [kind]: buf, caption: action.text || inner0[kind + 'Message'].caption || '' },
          { upload: sock.waUploadToServer });
        inner = { [kind + 'Message']: media[kind + 'Message'] };
      } else if (action.text) {
        inner = { extendedTextMessage: { text: action.text,
          backgroundArgb: action.color, font: 1 } };
      } else {
        // Quoted non-media with no text: nothing postable. Throw so
        // confirm-after sends one honest line, not usage + claim.
        throw new Error('group status needs text or quoted media');
      }
      if (!/^\d{10,20}(-\d{6,})?@g\.us$/.test(action.chat || ''))
        throw new Error('group status target is not a group');
      const gen = generateWAMessageFromContent(action.chat,
        proto.Message.fromObject({ groupStatusMessageV2: { message: inner } }),
        { userJid: sock.user.id });
      await sock.relayMessage(action.chat, gen.message, { messageId: gen.key.id });
      break; }
    case 'ocr': {
      const key = process.env.OCR_API_KEY;
      if (!key) { await sock.sendMessage(chat,
        { text: '🔤 Text-from-image (OCR) is resting on this host right now. (owner: connect the service on the host)' },
        { quoted: msg }); break; }
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const form = new FormData();
      form.append('apikey', key);
      form.append('file', new Blob([buf], { type: 'image/jpeg' }), 'image.jpg');
      form.append('OCREngine', '2');
      const res = await fetch('https://api.ocr.space/parse/image',
        { method: 'POST', body: form, signal: AbortSignal.timeout(60000) });
      const j = await readBoundedJson(res).catch(() => ({}));
      const text = j.ParsedResults?.[0]?.ParsedText?.trim();
      await sock.sendMessage(chat, { text: text ? `🔤 ${text.slice(0, 3000)}`
        : '⚠️ No text found in that image.' }, { quoted: msg });
      break; }
    case 'imgResize': {
      const q = quotedOf(msg) || msg;
      const buf = await dlMedia(q, 16);
      const out = await ffmpegPipe(['-i', 'pipe:0', '-vf',
        `scale=${action.width}:${action.height}`, '-frames:v', '1',
        '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1'], buf);
      await sock.sendMessage(chat, { image: out,
        caption: `🖼️ ${action.width}x${action.height}` }, { quoted: msg });
      break; }
    case 'tweetCard': {
      const from = msg.key.participant || chat;
      const avatar = await sock.profilePictureUrl(from, 'image').catch(() => null)
        || 'https://i.ibb.co/4T7Y5qD/ab-tech-logo.jpg';
      const url = 'https://some-random-api.com/canvas/misc/tweet?' +
        new URLSearchParams({ displayname: action.name || 'peacethefirst',
          username: jidOf(from).split('@')[0], avatar, comment: action.text,
          replies: '0', retweets: '0', theme: 'dark' });
      const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) { await sock.sendMessage(chat,
        { text: '⚠️ Tweet card service refused — try again.' }, { quoted: msg }); break; }
      const tweetBuf = await readBoundedBody(res, 16 * 1024 * 1024).catch(() => null);
      if (!tweetBuf) { await sock.sendMessage(chat,
        { text: '⚠️ Tweet card service returned an oversized file — try again.' }, { quoted: msg }); break; }
      if (!sniffMime(tweetBuf)?.startsWith('image/')) { await sock.sendMessage(chat,
        { text: '⚠️ Tweet card service returned non-image data — try again.' }, { quoted: msg }); break; }
      await sock.sendMessage(chat, { image: tweetBuf,
        caption: '🐦 Tweet card' }, { quoted: msg });
      break; }
    case 'sendMediaUrl': {
      const r = { text: action.caption || '', buttons: [],
        media: { type: 'image', url: action.url, caption: action.caption || '' } };
      await ensureMedia(r);
      if (r.media) await sock.sendMessage(chat,
        { image: r.media.buffer, caption: action.caption || '' }, { quoted: msg });
      else await sock.sendMessage(chat, { text: r.text }, { quoted: msg });
      break; }
    case 'chanPost': {
      try { const r = await postToChannel(action);
        const c = ensureChan(peace.db);
        c.posted++; c.artIdx = (c.artIdx + 1) % CHAN_ART.length; peace.save();
        await sock.sendMessage(chat, { text: `📡 Posted to ${action.jid}` +
          (r.artMissing ? ' (galaxy art missing on this host — text only)' : '') },
          { quoted: msg });
      } catch (e) {
        // Release the rate-floor reservation: a refused post must
        // not block its own retry or count as posted.
        const c = ensureChan(peace.db);
        if (action.reservedAt && c.lastPostAt === action.reservedAt) {
          c.lastPostAt = 0; peace.save();
        }
        await sock.sendMessage(chat, { text:
          '📡 Channel post refused — only channels this account admins accept posts. Check admin rights, then retry.' },
          { quoted: msg });
      }
      break; }
    case 'chanStats': {
      const meta = await sock.newsletterMetadata?.('jid', action.jid).catch(() => null);
      const c = ensureChan(peace.db);
      // Only a real fetch earns a snapshot (nulls used to pile up);
      // junk field shapes never render as [object Object] or a
      // forged invite URL.
      const subs = Number.isFinite(meta?.subscribers) ? meta.subscribers : null;
      const name = typeof meta?.name === 'string' && meta.name.trim()
        ? [...meta.name].slice(0, 120).join('') : null;
      const invite = /^[A-Za-z0-9]{10,64}$/.test(String(meta?.invite || ''))
        ? meta.invite : null;
      if (meta) {
        c.stats = [...c.stats, { at: Date.now(), jid: action.jid,
          subscribers: subs, name }].slice(-50); peace.save();
      }
      await sock.sendMessage(chat, { text: meta
        ? `📊 *${name || action.jid}*\nSubscribers: ${subs ?? '?'} · verification: ${typeof meta.verification === 'string' ? meta.verification : 'none'}\nInvite: ${invite ? 'https://whatsapp.com/channel/' + invite : '—'}\nSnapshots kept: ${c.stats.length}`
        : '📊 Could not fetch channel metadata (not followed/admin, or Baileys build lacks newsletterMetadata). No snapshot recorded.' },
        { quoted: msg });
      break; }
    case 'chanFollow': {
      const fn = { follow: 'newsletterFollow', unfollow: 'newsletterUnfollow',
        mute: 'newsletterMute', unmute: 'newsletterUnmute' }[action.op];
      try { await sock[fn](action.jid);
        await sock.sendMessage(chat, { text: `📡 ${action.op} done: ${action.jid}` }, { quoted: msg });
      } catch (e) {
        console.error('chanFollow', e.message);
        await sock.sendMessage(chat, { text: `📡 ${action.op} refused — WhatsApp would not accept it for that channel. Check the link/admin rights, then retry.` }, { quoted: msg });
      }
      break; }
    case 'chanPoll': {
      // Newsletter poll vote/tally/mine — raw stanza protocol
      // (src/chanpoll.js), verified by tally + my_addons re-read.
      try {
        if (action.op === 'vote') {
          const r = await castVote(sock, action);
          await sock.sendMessage(chat, { text:
            `🗳️ Voted *${r.option}* on channel post ${r.serverId}` +
            (r.verified ? ' ✅ verified in tally/my vote' :
              ' ⚠️ stanza sent, tally has not confirmed yet — .chanauto poll tally to recheck') +
            `\n${formatTally(r.after)}` }, { quoted: msg });
        } else if (action.op === 'tally') {
          const t = await fetchTally(sock, action.jid, action.serverId, action.options);
          await sock.sendMessage(chat, { text: formatTally(t) }, { quoted: msg });
        } else {
          const mine = await myVote(sock, action.jid, action.serverId, action.options);
          await sock.sendMessage(chat, { text: mine.unavailable
            ? `🗳️ Could not read my vote on post ${action.serverId} — ` +
              'the query failed, so no result is claimed. Recheck in a moment.'
            : mine.hashes.length
            ? `🗳️ My vote on post ${action.serverId}: ${mine.options.join(', ') ||
                mine.hashes.map(h => h.slice(0, 8) + '…').join(', ')}`
            : `🗳️ No vote from this account on post ${action.serverId} yet.` },
            { quoted: msg });
        }
      } catch (e) {
        await sock.sendMessage(chat, { text:
          friendlyActionError('chanPoll', e) }, { quoted: msg });
      }
      break; }
    case 'encComment': {
      // Encrypted comment replies (src/enccomment.js): parent mode
      // creates the secret-bearing parent; quoted mode threads onto
      // the replied-to message when it exposes its messageSecret.
      try {
        const target = action.mode === 'quoted'
          ? extractQuotedTarget(msg, chat) : null;
        if (action.mode === 'quoted' && !target) {
          await sock.sendMessage(chat, { text:
            '💬 That quoted message does not expose its secret to this ' +
            'account, so a threaded comment cannot be encrypted for its ' +
            'readers. Start a thread instead: ' +
            '`.enccomment <parent text> | <comment>`' }, { quoted: msg });
          break;
        }
        const r = await sendEncComments({ chat, botJid: sock.user?.id,
          parent: action.parent, comments: action.comments, target,
          proto, generate: generateWAMessageFromContent,
          relay: (c, m, o) => sock.relayMessage(c, m, o) });
        await sock.sendMessage(chat, { text:
          `💬 ${r.sent} encrypted comment${r.sent > 1 ? 's' : ''} threaded ` +
          (r.mode === 'quoted' ? 'onto the quoted message.' : 'under the new parent.') },
          { quoted: msg });
      } catch (e) {
        await sock.sendMessage(chat, { text:
          friendlyActionError('encComment', e) }, { quoted: msg });
      }
      break; }
    case 'nativeForm': {
      try {
        let headerImage = null;
        try { headerImage = houseCardArt('assets/menu/galaxy-ridge.jpg'); } catch {}
        await sendNativeForm({ chat, spec: action.spec, creator: msg.key.participant || chat,
          headerImage, prepare: prepareWAMessageMedia, upload: sock.waUploadToServer,
          generate: generateWAMessageFromContent,
          relay: (c, m, o) => sock.relayMessage(c, m, o), userJid: sock.user?.id });
      } catch (e) {
        await sock.sendMessage(chat, { text:
          '📋 Form card could not relay (' + String(e?.message || e).slice(0, 80) +
          ') — answer in text instead: ' + action.spec.fields.map(f => f.label).join(' · ') },
          { quoted: msg });
      }
      break; }
    case 'webviewCta': {
      try {
        const gen = generateWAMessageFromContent(chat,
          webviewContent(action), { userJid: sock.user?.id });
        await sock.relayMessage(chat, gen.message, { messageId: gen.key.id,
          additionalNodes: bizNodesFor(chat) });
      } catch (e) {
        await sock.sendMessage(chat, { text: '🌐 ' + action.url }, { quoted: msg });
      }
      break; }
    case 'iconButtons': {
      try {
        const gen = generateWAMessageFromContent(chat, { interactiveMessage: {
          header: { title: '🥷🏼 Peace-xmd', subtitle: 'Native button icons', hasMediaAttachment: false },
          body: { text: '🎛️ Icon left of each button text — tap one.' },
          footer: { text: 'Peace-xmd · peacethefirst' },
          nativeFlowMessage: { messageVersion: 1, buttons: iconButtons([
            { label: 'Rate Peace', id: '.nativeform feedback', icon: 'REVIEW' },
            { label: 'Galaxy menu', id: '.menu', icon: 'DEFAULT' },
            { label: 'House', id: '.house', icon: 'PROMOTION' } ]) } } },
          { userJid: sock.user?.id });
        await sock.relayMessage(chat, gen.message, { messageId: gen.key.id,
          additionalNodes: bizNodesFor(chat) });
      } catch (e) {
        await sock.sendMessage(chat, { text: '🎛️ Icon buttons could not relay — .menu still works.' }, { quoted: msg });
      }
      break; }
    case 'auraBanner': {
      // Wide aura banner (src/aurabanner.js): reply to a video to
      // banner that clip, reply to an image for its strip still over
      // the house loop, bare = bundled Galaxy loop + ridge art only.
      try {
        const q = quotedOf(msg);
        const inner = q?.message?.viewOnceMessageV2?.message || q?.message?.viewOnceMessage?.message || q?.message;
        let videoBuf = null, stillBuf = null;
        if (inner?.videoMessage) videoBuf = await dlMedia(q, 64);
        else if (msg.message?.videoMessage) videoBuf = await dlMedia(msg, 64);
        if (inner?.imageMessage) stillBuf = await dlMedia(q, 16);
        if (!videoBuf) videoBuf = fs.readFileSync(new URL('../assets/menu/menu-loop.mp4', import.meta.url));
        if (!stillBuf) stillBuf = fs.readFileSync(new URL('../assets/menu/galaxy-ridge.jpg', import.meta.url));
        const r = await sendAuraBanners({ chat, botJid: sock.user?.id,
          videoBuf, stillBuf, styles: action.styles || [action.style],
          prepare: prepareWAMessageMedia, upload: sock.waUploadToServer,
          generate: generateWAMessageFromContent,
          relay: (c, m, o) => sock.relayMessage(c, m, o),
          sendFallback: async why => {
            await sock.sendMessage(chat, { video: videoBuf,
              caption: `🌌 Banner shape could not relay (${why}) — normal video instead. ` +
                'Reply to a video with `.aurabanner` to retry.' }, { quoted: msg });
          } });
        if (r.mode === 'banner')
          console.log(`auraBanner ${r.styles.join(',')} sent=${r.sent}`);
        else if (r.mode === 'partial')
          await sendActionText(chat, `🌌 ${r.sent} of ${r.styles.length} banner styles sent — the rest hit a relay snag (${r.why}). \`.aurabanner all\` to retry the gallery.`);
      } catch (e) {
        await sock.sendMessage(chat, { text:
          friendlyActionError('auraBanner', e) }, { quoted: msg });
      }
      break; }
    case 'voiceWave': {
      // Designed waveform voice note (src/voicewave.js): reply to
      // audio to re-wave that sound, bare = house Galaxy chime.
      try {
        const q = quotedOf(msg);
        const inner = q?.message?.viewOnceMessageV2?.message || q?.message?.viewOnceMessage?.message || q?.message;
        let ogg = null;
        const waveSrc = (inner?.audioMessage || inner?.videoMessage) ? q
          : (msg.message?.audioMessage || msg.message?.videoMessage) ? msg : null;
        if (waveSrc) { const raw = await dlMedia(waveSrc, 16);
          conversionGate('waveform', raw.length);
          ogg = await toOggOpus(raw); }
        if (!ogg) ogg = await houseChimeOgg();
        const r = await sendVoiceWaves({ chat, botJid: sock.user?.id,
          ogg, designs: action.designs, eternal: action.eternal,
          prepare: prepareWAMessageMedia, upload: sock.waUploadToServer,
          generate: generateWAMessageFromContent,
          relay: (c, m, o) => sock.relayMessage(c, m, o),
          sendFallback: async why => {
            await sock.sendMessage(chat, { audio: ogg, ptt: true,
              mimetype: 'audio/ogg; codecs=opus' }, { quoted: msg });
            await sock.sendMessage(chat, { text:
              `🎙️ Waveform shape could not relay (${why}) — normal voice note instead. ` +
              'Reply to a voice note with `.voicewave` to retry.' }, { quoted: msg });
          } });
        if (r.mode === 'wave')
          console.log(`voiceWave ${r.designs.join(',')} eternal=${r.eternal} sent=${r.sent}`);
        else if (r.mode === 'partial')
          await sendActionText(chat, `🎙️ ${r.sent} of ${r.designs.length} waveform designs sent — the rest hit a relay snag (${r.why}). \`.voicewave\` to retry the gallery.`);
      } catch (e) {
        await sock.sendMessage(chat, { text:
          friendlyActionError('voiceWave', e) }, { quoted: msg });
      }
      break; }
    case 'orikiAudio': {
      // Batch 5 item 42: oriki praise as a real voice note — Yoruba
      // TTS (bounded fetch) -> toOggOpus 16kHz -> designed waveform.
      // Queue bounds live in orisha.js; failure is honest text,
      // never a silent or fake voice note.
      try {
        const tts = 'https://translate.google.com/translate_tts?ie=UTF-8' +
          '&client=tw-ob&tl=yo&q=' +
          encodeURIComponent(String(action.text || '').slice(0, 200));
        const res = await fetch(tts, { signal: AbortSignal.timeout(20000) });
        if (!res.ok) throw new Error(`voice source ${res.status}`);
        const raw = await readBoundedBody(res, 4 * 1024 * 1024);
        if (!raw?.length) throw new Error('voice source empty');
        conversionGate('waveform', raw.length);
        const ogg = await toOggOpus(raw);
        const r = await sendVoiceWaves({ chat, botJid: sock.user?.id,
          ogg, designs: [action.design || 'galaxy'], eternal: false,
          prepare: prepareWAMessageMedia, upload: sock.waUploadToServer,
          generate: generateWAMessageFromContent,
          relay: (c, m, o) => sock.relayMessage(c, m, o),
          sendFallback: async () => {
            await sock.sendMessage(chat, { audio: ogg, ptt: true,
              mimetype: 'audio/ogg; codecs=opus' }, { quoted: msg });
          } });
        console.log(`orikiAudio ${action.orisha} ${r.mode} sent=${r.sent}`);
      } catch (e) {
        await sendActionText(chat,
          `🎙️ Oriki voice could not render (${String(e?.message || e).slice(0, 120)}) — the praise text above stands; retry \`.oriki audio ${action.orisha || 'shango'}\`.`);
      }
      break; }
    case 'docThumb': {
      // Document thumbnail designs (src/docthumb.js): reply to an
      // image to document that image, bare = bundled Galaxy art.
      try {
        const q = quotedOf(msg);
        const inner = q?.message?.viewOnceMessageV2?.message || q?.message?.viewOnceMessage?.message || q?.message;
        let imageBuf = null;
        if (inner?.imageMessage || inner?.stickerMessage) imageBuf = await dlMedia(q, 16);
        else if (msg.message?.imageMessage) imageBuf = await dlMedia(msg, 16);
        if (!imageBuf) imageBuf = fs.readFileSync(new URL('../assets/menu/galaxy-ridge.jpg', import.meta.url));
        conversionGate('document', imageBuf.length);
        const r = await sendDocThumbs({ chat, botJid: sock.user?.id,
          imageBuf, variants: action.variants, geometry: action.geometry,
          title: action.title,
          prepare: prepareWAMessageMedia, upload: sock.waUploadToServer,
          generate: generateWAMessageFromContent,
          relay: (c, m, o) => sock.relayMessage(c, m, o),
          sendFallback: async why => {
            const mime = sniffMime(imageBuf) || 'application/octet-stream';
            const ext = { 'image/jpeg': 'jpg', 'image/png': 'png',
              'image/webp': 'webp', 'image/gif': 'gif' }[mime] || 'bin';
            await sock.sendMessage(chat, { document: imageBuf,
              mimetype: mime, fileName: `PEACE.${ext}`,
              caption: `📄 Document design could not relay (${why}) — normal document instead. ` +
                'Reply to an image with `.docthumb` to retry.' }, { quoted: msg });
          } });
        if (r.mode === 'doc')
          console.log(`docThumb ${r.variants.join(',')} ${r.geometry} thumb=${r.thumb} sent=${r.sent}`);
        else if (r.mode === 'partial')
          await sendActionText(chat, `📄 ${r.sent} of ${r.variants.length} document designs sent — the rest hit a relay snag (${r.why}). \`.docthumb all\` to retry the gallery.`);
      } catch (e) {
        await sock.sendMessage(chat, { text:
          friendlyActionError('docThumb', e) }, { quoted: msg });
      }
      break; }
    case 'outfitCancel': outfitSessions.take(chat+':'+(msg.key.participant||chat)); break;
    case 'outfit': {
      const who=msg.key.participant||chat, key=chat+':'+who;
      const q=quotedOf(msg); const inner=q?.message?.viewOnceMessageV2?.message||q?.message?.viewOnceMessage?.message||q?.message;
      let buf=null;
      try{ if(inner?.imageMessage) buf=await dlMedia(q,8);
        else if(msg.message?.imageMessage) buf=await dlMedia(msg,8); }catch(e){
        await sendActionText(chat,'👕 Could not read that photo ('+String(e.message||e).slice(0,100)+') — send it again, then reply .outfit <clothes>.'); break; }
      if(buf&&!action.prompt){ outfitSessions.set(key,buf);
        await sendActionText(chat,'📸 Photo saved for 5 minutes. Now send the clothes prompt — e.g. red hoodie and black jeans | 9:16 — or tap a style.',
          {buttons:[{label:'👕 Red hoodie',id:'.outfit red hoodie and black jeans'},{label:'🤵 Suit',id:'.outfit elegant black suit'},{label:'🥷 Menu',id:'.menu'}]}); break; }
      if(!buf) buf=outfitSessions.take(key);
      if(!buf){ await sendActionText(chat,'👕 *AI Clothes Changer*\nReply to a photo with .outfit red hoodie and black jeans | 9:16\nOr send a photo captioned .outfit, then send the prompt. Aspects: 1:1 16:9 9:16 4:3 3:4 auto',
        {buttons:[{label:'🎨 Imagine instead',id:'.imagine galaxy outfit'},{label:'🥷 Menu',id:'.menu'}]}); break; }
      if(!action.prompt){ await sendActionText(chat,'👕 Send the clothes prompt now — e.g. red hoodie | 9:16'); outfitSessions.set(key,buf); break; }
      const t0=Date.now(); let statusKey=null,lastEdit=0;
      const stage=async label=>{ const now=Date.now(); if(statusKey&&now-lastEdit<4000)return; lastEdit=now;
        const text='👕 '+label+'… ('+Math.round((now-t0)/1000)+'s)';
        try{ if(!statusKey){const m=await sock.sendMessage(chat,{text},{quoted:msg}); statusKey=m?.key;}
          else await sock.sendMessage(chat,{text,edit:statusKey}); }catch{} };
      try{ await stage('Uploading photo');
        const out=await outfitQueue.run(key,async()=>{
          const r=await changeOutfit({buffer:buf,prompt:action.prompt,aspect:action.aspect,
            onStage:s=>stage(s==='upload'?'Uploading photo':s==='create'?'Creating outfit':'Generating outfit')});
          await stage('Downloading result'); return downloadOutfitResult(r.resultUrl);});
        const caption=outfitCaption(action.prompt,action.aspect,(Date.now()-t0)/1000);
        outfitSessions.set(key,buf); // another outfit reuses source photo
        await sendReply({text:caption,exactButtons:true,
          buttons:[{label:'👕 Another outfit',id:'.outfit'},{label:'🔁 Same again',id:('.outfit '+action.prompt+' | '+action.aspect).slice(0,200)},{label:'🥷 Menu',id:'.menu'}],
          media:{type:'image',buffer:out.buffer,mimetype:out.mimetype,caption}},msg,chat);
        if(statusKey)await sock.sendMessage(chat,
          {text:'👕 Outfit done ✅ — result above.',edit:statusKey}).catch(()=>{});
      }catch(e){ outfitSessions.set(key,buf);
        await sendActionText(chat,'⚠️ Outfit failed: '+String(e.message||e).slice(0,180)+'\nYour photo is kept 5 minutes — tap Retry.',
          {buttons:[{label:'🔁 Retry',id:('.outfit '+action.prompt+' | '+action.aspect).slice(0,200)},{label:'🥷 Menu',id:'.menu'}]});
        if(statusKey)await sock.sendMessage(chat,{text:'👕 Outfit hit a snag — retry door above.',edit:statusKey}).catch(()=>{}); }
      break; }
    case 'restart': setTimeout(() => process.exit(0), 500); break;
  }
}

async function sendReply(reply, msg, chat) {
  if (sendContext.getStore()?.inside) return sendReplyNow(reply, msg, chat);
  if (isSelfChat(chat)) {
    selfGuard.noteSentText(reply.text);
    if (reply.media?.caption) selfGuard.noteSentText(reply.media.caption);
  }
  // Priority lanes (item 5): owner chat > admin actions > game
  // (interactive replies) > media > background. Explicit
  // reply.lane (pulse/schedules/reminders) wins.
  const lane = reply.lane || (chat && chat === peace.owner ? 'owner'
    : [reply.action, ...(reply.actions || [])].some(a => a &&
        ['participants', 'groupSetting', 'groupSubject',
          'groupDescription', 'groupRevoke', 'block'].includes(a.type))
      ? 'admin'
    : reply.media ? 'media' : 'game');
  return sendQueue.enqueue(() => sendContext.run({ inside: true }, async () => {
    const gate = await antiBanGateP;
    const decision = await gate.beforeSend(chat, reply.text || '');
    if (decision.delayMs) await new Promise(r => setTimeout(r, decision.delayMs));
    if (!decision.allowed) console.log(`antiban gate would-drop chat=${chat} reason=${decision.reason || ''} — sending anyway (never silence)`);
    try {
      const out = await sendReplyNow(reply, msg, chat);
      gate.afterSend(chat, reply.text || '');
      return out;
    } finally { cleanupMediaFile(reply); }
  }), chat, { timeoutMs: sendTimeoutForReply(reply), lane })
    .catch(async e => {
      if (e?.code !== 'queue_full') throw e;
      // Backpressure honesty, coalesced: one busy line per chat per
      // minute direct (bounded map), rest counted in metrics — never
      // a snag-line flood answering a reply flood, and the dropped
      // reply's media file is cleaned, not leaked.
      cleanupMediaFile(reply);
      console.log(`send queue full chat=${chat} scope=${e.scope} shed=${sendQueue.shed}`);
      const now = Date.now();
      if (now - (queueBusyNotice.get(chat) || 0) < 60000) return null;
      queueBusyNotice.delete(chat); queueBusyNotice.set(chat, now);
      while (queueBusyNotice.size > 1000)
        queueBusyNotice.delete(queueBusyNotice.keys().next().value);
      if (sock && connected)
        await sendBounded(chat, { text: '🐢 *Busy* — too many replies are already queued, so that one was dropped instead of piling up. Give it a moment and try again.' },
          msg ? { quoted: msg } : undefined, 'queue busy', 10000).catch(() => {});
      return null;
    });
}
// Every send await bounded (live 2026-12-31: unbounded card relay /
// direct sends hung = .wallet/.menu/.play silence, queue poisoned,
// no fallback, no error). Timeout throws; callers fall back or
// send an honest error — never silence.
// Adapter failure replies carry labelled doors like every other
// surface (they bypass decorateReply): retry the exact command,
// menu, house — never a generic snag with raw/no buttons.
// Real error system (item 9): named failure + cause + single-use
// retry code bound to sender/chat + support code, scrubbed.
const snagReply = (raw, from = '', chat = '', err = null) =>
  errorReply({ cmdText: raw, error: err || new Error('internal'),
    from, chat, registry: peace.retryRegistry });
const timeoutReply = (raw, from = '', chat = '') =>
  errorReply({ cmdText: raw, error: new Error('command timed out'),
    from, chat, registry: peace.retryRegistry });
// One outbound pipeline (audit): EVERY send rides the bounded queue
// with lane/backpressure — direct helpers, schedulers, connection/
// owner notices, group guards/welcomes, antidelete and autoreact
// included (sendbounded lane closed the outside-queue direct sites).
// Inside a queued reply (sendContext) it sends directly to avoid
// queue deadlock, still timeout-bounded.
// Anti-ban gate law stays owner-set: delay, never drop/silence.
const sendBounded = (chat, payload, opts, label, ms = 30000,
    lane = 'background') => {
  const direct = () => withTimeout(sock.sendMessage(chat, payload, opts), ms, { label });
  if (sendContext.getStore()?.inside || !chat) return direct();
  return sendQueue.enqueue(() => sendContext.run({ inside: true }, async () => {
    const gate = await antiBanGateP;
    const decision = await gate.beforeSend(chat, payload?.text || payload?.caption || '');
    if (decision.delayMs) await new Promise(r => setTimeout(r, decision.delayMs));
    const out = await direct();
    gate.afterSend(chat, payload?.text || payload?.caption || '');
    return out;
  }), chat, { timeoutMs: ms + 15000, lane });
};

// Actions whose reply text CLAIMS a completed change ("✅ @x
// promoted.", "🔇 Group muted"). Those run BEFORE the text is
// sent: success is only announced once WhatsApp confirms, and a
// failure sends one honest line instead of a false success plus
// an error plus a snag (live .promote admin, 2027-01-01).
const CONFIRM_AFTER = new Set(['participants', 'groupSetting',
  'groupSubject', 'groupDescription', 'groupRevoke', 'block',
  // bizcard text claims the card was sent: deliver
  // first, announce after, one honest line on failure.
  'bizcard',
  // ghostpoll text claims the poll is open and closes later:
  // send the poll first, announce after, cancel on failure.
  'ghostpoll',
  // status/statusreact/groupStatus text claims posted; presence
  // claims sent (and last-set persisted): deliver first, announce
  // after, one honest line on failure — no false posted/sent.
  'status', 'statusreact', 'groupStatus', 'presence',
  // pin/clearChat/requests-approve text claims done; deliver
  // first, announce after — no false pinned/cleared/approving.
  'pin', 'clearChat', 'groupRequestsApprove', 'groupRequestsReject']);
const SILENT_ACTION_FAIL = new Set(['deleteCurrent', 'restart',
  'autobio']);
// Run reply actions bounded; failure = ONE friendly line (raw
// e.message — query ids, codes — stays in the log). Returns
// false when any action failed.
async function runReplyActions(reply, msg, chat, only = null) {
  let ok = true;
  const actions = [reply.action, ...(reply.actions || [])].filter(Boolean)
    .filter(a => !only || only.has(a.type));
  for (const a of actions) {
    try {
      await withTimeout(runAction(a, msg, chat, reply.text), 90000,
        { label: 'action:' + a.type });
    } catch (e) {
      ok = false;
      console.error('action', a.type, e.message);
      if (!SILENT_ACTION_FAIL.has(a.type))
        await sendBounded(chat,
          { text: friendlyActionError(a.type, e) },
          msg ? { quoted: msg } : undefined, 'action error', 10000)
          .catch(() => {});
    }
  }
  return ok;
}

async function sendReplyNow(reply, msg, chat) {
  // Coherence lint on every rendered reply: hard leaks scrubbed,
  // other issues logged, never silence/block.
  if (reply.text) { const scrubbed = scrubIncoherent(reply.text);
    if (scrubbed.issues.length) console.log('coherence', scrubbed.issues.join(','));
    reply = { ...reply, text: scrubbed.text }; }
  if (reply.media?.caption) reply.media = { ...reply.media,
    caption: scrubIncoherent(reply.media.caption).text };
  const allActions = [reply.action, ...(reply.actions || [])].filter(Boolean);
  if (reply.text && !reply.media && !reply.nativeCard && !reply.poll &&
      allActions.length && allActions.every(a => CONFIRM_AFTER.has(a.type))) {
    const ok = await runReplyActions(reply, msg, chat, CONFIRM_AFTER);
    if (!ok) return; // friendly failure already sent; no false success
    reply = { ...reply, action: null, actions: [] };
  }
  // Media guard first: url media downloaded+validated, buffer mimetype
  // sniffed, provider failure -> honest reply. Without this, buttons
  // claimed url-media replies and dropped the media (.imagine live).
  if (reply.media) await withTimeout(ensureMedia(reply), 50000,
    { label: 'mediaguard' }).catch(e => {
    console.error('mediaguard', e.message);
    // Receipt survives: caption/text is the message, note appends.
    cardTextFallback(reply, "⚠️ That media didn't arrive — provider check failed. Text receipt above is complete.");
  });
  const btns = replyButtons(reply);
  const footer = btns.length ? `\n\n⌨️ ${btns.map(b => b.id).join('  ·  ')}` : '';
  // Native tappable quick-reply buttons first — media rides as the
  // interactive header, so menu art + buttons land in ONE message
  // (live .help bug: media replies skipped buttons entirely).
  // Fallbacks: text footer below + registered reaction/poll choices.
  // SVG cards must become PNG before ANY send path — the interactive
  // header carried raw SVG WhatsApp cannot render (card "not working"
  // family). Conversion failure drops media; dense caption + buttons
  // still send, never broken/empty.
  if (reply.media?.mimetype === 'image/svg+xml' && reply.media.buffer) {
    if (memNow().degraded) { // low-mem: skip card render, labelled text
      const fb = cardFallback({ title: 'Card', degraded: true,
        lines: (reply.text || '').split('\n').slice(0, 5) });
      reply.media = null;
      reply = { ...reply, text: (reply.text ? reply.text + '\n\n' : '') + fb.text };
    } else try { reply.media.buffer = await toPng(reply.media.buffer);
      reply.media.mimetype = 'image/png'; }
    catch { cardTextFallback(reply, '⚠️ Card image failed to render — text receipt above is complete.'); }
  }
  // Native card flow (wallet/HQ/Forbes): interactive media-header card
  // message carrying all its buttons (duplicate Quick Actions removed).
  // shape). Any failure falls through to direct image + caption.
  // Channel/newsletter: plain post only (no interactive/quoted/poll
  // — those silently fail in channels, owner live 2026-12-31).
  if (renderShape({ surface: 'card', chat }).shape === 'channel-text') {
    // Poll/product-list actions cannot post in a channel: strip
    // them and say so in the post instead of relaying into void
    // (empty-text .products sent nothing visible, then relayed).
    const unsafe = [reply.action, ...(reply.actions || [])]
      .filter(a => a && ['poll', 'ghostpoll', 'products'].includes(a.type));
    if (unsafe.length) {
      const kinds = [...new Set(unsafe.map(a => a.type === 'products'
        ? 'product list' : 'poll'))].join(' and ');
      reply = { ...reply,
        text: (reply.text ? reply.text + '\n\n' : '')
          + (unsafe.some(a => a.type === 'products')
            ? productsCard(PEACE_PRODUCTS, 'Peace showcase') + '\n'
            : '')
          + `(${kinds} can't post in a channel — use .products/.poll in a group or DM.)`,
        action: unsafe.includes(reply.action) ? null : reply.action,
        actions: (reply.actions || []).filter(a => !unsafe.includes(a)) };
    }
    // reply.poll / choices cannot post in a channel either: name
    // the omission instead of dropping them silently.
    if (reply.poll?.options?.length || reply.choices?.length)
      reply = { ...reply, text: (reply.text ? reply.text + '\n\n' : '')
        + '(poll choices can\'t post in a channel — use .poll in a group or DM.)',
        poll: null, choices: [] };
    await sendBounded(chat, channelPayload(reply), undefined, 'channel send')
      .catch(e => console.error('channel send', e.message));
    await runReplyActions(reply, msg, chat);
    return;
  }
  // Card order (live timeline): sendMessage({interactive}) rendered
  // (menu/imagine/Quick Actions); viewOnce relay couldn't-load then
  // invisible. Proven primary, relay fallback, direct final below.
  const cardDeps = { prepare: prepareWAMessageMedia,
    generate: generateWAMessageFromContent,
    relay: (c, m, o) => sock.relayMessage(c, m, o),
    userJid: sock.user?.id };
  const sendCard = async r => {
    const payload = interactivePayload(r, r.mentions || []);
    const { mode, sent } = await sendCardWithFallback({
      sendInteractive: async () => {
        if (!payload) throw new Error('no interactive payload');
        return sendBounded(chat, payload,
          { quoted: msg, additionalNodes: bizNodesFor(chat) },
          'card send', 20000);
      },
      relayCard: () => sendNativeCard(sock, chat, r, cardDeps),
    });
    console.log(`card send ok mode=${mode} chat=${chat}`);
    return sent;
  };
  if (reply.nativeCard && process.env.PEACE_NATIVE_BUTTONS !== 'off') {
    const pair = nativeCardPayloads(reply, reply.mentions || []);
    if (pair) {
      try {
        // Card carries ALL buttons itself (live duplicate Quick
        // Actions removed); choices register on the card message.
        const sent = await sendCard(reply);
        registerChoices(peace.db, sent?.key?.id, { chat, options: reply.choices,
          owner: reply.choiceOwner || null });
        await runReplyActions(reply, msg, chat);
        return;
      } catch (e) { console.error('native card fallback:', e.message); }
    }
  }
  const payload = process.env.PEACE_NATIVE_BUTTONS === 'off'
    ? null : interactivePayload(reply, reply.mentions || []);
  if (payload) {
    try {
      const sent = await sendCard(reply);
      registerChoices(peace.db, sent?.key?.id, { chat, options: reply.choices,
        owner: reply.choiceOwner || null });
      await runReplyActions(reply, msg, chat);
      return;
    } catch (e) { console.error('native buttons fallback:', e.message); }
  }
  if (reply.media) {
    const m = reply.media;
    if (m.mimetype === 'image/svg+xml' && m.buffer) {
      try { m.buffer = await toPng(m.buffer); m.mimetype = 'image/png'; }
      catch { cardTextFallback(reply, '⚠️ Card image failed to render — text receipt above is complete.'); }
    }
    const payload = !reply.media ? null : mediaPayload(reply, footer);
    // Direct send bounded + honest error: a hung media upload was
    // .play silence (ack, then nothing for 4min, live 2026-12-31).
    try {
      if (payload) { const sent = await sendBounded(chat, payload, { quoted: msg }, 'media send');
        registerChoices(peace.db, sent?.key?.id, { chat, options: reply.choices,
          owner: reply.choiceOwner || null });
        // Audio carries no caption/buttons on WhatsApp — a reply
        // flagged receipt (.play) gets its card as the next message:
        // title/duration/source/size + Lyrics/Again/Menu doors.
        if (m.receipt && reply.text) {
          const card = { ...reply, media: null };
          const cardPayload = process.env.PEACE_NATIVE_BUTTONS === 'off'
            ? null : interactivePayload(card, reply.mentions || []);
          await sendBounded(chat, cardPayload ||
            { text: reply.text + footer, mentions: reply.mentions || [] },
            { quoted: msg }, 'receipt send').catch(e =>
            console.error('receipt send', e.message));
        } }
      else if (reply.text) { const sent = await sendBounded(chat,
        { text: reply.text + footer, mentions: reply.mentions || [] }, { quoted: msg }, 'text send');
        registerChoices(peace.db, sent?.key?.id, { chat, options: reply.choices,
          owner: reply.choiceOwner || null }); }
    } catch (e) { console.error('direct send', e.message);
      await sendBounded(chat, { text: '⚠️ That reply did not send — try again in a moment.' },
        { quoted: msg }, 'error send', 10000).catch(() => {}); }
  } else if (reply.text) {
    try {
      const sent = await sendBounded(chat, { text: reply.text + footer, mentions: reply.mentions || [] },
        { quoted: msg }, 'text send');
      registerChoices(peace.db, sent?.key?.id, { chat, options: reply.choices,
        owner: reply.choiceOwner || null });
    } catch (e) { console.error('text send', e.message); }
  }
  // Native poll choices: vote routes back into handle (first vote only).
  if (reply.poll?.options?.length) {
    const labels = reply.poll.options.map(o => o?.label);
    const v = validatePoll({ question: reply.poll.question,
      options: labels, selectable: 1 });
    const sent = v.error ? null : await sendBounded(chat, { poll: {
      name: v.question, values: v.options,
      selectableCount: 1 } }, { quoted: msg }, 'poll send').catch(() => null);
    if (sent?.key?.id) { rememberWaMsg(sent);
      registerChoices(peace.db, sent.key.id, { chat, poll: true,
        options: reply.poll.options.map((o, i) => ({ ...o, label: v.options[i] })) }); }
    else await sendBounded(chat, { text:
      '🗳️ The poll itself could not be sent here — the message above still stands.' },
      { quoted: msg }, 'poll fail note', 10000).catch(() => {});
  }
  await runReplyActions(reply, msg, chat);
}

let prewarmScheduled = false;
let recoverySent = false;
async function start() {
  const { state, saveCreds } = await useMultiFileAuthState(process.env.PEACE_CREDS || '.creds');
  if (sanitizeUnpairedCreds(state.creds, resolvePairConfig(process.env).number)) {
    console.log('Cleared stale half-registration creds (me without pairing) — fresh pairing session.');
    await saveCreds().catch(() => {});
  }
  pairCtl.newGeneration();
  const { version } = await fetchLatestBaileysVersion().catch(() => ({ version: undefined }));
  sock = makeWASocket({ auth: state, version, printQRInTerminal: false, qrTimeout: 180000,
    browser: ['Peace-xmd', 'Chrome', '2.0'],
    // Recoverable decrypt/sender-key noise = rate-limited one-liner,
    // not a pino flood; Baileys retry receipts re-key the sender.
    logger: createWaLogger(),
    enableAutoSessionRecreation: true,
    // 256MB host: full-history sync is the initial-sync OOM spike.
    // The bot never reads history; offline queue still delivers.
    syncFullHistory: false,
    enableRecentMessageCache: false, // waMsgStore (bounded) is ours
    // Keep INITIAL_BOOTSTRAP (LID mappings — Baileys warns disabling
    // it destabilises sessions); reject RECENT/FULL history payloads.
    shouldSyncHistoryMessage: ({ syncType }) =>
      syncType === proto.HistorySync.HistorySyncType.INITIAL_BOOTSTRAP,
    getMessage: async key => waMsgStore.get(key?.id) });
  // Track bot-sent ids (every send path: replies, actions, pulse) so
  // our own messages never re-enter as commands — self-chat always
  // (persisted), groups/DMs while .selfreply is on (in-memory).
  // Reply text is noted BEFORE sending: the fromMe echo can race the
  // send ack, before the sent id lands.
  const trackSelf = chat => isSelfChat(chat)
    || selfReplyEnabled(peace.db.settings);
  // Text noting here only outside self-chat (sendReply already notes
  // self-chat reply text — noting twice would leave a stale echo
  // count that eats the tester's next identical command).
  const trackText = chat => !isSelfChat(chat)
    && selfReplyEnabled(peace.db.settings);
  const origSend = sock.sendMessage.bind(sock);
  sock.sendMessage = async (chat, content, opts) => {
    // Direct sends bypass the engine reply boundary — render known
    // people's @digits as @Name here, scope-aware, mentions intact.
    // Rendering must never block a send: failure = original payload.
    try { content = renderDirectSend(content, scopeUsers(peace.db,
      scopeFor(peace.db, chat, String(chat).endsWith('@g.us')))); }
    catch { /* honest @digits fallback */ }
    if (trackText(chat)) {
      selfGuard.noteSentText(content?.text);
      selfGuard.noteSentText(content?.caption);
    }
    try {
      const sent = await origSend(chat, content, opts);
      if (trackSelf(chat)) selfGuard.noteSent(sent?.key?.id, isSelfChat(chat));
      // Delivery ledger (item 3): every real send recorded.
      const kind = contentKind(content);
      const dctx = peace._deliveryCtx?.chat === chat &&
        Date.now() - peace._deliveryCtx.at < 120000
        ? peace._deliveryCtx : {};
      if (kind && sent?.key?.id) peace.delivery.record(
        { id: sent.key.id, chat, kind, state: 'sent',
          cmd: dctx.cmd, worldId: dctx.worldId,
          correlationId: dctx.correlationId });
      return sent;
    } catch (e) {
      const kind = contentKind(content);
      if (kind) peace.delivery.record({ id: 'fail-' + Date.now() +
        '-' + Math.floor(Math.random() * 1e6), chat, kind,
        state: 'failed' });
      throw e;
    }
  };
  const origRelay = sock.relayMessage.bind(sock);
  sock.relayMessage = async (chat, message, opts) => {
    // Raw relay proto text bypasses engine + direct-send rendering
    // (group status, enccomment parent, poll v6, cards) — render
    // known people's @digits as @Name here, scope-aware, mentions
    // merged. Rendering must never block a relay: failure = original.
    try { message = renderRelayMessage(message, scopeUsers(peace.db,
      scopeFor(peace.db, chat, String(chat).endsWith('@g.us')))); }
    catch { /* honest @digits fallback */ }
    if (trackText(chat))
      selfGuard.noteSentText(message?.conversation
        || message?.extendedTextMessage?.text);
    if (trackSelf(chat)) selfGuard.noteSent(opts?.messageId, isSelfChat(chat));
    try {
      const out = await origRelay(chat, message, opts);
      const dctx = peace._deliveryCtx?.chat === chat &&
        Date.now() - peace._deliveryCtx.at < 120000
        ? peace._deliveryCtx : {};
      if (opts?.messageId) peace.delivery.record(
        { id: opts.messageId, chat, kind: 'card', state: 'sent',
          cmd: dctx.cmd, worldId: dctx.worldId,
          correlationId: dctx.correlationId });
      return out;
    } catch (e) {
      if (opts?.messageId) peace.delivery.record(
        { id: opts.messageId, chat, kind: 'card', state: 'failed' });
      throw e;
    }
  };

  let savingCreds = false, credsQueued = false;
  const safeSaveCreds = async () => {
    if (savingCreds) { credsQueued = true; return; }
    savingCreds = true;
    try { await saveCreds(); } catch (e) { console.error('creds save', e.message); }
    savingCreds = false;
    if (credsQueued) { credsQueued = false; safeSaveCreds(); }
  };
  sock.ev.on('creds.update', safeSaveCreds);
  sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      lastQr = qr;
      const pair = resolvePairConfig(process.env);
      if (pair.mode === 'code' && pair.number && !sock.authState.creds.registered) {
        // First QR ref = registration accepted. Request ONCE for this
        // generation; later QR refs must not re-request (invalidation
        // + rate-limit). Code mode never floods console with QR art.
        const r = await pairCtl.ensure(pair.number, pair.customCode);
        if (r.code && r.fresh) {
          console.log(pairingInstructions(pair.number, r.code,
            { customCode: pair.customCode, rotateMs: pair.rotateMs }));
          console.log('Pairing code:', formatPairingCode(r.code));
        } else if (!r.code && !r.cooldown) {
          console.error('Pairing code failed:', r.error?.message,
            '— will retry on next connection. Scan QR via /pair?mode=qr, or check number/country code.');
        }
      } else if (pair.mode === 'qr') qrcode.generate(qr, { small: true });
    }
    if (connection === 'open') { backoff = 2000; connected = true; metaCache.clear(); antiBanGateP.then(g => g.onReconnect()).catch(() => {});
      console.log('🥷 Peace-xmd connected as', sock.user?.id, `· ${ALL_COMMANDS.length} commands`);
      // Bot identity known: owner-syndicate adoption must never seat
      // the bot account as Boss (PEACE_OWNER mis-set to bot number).
      peace.noteBotJid?.(sock.user?.id?.split(':')[0] + '@s.whatsapp.net', sock.user?.name || '');
      // yt-dlp warm-up waits out the connect/initial-sync window —
      // provisioning at boot spiked RSS into the 256MB OOM kill.
      if (!prewarmScheduled) { prewarmScheduled = true;
        // Low-mem (256MB): prewarm is zipapp-only now (3MB stream +
        // python3 --version, no PyInstaller spawn — that binary
        // OOM-killed the bot twice). Still delayed past sync.
        setTimeout(() => prewarmYtdlp().then(src => src &&
          console.log('yt-dlp engine ready via', src)), 180000).unref?.(); }
      // Restart recovery (item 4): back-online digest to owner,
      // safe read-only interrupted commands replayed once, held
      // economy/destructive named in their chats. Once per process.
      if (!recoverySent && peace.recovery?.interrupted?.length) {
        recoverySent = true;
        const rec = peace.recovery;
        if (peace.owner && rec.digest)
          await sendBounded(peace.owner, { text: rec.digest },
            undefined, 'owner digest', 15000, 'owner').catch(() => {});
        for (const e of rec.replay) {
          const r = await peace.handle({ from: e.from, chat: e.chat,
            text: e.text, mentions: [],
            isGroup: String(e.chat).endsWith('@g.us'),
            isAdmin: false, botAdmin: false,
            botJid: sock.user?.id?.split(':')[0] + '@s.whatsapp.net' })
            .catch(() => null);
          if (r) await sendReply(r, null, e.chat).catch(() => {});
        }
        const heldChats = [...new Set(rec.interrupted
          .filter(e => e.kind !== 'safe').map(e => e.chat))].slice(0, 5);
        for (const c of heldChats)
          await sendBounded(c, { text: '🥷 Back online — a ' +
            'command here was interrupted by a restart and was NOT ' +
            'replayed (it may already have landed). Re-issue it if ' +
            'needed; .delivery journal has the record.' },
            undefined, 'back online', 15000).catch(() => {});
      }
      if (peace.db.settings?.stealth) await sock.sendPresenceUpdate('unavailable').catch(() => {});
      if (peace.db.settings?.startmessage && peace.owner)
        await sendBounded(peace.owner, { text: `🥷 Peace-xmd connected · ${ALL_COMMANDS.length} commands` },
          undefined, 'owner connected', 15000, 'owner').catch(() => {});
      if (process.env.PEACE_UPDATE_NOTIFY !== 'off') {
        updateInfo = await checkForUpdate(VERSION).catch(() => updateInfo);
        if (updateInfo.updateAvailable) {
          console.log(updateMessage(updateInfo));
          peace.db.settings ??= {};
          if (peace.owner && peace.db.settings.lastUpdateNotified !== updateInfo.latest) {
            peace.db.settings.lastUpdateNotified = updateInfo.latest;
            peace.save?.();
            await sendBounded(peace.owner, { text: updateMessage(updateInfo) },
              undefined, 'owner update', 15000, 'owner').catch(() => {});
          }
        }
      }
    }
    if (connection === 'close') {
      connected = false;
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) { console.error('Logged out — clear creds and re-pair.'); process.exit(1); }
      console.log(`Reconnecting in ${backoff / 1000}s…`);
      peace.db.pulse ??= {}; peace.db.pulse.reconnects = (peace.db.pulse.reconnects || 0) + 1;
      webhookEvent(peace.db, 'disconnect', { code, backoff, reconnects: peace.db.pulse.reconnects }).catch(() => {});
      if (peace.owner && sock) sendBounded(peace.owner,
        { text: `⚠️ Peace-xmd disconnected (code ${code}), reconnecting in ${backoff / 1000}s.` },
        undefined, 'owner disconnect', 5000, 'owner').catch(() => {});
      setTimeout(start, backoff); backoff = Math.min(backoff * 2, 60000);
    }
  });

  // Delivery ledger receipts (item 3): ack/read events advance
  // ledger states monotonically; unknown ids are ignored.
  sock.ev.on('messages.update', updates => {
    for (const u of updates || []) {
      const state = ledgerStateForStatus(u?.update?.status);
      if (state && u?.key?.id) peace.delivery.update(u.key.id, state);
    }
  });
  sock.ev.on('message-receipt.update', updates => {
    for (const u of updates || []) {
      if (!u?.key?.id) continue;
      if (u.receipt?.readTimestamp)
        peace.delivery.update(u.key.id, 'read');
      else if (u.receipt?.receiptTimestamp)
        peace.delivery.update(u.key.id, 'delivered');
    }
  });

  sock.ev.on('presence.update', ({ id, presences }) => {
    for (const [jid, p] of Object.entries(presences || {})) {
      presenceCache.delete(jid);
      presenceCache.set(jid, p.lastKnownPresence);
    }
    while (presenceCache.size > 1000)
      presenceCache.delete(presenceCache.keys().next().value);
  });

  sock.ev.on('call', async calls => {
    if (!peace.db.settings.anticall) return;
    for (const c of calls) if (c.status === 'offer')
      await sock.rejectCall(c.id, c.from).catch(() => {});
  });

  // Subject/description/settings changed by others: patch or
  // invalidate the metadata cache at once instead of reading the
  // old name/desc for the rest of the 60s TTL.
  sock.ev.on('groups.update', updates => {
    metaCache.applyGroupUpdates(updates);
  });

  // Full metadata on join/sync: prime the cache (sanitized/bounded)
  // so the first message in a new group does not await a fetch.
  sock.ev.on('groups.upsert', groups => {
    metaCache.primeGroupUpserts(groups);
  });

  sock.ev.on('group-participants.update', async ({ id, participants: rawParts, action, author: rawAuthor }) => {
    metaCache.invalidate(id); // membership/admin changed: next read refetches
    // Baileys may deliver participant OBJECTS {id/lid/phoneNumber} here
    // (offline queue) — normalize before any .split('@') (crash 2026-12-31).
    const participants = normalizeParticipants(rawParts);
    const author = jidOf(rawAuthor) || rawAuthor;
    const g = peace.db.groups[id] || {};
    const me = sock.user?.id?.split(':')[0] + '@s.whatsapp.net';
    // Anti-promote/demote: revert changes not made by owner/sudo/bot itself.
    const decision = adminEventDecision({ action, author,
      trusted: [me, peace.owner, ...jidList(peace.db.sudo)],
      antipromote: g.antipromote, antidemote: g.antidemote });
    if (decision.revert) {
      await sock.groupParticipantsUpdate(id, participants,
        action === 'promote' ? 'demote' : 'promote').catch(() => {});
      await sendBounded(id, { text: `🛡️ Unauthorised ${action} reverted — only the owner can change admins here.`,
        mentions: [author] }, undefined, 'group guard', 15000, 'admin')
        .catch(() => {});
      return;
    }
    if (decision.alert) { // author unknown: never silently trusted
      await sendBounded(id, { text: `🛡️ Admin ${action} with unverified author — not reverted (cannot attribute it). Admins, please verify this change was intended.` },
        undefined, 'group guard', 15000, 'admin').catch(() => {});
      return;
    }
    // Join flood (defence residual): 8+ joins/30s under antispam —
    // one name-not-JID alert, per-joiner welcomes paused for the
    // wave; ban/foreign security below still runs per participant.
    let joinFlood = false;
    if (action === 'add' && g.antispam === true) {
      const hit = trackJoins(g, participants);
      joinFlood = hit.kind === 'joinflood' ||
        (g.defence?.joins?.length >= 8 &&
         Date.now() - (g.defence?.lastJoinAlert || 0) < 60000);
      if (hit.kind === 'joinflood') {
        const r = defenceReply('joinflood', { count: hit.count });
        await sendBounded(id, { text: r.text }, undefined, 'join flood',
          15000, 'admin').catch(() => {});
      }
      peace.save?.();
    }
    // gcevents gates welcome/goodbye TEXT only — never join security
    // (antiforeign/local/fed bans run regardless; audit P1).
    for (const p of participants) {
      const tag = tagOf(p);
      // LID ids are not phone prefixes (audit): unknown identity skips.
      // Junk antiforeign:'off' is truthy and removed every
      // joiner; only a real code / real antifake guards joins.
      const joinCode = joinCountryCode(g);
      if (action === 'add' && joinCode && jidOf(p).endsWith('@s.whatsapp.net')
          && !jidOf(p).split('@')[0].startsWith(joinCode)) {
        await sock.groupParticipantsUpdate(id, [p], 'remove').catch(() => {});
        await sendBounded(id, { text: `🌍 ${tag} removed — only +${joinCode} numbers allowed here.`,
          mentions: [p] }, undefined, 'group guard', 15000, 'admin')
          .catch(() => {});
        continue;
      }
      if (action === 'add' && (jidList(g.banned).includes(p) || fedBanHit(peace.db, id, p))) {
        await sock.groupParticipantsUpdate(id, [p], 'remove').catch(() => {});
        await sendBounded(id, { text: `🚫 ${tag} removed — banned here${fedBanHit(peace.db, id, p) ? ' (federation ban)' : ' (local ban)'}.`,
          mentions: [p] }, undefined, 'group guard', 15000, 'admin')
          .catch(() => {});
        continue;
      }
      if (action === 'add' && g.welcome === true && !joinFlood && peace.db.settings?.gcevents !== false)
        await sendBounded(id, { text: (typeof g.welcomeText === 'string' && g.welcomeText ? g.welcomeText : '👋 Welcome @user! Send .menu to start.')
          .replaceAll('@user', tag), mentions: [p] },
          undefined, 'welcome', 15000).catch(() => {});
      if (action === 'remove' && g.goodbye === true && peace.db.settings?.gcevents !== false)
        await sendBounded(id, { text: (typeof g.goodbyeText === 'string' && g.goodbyeText ? g.goodbyeText : '👋 @user left.')
          .replaceAll('@user', tag), mentions: [p] },
          undefined, 'goodbye', 15000).catch(() => {});
      // Event stickers (audit): admin opt-in per category
      // (.stickerpack events welcome on), house art only,
      // flood-paused like welcome text, failure never blocks.
      const evName = action === 'add' ? 'welcome'
        : action === 'remove' ? 'goodbye' : null;
      const evSticker = evName && !joinFlood
        ? stickerById(stickerForEvent(g, evName)) : null;
      if (evSticker) {
        try { await sendBounded(id,
          { sticker: await toSticker(houseCardArt(evSticker.file)) },
          undefined, 'sticker-event', 15000); } catch {}
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    // 'append' = offline backlog: statuses posted while the bot was
    // down arrive this way and must still be viewed/reacted (that
    // drop was the dead status automation). History-sync chat
    // messages in append batches stay ignored below.
    if (type !== 'notify' && type !== 'append') return;
    // Low-mem: offline status backlog is capped per batch — hundreds
    // of append statuses each doing receipt+react+save was a spike.
    if (type === 'append') {
      let vaulted = 0;
      for (const m of messages) {
        const c = m.key?.remoteJid;
        if (c && c !== 'status@broadcast' && vaultRecord(peace.db, m)) vaulted++;
        if (c === 'status@broadcast') rememberWaMsg(m);
      }
      if (vaulted) { peace.save();
        console.log(`vv receipt append vaulted=${vaulted} backlog=${messages.length}`); }
    }
    const batch = type === 'append' && lowMem() ? messages.slice(-30) : messages;
    // Metadata isolation: warm distinct groups in this batch in
    // parallel (coalesced/bounded by metaCache) so the serial loop
    // below hits cache instead of awaiting one fetch per message —
    // one slow group no longer stalls the rest of the batch.
    if (type === 'notify') {
      const groups = [...new Set(batch.map(m => m.key?.remoteJid)
        .filter(c => c && c.endsWith('@g.us')))].slice(0, 64);
      if (groups.length > 1)
        await Promise.all(groups.map(c => groupMeta(c).catch(() => null)));
    }
    for (const msg of batch) {
      if (type !== 'append') rememberWaMsg(msg);
      let selfCmdMsg = false; // admitted own command (error fallback)
      try {
        const chat = msg.key.remoteJid;
        if (chat && chat !== 'status@broadcast' && indexMedia(peace.db, msg))
          peace.save();
        if (type !== 'append' && chat && chat !== 'status@broadcast')
          albumStore.record({ id: msg.key.id, chat,
            participant: msg.key.participant, participantAlt: msg.key.participantAlt,
            fromMe: !!msg.key.fromMe,
            message: msg.message });
        // View-once vault: persist original envelope at receipt —
        // append backlog and own (selfreply) view-once included, so
        // .vv survives restarts and stripped quoted copies.
        if (chat && chat !== 'status@broadcast' && vaultRecord(peace.db, msg)) {
          peace.save();
          console.log(`vv receipt id=${msg.key.id} chat=${chat} type=${type} ` +
            `fromMe=${!!msg.key.fromMe} participant=${msg.key.participant || '-'} ` +
            `alt=${msg.key.participantAlt || '-'}`);
        }
        const st = peace.db.settings || {};
        if (chat === 'status@broadcast' && !msg.key.fromMe) {
          // Explicit read receipt (class status) + content/random/
          // fixed emoji react, LID-alt fanout, dedupe, logged errors
          // — src/statusauto.js. Never silent again.
          enqueueStatusAuto({ sock, db: peace.db, msg, type },
            auto => { if (auto?.viewed || auto?.reacted) peace.save?.(); });
          { const saverWho = msg.key.participantAlt || msg.key.participant;
          if (st.statussaver && !(type === 'append' && lowMem()) && peace.owner && saverWho &&
              (msg.message?.imageMessage || msg.message?.videoMessage ||
               msg.message?.audioMessage)) {
            const kind = msg.message.imageMessage ? 'image'
              : msg.message.videoMessage ? 'video' : 'audio';
            const cap = msg.message.imageMessage?.caption || msg.message.videoMessage?.caption || '';
            // Off the message loop: download+send never blocks commands.
            setImmediate(async () => {
              const buf = await dlMedia(msg, 64).catch(() => null);
              if (buf) await sendBounded(peace.owner, { [kind]: buf,
                caption: `💾 Status from ${tagOf(saverWho)}${cap ? `: ${cap}` : ''}`,
                mentions: [saverWho] }, undefined,
                'status saver', 30000, 'owner').catch(() => {});
            });
          } }
          const r = parseStatusReaction(msg);
          if (r) {
            recordStatusReaction(peace.db, r);
            peace.save?.();
            console.log('status reaction', r.emoji, 'from', r.from);
            if (peace.owner) await sendBounded(peace.owner,
              { text: `${r.emoji} Status ${r.kind} reaction from ${tagOf(r.from)}`,
                mentions: [r.from] }, undefined, 'status reaction',
              15000, 'owner').catch(() => {});
          }
          continue;
        }
        if (!chat || chat === 'status@broadcast') continue;
        if (type === 'append') continue; // backlog chats: never commands
        // Decrypt-failed stub (no sender key yet): Baileys already sent
        // a retry receipt; nothing to handle, never crash on it.
        if (!msg.message && msg.messageStubType) continue;
        // Self-command mode: fromMe in the bot's own self-chat always;
        // in groups/DMs only while .selfreply is on (owner toggle for
        // Muse group testing). Dot commands only, loop/dedupe guarded
        // (src/selfchat.js) — bot replies never re-enter.
        let selfCmd = false;
        if (msg.key.fromMe) {
          const selfBody = msg.message?.conversation
            || msg.message?.extendedTextMessage?.text
            || msg.message?.imageMessage?.caption
            || msg.message?.videoMessage?.caption
            || buttonTapId(msg.message) || '';
          const formFroms = [peace.owner, normalizeJid(sock.user?.id),
            chat, msg.key.participant].filter(Boolean);
          const formOpen = formFroms.some(f =>
            textFormSessions.get(chat, f));
          if (!admitSelfMessage({ key: msg.key, body: selfBody,
            settings: peace.db.settings, user: sock.user,
            guard: selfGuard, formOpen }).ok) continue;
          selfCmd = true;
          selfCmdMsg = true;
        }
        // Self-chat commands run as the owner (account holder testing);
        // everyone else is themselves. Public mode = non-owners reply.
        const from = selfCmd
          ? (peace.owner || normalizeJid(sock.user?.id) || chat)
          : (msg.key.participant || chat);
        const isGroup = chat.endsWith('@g.us');
        const g = peace.db.groups[chat] || {};
        // Anti-delete / anti-edit via protocol messages.
        const protoMsg = msg.message?.protocolMessage;
        if (protoMsg && isGroup) {
          const targetId = protoMsg.key?.id;
          const cached = targetId ? msgCache.get(`${chat}:${targetId}`) : null;
          if (protoMsg.type === 0 && targetId && tombstoneMedia(peace.db, chat, targetId))
            peace.save();
          if (protoMsg.type === 0 && g.antidelete && cached) // REVOKE
            await sendBounded(chat, { text:
              `🗑️ ${tagOf(from)} deleted a message:\n“${cached.text.slice(0, 500)}”`,
              mentions: [from] }, undefined, 'antidelete', 15000)
              .catch(() => {});
          if (protoMsg.type === 14 && g.antiedit) { // MESSAGE_EDIT
            const edited = protoMsg.editedMessage?.conversation ||
              protoMsg.editedMessage?.extendedTextMessage?.text || '';
            if (edited) await sendBounded(chat, { text:
              `✏️ ${tagOf(from)} edited:\nBefore: “${(cached?.text || '?').slice(0, 300)}”\nAfter: “${edited.slice(0, 300)}”`,
              mentions: [from] }, undefined, 'antiedit', 15000)
              .catch(() => {});
          }
          continue;
        }
        // Native form answers (src/nativeform.js): open summary in
        // chat, deduped, expired forms get an honest door.
        if (!msg.key.fromMe) {
          const fa = parseFormAnswer(msg);
          if (fa && formSessions.markSeen(msg.key.id)) {
            const meta = formSessions.get(fa.session);
            const who = msg.key.participant || chat;
            if (!meta || meta.chat !== chat) {
              await sendBounded(chat, { text:
                '📋 That form expired (or the bot restarted) — ' +
                'start a fresh one: `.nativeform feedback`' },
                { quoted: msg }, 'native form', 15000).catch(() => {});
            } else {
              const lines = Object.entries(fa.answers).map(([k, v]) =>
                `• ${meta.labels?.[k] || k}: ${v}`);
              await sendBounded(chat, { text:
                `📋 *${meta.title}* — answer from ${tagOf(who)}\n` +
                lines.join('\n'), mentions: [who] },
                { quoted: msg }, 'native form', 15000).catch(() => {});
            }
            continue;
          }
        }
        // Reaction choices 1️⃣-4️⃣ + native poll votes -> command routing.
        const reactMsg = msg.message?.reactionMessage;
        const pollUpd = msg.message?.pollUpdateMessage;
        if (reactMsg || pollUpd) {
          let routed = null;
          if (reactMsg?.key?.id)
            routed = resolveReaction(peace.db, reactMsg.key.id, reactMsg.text || '', from);
          if (!routed && pollUpd?.pollCreationMessageKey?.id) {
            try {
              const { getAggregateVotesInPollMessage } =
                await import('@whiskeysockets/baileys');
              // waMsgStore holds the creation proto itself (not a
              // {message} envelope): aggregate reads it directly.
              const creation = waMsgStore.get(pollUpd.pollCreationMessageKey.id);
              const altFrom = msg.key.participantAlt ||
                msg.key.remoteJidAlt || null;
              if (!creation) {
                // Unreadable vote: ghost tally is unavailable,
                // never a false "no votes were cast".
                if (noteGhostVoteUnavailable(peace.db,
                    pollUpd.pollCreationMessageKey.id)) peace.save();
              } else {
                const votes = getAggregateVotesInPollMessage(
                  { message: creation, pollUpdates: [msg.message] });
                const voterIds = [from, msg.key.participant, altFrom]
                  .filter(Boolean);
                const mine = votes.filter(v =>
                  v.voters?.some(id => voterIds.includes(id)))
                  .map(v => v.name);
                // Ghost tally capture: decrypted vote beside its
                // ghost record (no-op unless a live ghost poll).
                if (recordGhostVote(peace.db,
                    pollUpd.pollCreationMessageKey.id, from, mine,
                    Date.now(), altFrom)) peace.save();
                routed = resolvePollVote(peace.db,
                  pollUpd.pollCreationMessageKey.id, mine, from, altFrom);
              }
            } catch (e) { console.error('poll vote', e.message);
              if (noteGhostVoteUnavailable(peace.db,
                  pollUpd.pollCreationMessageKey.id)) peace.save(); }
          }
          if (routed) {
            // Reaction/poll taps are commands too — real admin state,
            // not hardcoded false (admin toggles via tap must work).
            let rAdmin = false, rBotAdmin = false;
            if (isGroup) {
              const meta = await groupMeta(chat);
              rAdmin = participantAdmin(meta?.participants,
                [from, msg.key.participant, msg.key.participantAlt]);
              rBotAdmin = participantAdmin(meta?.participants,
                [sock.user?.id?.split(':')[0] + '@s.whatsapp.net',
                  ...ownJids(sock.user)]);
            }
            const reply = await withTimeout(peace.handle({ from,
              msgId: msg.key.id,
              altId: msg.key.participantAlt || msg.key.remoteJidAlt || '',
              name: selfCmd ? '' : (msg.pushName || ''), chat, text: routed, mentions: [], selfCmd,
              isGroup, isAdmin: rAdmin, botAdmin: rBotAdmin,
              meta: isGroup ? { participants: (meta?.participants || []).slice(0, 1024)
                .map(p => ({ id: p.id, phoneNumber: p.phoneNumber, admin: p.admin || null })) } : null,
              botJid: sock.user?.id?.split(':')[0] + '@s.whatsapp.net' }),
              20000, { label: 'command', fallback: timeoutReply(routed, from, chat) });
            if (reply) await sendReply(reply, msg, chat);
          }
          continue;
        }
        const body = msg.message?.conversation
          || msg.message?.extendedTextMessage?.text
          || msg.message?.imageMessage?.caption
          || msg.message?.videoMessage?.caption
          || buttonTapId(msg.message) || '';
        const inner = msg.message?.viewOnceMessageV2?.message || msg.message?.viewOnceMessage?.message;
        const msgKind = inner ? 'viewonce' : msg.message?.stickerMessage ? 'sticker'
          : msg.message?.imageMessage ? 'image'
          : msg.message?.botInvokeMessage ? 'bot'
          : msg.message?.groupStatusMessageV2 ? 'groupstatus' : '';
        const statusMention = !!msg.message?.groupStatusMentionMessage;
        if (!body && !msgKind && !statusMention) continue;
        cacheMsg(chat, msg.key.id, from, body);
        if (st.logger) console.log('📝', chat, from,
          Object.keys(msg.message || {})[0] || '', body.length);
        if (st.autoread && !selfCmd) await sock.readMessages([msg.key]).catch(() => {});
        if (isEmojiToken(st.autoreact || '') && !selfCmd)
          await sendBounded(chat, { react: { text: st.autoreact, key: msg.key } },
            undefined, 'autoreact', 10000).catch(() => {});
        const mentions = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        let isAdmin = false, botAdmin = false, groupMetaForCmd = null;
        const me = sock.user?.id?.split(':')[0] + '@s.whatsapp.net';
        if (isGroup) {
          const meta = await groupMeta(chat);
          groupMetaForCmd = { participants: (meta?.participants || []).slice(0, 1024)
            .map(p => ({ id: p.id, phoneNumber: p.phoneNumber, admin: p.admin || null })) };
          if (meta?.subject) (peace.db.groups[chat] ??= {}).name = meta.subject;
          // LID-addressed groups: participant id may be the LID with
          // phoneNumber alongside (or mirror) — match ANY variant of
          // sender (participant + participantAlt) and bot (phone+LID).
          isAdmin = participantAdmin(meta?.participants,
            [from, msg.key.participant, msg.key.participantAlt]);
          botAdmin = participantAdmin(meta?.participants,
            [me, ...ownJids(sock.user)]);
          if (['composing', 'recording'].includes(st.gcpresence) && body)
            await sock.sendPresenceUpdate(st.gcpresence, chat).catch(() => {});
        }
        let effBody=body;
        if(body&&!/^[.!/#]/.test(body.trim())&&!textFormSessions.get(chat,from)&&outfitSessions.has(chat+':'+from)) effBody='.outfit '+body.trim(); // open form claims plain text first
        const heavyCmd = /^\.(play|song|video|ytmp3|ytmp4|download|tiktok|instagram|livephoto|imagine|flux|draw|outfit|clothes)\b/i.test(effBody.trim());
        const heavyT0 = Date.now();
        if (heavyCmd) { console.log(`heavy start ${body.trim().slice(0, 60)} chat=${chat}`);
          // Ack bounded: it sat awaited BEFORE dispatch, so a hung
          // ack send meant the handler never ran (ack-then-silence
          // family). Dispatch log separates ack from handler start.
          await sendBounded(chat,
            { text: /^\.(play|song|ytmp3|mp3)\b/i.test(body.trim())
              ? '🎧 peacethefirst music engine — hunting the full track (no 29s previews)…'
              : '⏳ Working on it — downloading/generating, give me a moment…' },
            { quoted: msg }, 'heavy ack', 10000).catch(() => {});
          console.log(`heavy dispatch ${body.trim().split(/\s+/)[0]} chat=${chat}`); }
        const reply = await withTimeout(peace.handle({ from, msgId: msg.key.id, altId: msg.key.participantAlt || msg.key.remoteJidAlt || '',
          // selfreply: pushName is the bot account's, from is the owner
          name: selfCmd ? '' : (msg.pushName || ''), chat, selfCmd,
          text: effBody, mentions, isGroup, isAdmin, botAdmin, botJid: me, msgKind, statusMention,
          meta: groupMetaForCmd,
          quotedFrom: quotedOf(msg)?.key.participant || quotedOf(msg)?.key.participantAlt || '' }),
          heavyCmd ? 90000 : 20000, { label: 'command', fallback: { ...timeoutReply(body, from, chat), __heavyTimeout: !!heavyCmd } });
        if (heavyCmd) console.log(`heavy handle done ms=${Date.now() - heavyT0} reply=${reply ? (reply.media ? 'media:' + (reply.media.type || '') : 'text') : 'none'}`);
        const finalReply = ensureDotReply(effBody, reply);
        if (/^[.!/#]\s*\w+/.test(body.trim()))
          console.log(`cmd ${body.trim().split(/\s+/)[0]} self=${selfCmd ? 1 : 0} reply=${finalReply ? (finalReply.nativeCard ? 'nativeCard' : finalReply.media ? 'media' : finalReply.action ? 'action' : 'text') : 'none'} chat=${chat}`);
        if (finalReply?.__heavyTimeout) {
          // Timeout fallback goes DIRECT (ack shape, proven): queued
          // behind other send tasks it arrived minutes late / never
          // (live .play 19:36, ack then 5min silence).
          delete finalReply.__heavyTimeout;
          await sendBounded(chat,
            interactivePayload(finalReply) || { text: finalReply.text },
            { quoted: msg }, 'heavy fallback', 10000)
            .catch(e => console.error('heavy fallback', e.message));
        } else if (finalReply) await sendReply(finalReply, msg, chat);
        if (isGroup && ['composing', 'recording'].includes(st.gcpresence))
          await sock.sendPresenceUpdate('paused', chat).catch(() => {});
      } catch (e) {
        console.error('message error', e.message);
        // Last resort: a dot command never dies silently.
        const chatJid = msg.key?.remoteJid || '';
        const rawBody = msg.message?.conversation
          || msg.message?.extendedTextMessage?.text || buttonTapId(msg.message) || '';
        if (chatJid && chatJid !== 'status@broadcast'
            && (!msg.key?.fromMe || selfCmdMsg)
            && /^[.!/#]\s*\w+/.test(rawBody.trim()))
          await sendBounded(chatJid,
            interactivePayload(snagReply(rawBody, msg.key?.participant || chatJid, chatJid, e)) || { text: snagReply(rawBody).text },
            undefined, 'snag send', 10000).catch(() => {});
      }
    }
  });
}
startMemTimeline();
start().catch(e => { console.error(e); process.exit(1); });
