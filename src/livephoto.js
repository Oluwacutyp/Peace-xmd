// Live photo / motion photo (owner-shared snippet, mined clean
// 2026-12-31): image parent + video child linked by
// messageAssociation MOTION_PHOTO (12), child carries
// motionPhotoPresentationOffsetMs so long-press plays the clip.
// Clip = 3s zoompan from the still + locally generated tone.
// NOT inherited: hardcoded bot number, catbox sticker fetch,
// TikTok audio fetch. Default still = own galaxy lotus art.
// Fallback: image + video sent separately, never silent.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { withTimeout } from './watchdog.js';

export const MOTION_PHOTO_ASSOC = 12;

export function buildLivePhoto({ imageMessage, videoMessage, parentKey, assoc = MOTION_PHOTO_ASSOC } = {}) {
  return {
    parent: { imageMessage },
    child: {
      videoMessage: { ...videoMessage, motionPhotoPresentationOffsetMs: 1500, gifPlayback: false },
      messageContextInfo: { messageAssociation: { associationType: assoc, parentMessageKey: parentKey } },
    },
  };
}

export function zoomClipArgs(input, output) {
  return ['-y', '-v', 'error', '-loop', '1', '-framerate', '30', '-i', input,
    '-f', 'lavfi', '-i', 'sine=frequency=528:duration=3',
    '-filter_complex',
    "[0:v]scale=1440:1440:force_original_aspect_ratio=increase,crop=1440:1440," +
    "zoompan=z='min(1+0.0022*on,1.20)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=90:s=720x720:fps=30,format=yuv420p[v];" +
    '[1:a]afade=t=in:st=0:d=0.08,afade=t=out:st=2.7:d=0.3,volume=0.25,aresample=44100,apad,atrim=0:3[a]',
    '-map', '[v]', '-map', '[a]', '-frames:v', '90', '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '96k', '-shortest', output];
}

export async function makeZoomClip(stillBuf, { ffmpegBin = process.env.FFMPEG_BIN || 'ffmpeg' } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-live-'));
  const input = path.join(dir, 'still.img'), output = path.join(dir, 'live.mp4');
  try {
    fs.writeFileSync(input, stillBuf);
    await new Promise((resolve, reject) =>
      execFile(ffmpegBin, zoomClipArgs(input, output), { timeout: 60000 },
        err => err ? reject(err) : resolve()));
    return fs.readFileSync(output);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

export async function sendLivePhoto({ sock, chat, stillBuf, clipBuf, caption = '🌌 Peace-xmd live photo — long-press',
  prepare, generate, assoc, delayMs = 600, timeoutMs = 30000 } = {}) {
  try {
    if (typeof sock?.relayMessage !== 'function' || !prepare || !generate)
      throw new Error('relay/prepare/generate missing');
    const { videoMessage } = await withTimeout(
      prepare({ video: clipBuf }, { upload: sock.waUploadToServer }), timeoutMs, { label: 'live-video' });
    const { imageMessage } = await withTimeout(
      prepare({ image: stillBuf }, { upload: sock.waUploadToServer }), timeoutMs, { label: 'live-image' });
    if (!videoMessage || !imageMessage) throw new Error('media prepare failed');
    imageMessage.caption = caption;
    const parentGen = generate(chat, { imageMessage }, { userJid: sock.user.id });
    const { child } = buildLivePhoto({ imageMessage, videoMessage, parentKey: parentGen.key, assoc });
    const childGen = generate(chat, child, { userJid: sock.user.id });
    await withTimeout(sock.relayMessage(chat, parentGen.message, { messageId: parentGen.key.id }),
      timeoutMs, { label: 'live-parent' });
    if (delayMs) await new Promise(r => setTimeout(r, delayMs));
    await withTimeout(sock.relayMessage(chat, childGen.message, { messageId: childGen.key.id }),
      timeoutMs, { label: 'live-child' });
    return { ok: true, associated: true };
  } catch (e) {
    console.error('livephoto fallback:', e.message);
    await sock.sendMessage(chat, { image: stillBuf, caption });
    await sock.sendMessage(chat, { video: clipBuf, caption: '🎞️ Live clip' });
    return { ok: false, fallback: true, error: e.message };
  }
}
