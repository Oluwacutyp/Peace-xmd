// View-once reveal (.vv / .viewonce / .rvo) — reply to a view-once
// photo/video/voice and the bot re-sends it as normal media.
//
// Why it was silent live: the action downloaded from the QUOTED copy
// only and every failure was swallowed by the action runner's
// console-only catch, so the user saw nothing. Two fixes here:
//  1. Prefer the ORIGINAL message envelope from the recent-media store
//     (full mediaKey/url/directPath) over the quoted copy, which
//     WhatsApp may strip; fall back to the quoted copy, then the
//     command message itself.
//  2. Never silent: no media -> rich instructions; download failure ->
//     honest error with the next move. Success sends the media.
import { unwrapMessage } from './voalbum.js';

export function revealKindOf(message) {
  const m = unwrapMessage(message);
  if (m.imageMessage) return 'image';
  if (m.videoMessage) return 'video';
  if (m.audioMessage) return 'audio';
  return null;
}

// Pick the envelope to download from. Returns {envelope, kind, source}
// or null when nothing quoted/stored carries media.
export function pickReveal({ quoted, store, chat, msg, vault, waMsg } = {}) {
  const vid = quoted?.key?.id;
  if (vid && vault) {
    const env = vaultEnvelope(vault, chat, vid);
    const kind = env && revealKindOf(env.message);
    if (kind) return { envelope: env, kind, source: 'vault' };
  }
  if (vid && waMsg) {
    const kind = revealKindOf(waMsg);
    if (kind) return { kind, source: 'wamsg',
      envelope: { key: quoted.key, message: waMsg } };
  }
  const id = quoted?.key?.id;
  if (id && store?.get) {
    const hit = store.get(chat, id);
    const kind = hit && revealKindOf(hit.message);
    if (kind) return { kind, source: 'stored',
      envelope: { key: { remoteJid: chat, id,
        ...(hit.participant ? { participant: hit.participant } : {}) },
        message: hit.message } };
  }
  const qKind = quoted && revealKindOf(quoted.message);
  if (qKind) return { envelope: quoted, kind: qKind, source: 'quoted' };
  const mKind = msg && revealKindOf(msg.message);
  if (mKind) return { envelope: msg, kind: mKind, source: 'self' };
  return null;
}

export const VV_HELP = '👁️ *View-once reveal*\n' +
  'Reply to a view-once photo, video or voice note with `.vv` and I ' +
  're-send it as normal media you can keep.\n' +
  'Example: long-press the view-once → Reply → type `.vv`';

export function revealCandidates({ quoted, store, chat, msg, vault, waMsg } = {}) {
  const out = [], seen = new Set();
  const add = (envelope, source) => {
    if (!envelope?.message) return;
    const kind = revealKindOf(envelope.message);
    if (!kind) return;
    const node = unwrapMessage(envelope.message)[kind + 'Message'] || {};
    const sig = source + ':' + (node.mediaKey ? Buffer.from(node.mediaKey).toString('base64').slice(0, 24)
      : node.directPath || node.url || envelope.key?.id || '');
    if (seen.has(sig)) return;
    seen.add(sig);
    out.push({ envelope, kind, source, mimetype: node.mimetype || null,
      hasKey: !!node.mediaKey, hasPath: !!(node.directPath || node.url) });
  };
  const vid = quoted?.key?.id;
  if (vid && vault) add(vaultEnvelope(vault, chat, vid), 'vault');
  if (vid && waMsg) add({ key: quoted.key, message: waMsg }, 'wamsg');
  if (vid && store?.get) {
    const hit = store.get(chat, vid);
    if (hit) add({ key: { remoteJid: chat, id: vid,
      ...(hit.participant ? { participant: hit.participant } : {}),
      ...(hit.participantAlt ? { participantAlt: hit.participantAlt } : {}) },
      message: hit.message }, 'stored');
  }
  add(quoted, 'quoted');
  add(msg, 'self');
  return out;
}

const bounded = (promise, ms, label) => Promise.race([promise,
  new Promise((_, rej) => setTimeout(() =>
    rej(new Error(label + ' timed out after ' + ms + 'ms')), ms))]);

