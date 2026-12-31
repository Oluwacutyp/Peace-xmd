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
export function pickReveal({ quoted, store, chat, msg } = {}) {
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

export async function revealViewOnce({ quoted, store, chat, msg, download, send }) {
  const picked = pickReveal({ quoted, store, chat, msg });
  if (!picked) {
    await send({ text: VV_HELP });
    return { ok: false, why: 'no-media' };
  }
  let buf = null, lastErr = null;
  // Stored original first; if its media expired, the quoted copy (or
  // vice versa) still gets a chance before we report failure.
  const candidates = [picked.envelope];
  if (quoted && quoted !== picked.envelope && revealKindOf(quoted.message))
    candidates.push(quoted);
  for (const env of candidates) {
    try {
      buf = await download(env);
      if (Buffer.isBuffer(buf) && buf.length) break;
      buf = null;
    } catch (e) { lastErr = e; buf = null; }
  }
  if (!buf) {
    await send({ text: '👁️ Could not reveal that view-once — ' +
      'the media may have expired or been opened already' +
      (lastErr ? ` (${String(lastErr.message || lastErr).slice(0, 80)})` : '') +
      '.\nAsk the sender to re-send it, then reply `.vv` right away.' });
    return { ok: false, why: 'download-failed' };
  }
  const payload = { [picked.kind]: buf,
    caption: '👁️ View-once revealed — Think Creativity · Think Peace' };
  if (picked.kind === 'audio') { payload.ptt = true; delete payload.caption; }
  await send(payload);
  return { ok: true, kind: picked.kind, source: picked.source };
}
