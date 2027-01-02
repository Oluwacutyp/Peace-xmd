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

// 720 direct, no 1440 intermediate: on the 256MB/25%-CPU host the
// 1440 scale+zoompan was the spike; output was always 720 anyway.
// codec/audio options drive the fallback ladder in makeZoomClip —
// host ffmpeg builds vary (no libx264, no lavfi sine): mpeg4 is in
// every build, video-only always works.
export function zoomClipArgs(input, output, { codec = 'libx264', audio = true } = {}) {
  const vf = "[0:v]scale=720:720:force_original_aspect_ratio=increase,crop=720:720," +
    "zoompan=z='min(1+0.0022*on,1.20)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=90:s=720x720:fps=30,format=yuv420p[v]";
  const base = ['-y', '-v', 'error', '-loop', '1', '-framerate', '30', '-i', input];
  if (!audio)
    return [...base, '-filter_complex', vf, '-map', '[v]', '-frames:v', '90',
      '-c:v', codec, '-pix_fmt', 'yuv420p', '-r', '30', output];
  return [...base,
    '-f', 'lavfi', '-i', 'sine=frequency=528:duration=3',
    '-filter_complex',
    vf + ';[1:a]afade=t=in:st=0:d=0.08,afade=t=out:st=2.7:d=0.3,volume=0.25,aresample=44100,apad,atrim=0:3[a]',
    '-map', '[v]', '-map', '[a]', '-frames:v', '90', '-c:v', codec,
    '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '96k', '-shortest', output];
}

const stillExt = buf => {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf || []);
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg';
  if (b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return 'png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (b.toString('ascii', 0, 4) === 'GIF8') return 'gif';
  return 'img';
};

export async function makeZoomClip(stillBuf, { ffmpegBin = process.env.FFMPEG_BIN || 'ffmpeg' } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-live-'));
  const input = path.join(dir, 'still.' + stillExt(stillBuf));
  const output = path.join(dir, 'live.mp4');
  // Ladder: best shape first, each failure logged with stderr tail
  // (live 2026-12-31 the reply carried the raw command line and
  // stderr was swallowed — root cause invisible).
  const attempts = [
    { codec: 'libx264', audio: true },
    { codec: 'mpeg4', audio: true },
    { codec: 'mpeg4', audio: false },
  ];
  // Invalid still makes ffmpeg spin decode errors for minutes;
  // refuse non-image bytes up front with an honest error.
  if (stillExt(stillBuf) === 'img')
    throw new Error('ffmpeg skipped: still is not a jpg/png/webp/gif image');
  try {
    fs.writeFileSync(input, stillBuf);
    let lastErr = null;
    for (const a of attempts) {
      try {
        await new Promise((resolve, reject) =>
          execFile(ffmpegBin, zoomClipArgs(input, output, a),
            { timeout: 45000, maxBuffer: 1024 * 1024 },
            (err, stdout, stderr) => err
              ? reject(new Error(`ffmpeg ${a.codec}${a.audio ? '+audio' : ''} failed: ` +
                  String(stderr || err.message).trim().split('\n').pop().slice(0, 220)))
              : resolve()));
        return fs.readFileSync(output);
      } catch (e) { lastErr = e; console.error('livephoto clip:', e.message); }
    }
    throw lastErr;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

export async function sendLivePhoto({ sock, send, chat, stillBuf, clipBuf, caption = '🌌 Peace-xmd live photo — long-press',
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
    await (send || ((c, m) => sock.sendMessage(c, m)))(chat, { image: stillBuf, caption });
    await (send || ((c, m) => sock.sendMessage(c, m)))(chat, { video: clipBuf, caption: '🎞️ Live clip' });
    return { ok: false, fallback: true, error: e.message };
  }
}