export async function revealViewOnce({ quoted, store, chat, msg, download, send,
    vault, waMsg, log = console.log, timeoutMs = 30000 }) {
  const candidates = revealCandidates({ quoted, store, chat, msg, vault, waMsg });
  const picked = candidates[0] || null;
  log(`vv pick id=${quoted?.key?.id || '-'} chat=${chat} ` +
    `source=${picked?.source || 'none'} kind=${picked?.kind || '-'} ` +
    `candidates=${candidates.map(c =>
      `${c.source}(key=${c.hasKey ? 1 : 0},path=${c.hasPath ? 1 : 0})`).join(',') || 'none'} ` +
    `participant=${quoted?.key?.participant || '-'} ` +
    `participantAlt=${quoted?.key?.participantAlt || '-'}`);
  if (!picked) {
    await send({ text: VV_HELP });
    return { ok: false, why: 'no-media' };
  }
  let buf = null, lastErr = null, used = picked;
  for (const cand of candidates) {
    try {
      buf = await bounded(Promise.resolve().then(() => download(cand.envelope)),
        timeoutMs, 'vv download');
      if (Buffer.isBuffer(buf) && buf.length) { used = cand; break; }
      lastErr = new Error('empty download'); buf = null;
      log(`vv download fail source=${cand.source} err=empty`);
    } catch (e) { lastErr = e; buf = null;
      log(`vv download fail source=${cand.source} err=${String(e.message || e).slice(0, 120)}`); }
  }
  if (!buf) {
    await send({ text: '👁️ Could not reveal that view-once — ' +
      'the media may have expired or been opened already' +
      (lastErr ? ` (${String(lastErr.message || lastErr).slice(0, 80)})` : '') +
      '.\nAsk the sender to re-send it, then reply `.vv` right away.' });
    return { ok: false, why: 'download-failed' };
  }
  log(`vv download ok source=${used.source} kind=${used.kind} bytes=${buf.length}`);
  const payload = { [used.kind]: buf,
    ...(used.mimetype ? { mimetype: used.mimetype } : {}),
    caption: '👁️ View-once revealed — Think Creativity · Think Peace' };
  if (used.kind === 'audio') { payload.ptt = true; delete payload.caption; }
  await bounded(Promise.resolve().then(() => send(payload)), timeoutMs, 'vv send');
  log(`vv send ok kind=${used.kind} chat=${chat}`);
  return { ok: true, kind: used.kind, source: used.source };
}

// ── Persistent view-once vault ─────────────────────────────────────
// Live failure shape: owner sends view-once, bot restarts/OOMs or the
// message arrives in the offline 'append' backlog, the in-memory
// albumStore never holds it (or loses it), and WhatsApp strips
// mediaKey/url from the QUOTED copy — so .vv download had nothing
// real to decrypt. The vault persists the original envelope (bounded,
// in db, JSON-safe) at receipt, append included, fromMe included
// (selfreply own view-once), so reveal survives restarts.
const VAULT_CAP = 60;
const BUF_MARK = '__vvbuf';
function encodeBufs(v) {
  if (Buffer.isBuffer(v)) return { [BUF_MARK]: v.toString('base64') };
  if (v && typeof v === 'object' && v.type === 'Buffer' && Array.isArray(v.data))
    return { [BUF_MARK]: Buffer.from(v.data).toString('base64') };
  if (Array.isArray(v)) return v.map(encodeBufs);
  if (v && typeof v === 'object')
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, encodeBufs(x)]));
  return v;
}
function decodeBufs(v) {
  if (Array.isArray(v)) return v.map(decodeBufs);
  if (v && typeof v === 'object') {
    if (typeof v[BUF_MARK] === 'string' && Object.keys(v).length === 1)
      return Buffer.from(v[BUF_MARK], 'base64');
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, decodeBufs(x)]));
  }
  return v;
}
// All live shapes: wrapper (V1/V2/extension), flag form
// (image/video/audioMessage.viewOnce=true — modern clients), and
// either nested inside ephemeral / deviceSent envelopes. The vault
// previously only knew the top-level wrapper, so flag-form and
// wrapped view-once were never recorded (owner live still broken).
export function isViewOnceMessage(message) {
  let m = message || {};
  for (let i = 0; i < 5; i++) {
    if (m.viewOnceMessage || m.viewOnceMessageV2 || m.viewOnceMessageV2Extension)
      return true;
    const inner = m.ephemeralMessage?.message || m.deviceSentMessage?.message
      || m.documentWithCaptionMessage?.message;
    if (!inner) break;
    m = inner;
  }
  const u = unwrapMessage(message);
  return !!(u.imageMessage?.viewOnce || u.videoMessage?.viewOnce
    || u.audioMessage?.viewOnce);
}
export function vaultRecord(db, msg) {
  if (!db || !msg?.key?.id || !msg.key.remoteJid) return false;
  if (!isViewOnceMessage(msg.message) || !revealKindOf(msg.message)) return false;
  if (!db.vvVault || typeof db.vvVault !== 'object'
      || Array.isArray(db.vvVault)) db.vvVault = {};
  const k = `${msg.key.remoteJid}:${msg.key.id}`;
  delete db.vvVault[k];
  db.vvVault[k] = { at: Date.now(), key: encodeBufs({ ...msg.key }),
    message: encodeBufs(msg.message) };
  const keys = Object.keys(db.vvVault);
  while (keys.length > VAULT_CAP) delete db.vvVault[keys.shift()];
  return true;
}
export function vaultEnvelope(db, chat, id) {
  const vault = db?.vvVault && typeof db.vvVault === 'object'
    && !Array.isArray(db.vvVault) ? db.vvVault : {};
  const hit = vault[`${chat}:${id}`]
    || Object.values(vault).find(v => v && typeof v === 'object'
      && v.key?.id === id);
  if (!hit || typeof hit !== 'object' || !hit.key
      || typeof hit.key !== 'object' || !hit.message
      || typeof hit.message !== 'object') return null;
  return { key: decodeBufs(hit.key), message: decodeBufs(hit.message) };
}
