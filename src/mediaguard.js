// Media guard — the .imagine shape, fixed everywhere at once.
// Live bug (2026-12-31): media replies carrying a URL (imagine, flux,
// ttp2, screenshot, qr, wallpaper, movie, anime/reactions, play/video
// downloads, tts/toptt audio, uploadurl/gitclone documents…) reached
// the adapter, interactive buttons claimed the reply, the header only
// accepts buffer image/video — so caption+buttons sent and the media
// silently never existed. Provider failure (HTML queue page, JSON
// error, 500) would have read as success the same way.
// ensureMedia runs before ANY send path: url media is downloaded and
// validated (status, content-type, magic bytes, size), buffer media
// gets its real mimetype sniffed, and any failure becomes an honest
// "didn't arrive" reply — never the caption posing as the deliverable.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PRIVATE_HOST = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[::1\]|169\.254\.)/i;
// Audio/video/document stream to a temp file, never a whole-file
// buffer: arrayBuffer() held the song twice (fetch + Buffer.from)
// on the 256MB host — half the .play OOM. Adapter sends a file
// stream and unlinks after. Images/stickers stay buffered (cards).
const STREAM_TYPES = new Set(['audio', 'video', 'document']);
export const cleanupMediaFile = reply => {
  if (reply?.media?.filePath)
    fs.rmSync(reply.media.filePath, { force: true });
};
const MAX = { image: 16, video: 64, audio: 32, document: 64, sticker: 4 };
const MIN_BYTES = 100;
export const MEDIA_FETCH_MS = 45000;


// Bounded body read: stream chunks and stop AT the cap. arrayBuffer()
// buffered the whole provider body before any size check ran, so a
// response with no content-length could blow the 96MB heap before the
// "too large" verdict. Throws Error('too-large') past maxBytes.
// Mocks without a body fall back to arrayBuffer + the same cap check.
export async function readBoundedBody(res, maxBytes) {
  const max = Math.max(0, Math.floor(Number(maxBytes)) || 0);
  const declared = Number(res?.headers?.get?.('content-length') || 0);
  if (declared > max) { try { await res.body?.cancel?.(); } catch {} throw new Error('too-large'); }
  if (res?.body && typeof res.body[Symbol.asyncIterator] === 'function') {
    const chunks = []; let total = 0;
    for await (const chunk of res.body) {
      const c = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      total += c.length;
      if (total > max) {
        try { await res.body.cancel?.(); } catch {}
        throw new Error('too-large');
      }
      chunks.push(c);
    }
    return Buffer.concat(chunks, total);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > max) throw new Error('too-large');
  return buf;
}

// Bounded stream-to-disk: same law for file bodies (yt-dlp
// binary/zipapp provisioning). Stops AT the cap mid-stream and
// removes the partial file; declared-oversize never writes a
// byte. Throws Error('too-large') past maxBytes, returns bytes.
export async function streamBoundedToFile(res, filePath, maxBytes) {
  const max = Math.max(0, Math.floor(Number(maxBytes)) || 0);
  const declared = Number(res?.headers?.get?.('content-length') || 0);
  if (declared > max) { try { await res.body?.cancel?.(); } catch {}
    throw new Error('too-large'); }
  const out = fs.createWriteStream(filePath);
  let total = 0;
  try {
    if (res?.body && typeof res.body[Symbol.asyncIterator] === 'function') {
      for await (const chunk of res.body) {
        const c = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        total += c.length;
        if (total > max) {
          try { await res.body.cancel?.(); } catch {}
          throw new Error('too-large');
        }
        if (!out.write(c)) await new Promise(r => out.once('drain', r));
      }
    } else {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > max) throw new Error('too-large');
      total = buf.length; out.write(buf);
    }
    await new Promise((resolve, reject) =>
      out.end(err => err ? reject(err) : resolve()));
  } catch (e) {
    out.destroy(); fs.rmSync(filePath, { force: true }); throw e;
  }
  return total;
}

export async function readBoundedJson(res, maxBytes = 1024 * 1024) {
  return JSON.parse((await readBoundedBody(res, maxBytes)).toString('utf8'));
}
export async function readBoundedText(res, maxBytes = 64 * 1024) {
  return (await readBoundedBody(res, maxBytes)).toString('utf8');
}

// Quoted-media download bound: downloadMediaMessage(q,'buffer')
// held a huge quoted video/document entire on the 96MB heap
// before any gate saw bytes (conversion gate runs after). The
// declared fileLength refuses BEFORE downloading; a lying or
// absent declaration still refuses the oversize buffer after,
// so it is never processed or re-sent.
const MEDIA_KEYS = ['imageMessage', 'videoMessage', 'audioMessage',
  'documentMessage', 'stickerMessage', 'ptvMessage'];
export function mediaDeclaredBytes(msg) {
  let m = msg?.message || msg;
  for (let depth = 0; depth < 4 && m && typeof m === 'object'; depth++) {
    for (const k of MEDIA_KEYS) {
      const v = m[k]?.fileLength;
      if (v === undefined || v === null) continue;
      let n = null;
      if (typeof v === 'bigint') n = v > 9007199254740991n ? Infinity : Number(v);
      else if (typeof v === 'object')
        n = (Number(v.high) || 0) * 4294967296 + (Number(v.low) >>> 0);
      else n = Number(v);
      return Number.isFinite(n) && n >= 0 ? n : (n === Infinity ? Infinity : null);
    }
    m = m.viewOnceMessageV2?.message || m.viewOnceMessage?.message
      || m.ephemeralMessage?.message
      || m.documentWithCaptionMessage?.message || null;
  }
  return null;
}
export async function boundedMediaDownload(msg, fetchBuffer, maxBytes) {
  const max = Math.max(0, Math.floor(Number(maxBytes)) || 0);
  const declared = mediaDeclaredBytes(msg);
  if (declared !== null && declared > max)
    throw new Error(`media-too-large: declared ${declared} over ${max} bytes — send a smaller file`);
  const got = await fetchBuffer();
  // Stream mode (servercap8): a lying/absent declaration must not
  // buffer the whole file before the post-check — collect stops
  // AT the cap and destroys the source, heap stays bounded.
  if (got && !Buffer.isBuffer(got) && typeof got[Symbol.asyncIterator] === 'function') {
    const chunks = []; let total = 0;
    try {
      for await (const chunk of got) {
        const b = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        total += b.length;
        if (total > max) throw new Error(
          `media-too-large: over ${max} bytes — send a smaller file`);
        chunks.push(b);
      }
    } catch (e) { got.destroy?.(); throw e; }
    return Buffer.concat(chunks, total);
  }
  if (got && got.length > max)
    throw new Error(`media-too-large: ${got.length} over ${max} bytes — send a smaller file`);
  return got;
}

export function sniffMime(buf) {
  if (!buf || buf.length < 4) return null;
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (b.toString('ascii', 0, 6).startsWith('GIF8')) return 'image/gif';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WAVE') return 'audio/wav';
  if (b.toString('ascii', 4, 8) === 'ftyp') {
    // ftyp brand decides: M4A/M4B/mp4a is AUDIO (.play bestaudio
    // m4a sniffed video/mp4 and ensureMedia rejected every song).
    const brand = b.toString('ascii', 8, 12);
    return /^(M4A |M4B |mp4a)/.test(brand) ? 'audio/mp4' : 'video/mp4';
  }
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'video/webm';
  if (b.toString('ascii', 0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)) return 'audio/mpeg';
  if (b.toString('ascii', 0, 4) === 'OggS') return 'audio/ogg';
  if (b.toString('ascii', 0, 4) === '%PDF') return 'application/pdf';
  if (b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04) return 'application/zip';
  return null;
}

// Art inspection before sending (Stephanie: per-item photoreal
// images inspected before sending). Magic bytes alone let junk
// buffers, 1x1 placeholders and decode-bomb canvases ride as
// "photoreal" art. Bounded header parse only — never decode.
export function imageInfo(buf) {
  if (!buf || buf.length < 24) return null;
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
  const mime = sniffMime(b);
  let width = 0, height = 0;
  if (mime === 'image/png') {
    if (b.toString('ascii', 12, 16) !== 'IHDR') return null;
    width = b.readUInt32BE(16); height = b.readUInt32BE(20);
  } else if (mime === 'image/gif') {
    width = b.readUInt16LE(6); height = b.readUInt16LE(8);
  } else if (mime === 'image/webp') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X' && b.length >= 30) {
      width = 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
      height = 1 + (b[27] | (b[28] << 8) | (b[29] << 16));
    } else if (kind === 'VP8 ' && b.length >= 30) {
      width = b.readUInt16LE(26) & 0x3fff; height = b.readUInt16LE(28) & 0x3fff;
    } else if (kind === 'VP8L' && b.length >= 25) {
      const v = b.readUInt32LE(21);
      width = 1 + (v & 0x3fff); height = 1 + ((v >> 14) & 0x3fff);
    } else return null;
  } else if (mime === 'image/jpeg') {
    let i = 2;
    while (i + 9 < b.length && i < 262144) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        height = b.readUInt16BE(i + 5); width = b.readUInt16BE(i + 7); break;
      }
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) { i += 2; continue; }
      const len = b.readUInt16BE(i + 2);
      if (len < 2) return null;
      i += 2 + len;
    }
    if (!width) return null;
  } else return null;
  if (!width || !height) return null;
  return { mime, width, height };
}
export const ART_MIN = 32, ART_MAX_SIDE = 8192, ART_MAX_PIXELS = 40_000_000;
export function inspectArt(buf) {
  const info = imageInfo(buf);
  if (!info) return { ok: false, why: 'the art came back unreadable (not a real image)' };
  if (info.width < ART_MIN || info.height < ART_MIN)
    return { ok: false, why: `the art came back as a ${info.width}x${info.height} placeholder, not a real image` };
  if (info.width > ART_MAX_SIDE || info.height > ART_MAX_SIDE
      || info.width * info.height > ART_MAX_PIXELS)
    return { ok: false, why: `the art canvas (${info.width}x${info.height}) is too large to send safely` };
  return { ok: true, ...info };
}

function fail(reply, why) {
  const caption = reply.media?.caption || '';
  reply.media = null;
  reply.nativeCard = false;
  reply.text = `⚠️ That media didn't arrive — ${why}. Nothing was generated/downloaded; try again in a bit.` +
    (caption ? `\n\nRequested: ${caption.slice(0, 200)}` : '');
  if (!reply.buttons?.length) reply.buttons = [
    { label: '🥷 Menu', id: '.menu' }, { label: '🏠 House', id: '.house' },
    { label: '📡 Channel', id: '.channel' }];
  return reply;
}

// Mutates + returns reply. fetchImpl injectable for tests.
export async function ensureMedia(reply, fetchImpl = fetch) {
  const m = reply?.media;
  if (!m) return reply;
  if (m.buffer) {
    const buf = Buffer.isBuffer(m.buffer) ? m.buffer : Buffer.from(m.buffer);
    if (buf.length < MIN_BYTES && m.mimetype !== 'image/svg+xml')
      return fail(reply, 'the file came back empty');
    m.buffer = buf;
    if ((m.type === 'image' || m.type === 'sticker')
        && m.mimetype !== 'image/svg+xml') {
      const art = inspectArt(buf);
      if (!art.ok) return fail(reply, art.why);
      m.mimetype = art.mime; m.width = art.width; m.height = art.height;
      return reply;
    }
    if (!m.mimetype) m.mimetype = sniffMime(buf) ||
      (m.type === 'image' ? 'image/jpeg' : m.type === 'video' ? 'video/mp4'
        : m.type === 'audio' ? 'audio/mpeg' : 'application/octet-stream');
    return reply;
  }
  if (!m.url) return fail(reply, 'no media source was produced');
  let u;
  try { u = new URL(m.url); } catch { return fail(reply, 'the media link was invalid'); }
  if (!/^https?:$/.test(u.protocol) || PRIVATE_HOST.test(u.hostname))
    return fail(reply, 'that media link was refused (private/invalid host)');
  let res;
  try {
    // Browser-shaped headers: audio CDNs (mp3.pm cs1, sndcdn)
    // 403 a bare bot UA from datacenter IPs — the song was found,
    // then "didn't arrive" at this fetch (live .play family).
    res = await fetchImpl(m.url, { signal: AbortSignal.timeout(MEDIA_FETCH_MS),
      headers: {
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        accept: 'audio/*,video/*,image/*,*/*;q=0.8',
        'accept-language': 'en-US,en;q=0.9' } });
  } catch (e) {
    return fail(reply, "the provider didn't answer");
  }
  try {
    const finalHost = new URL(res.url || m.url).hostname;
    if (PRIVATE_HOST.test(finalHost)) return fail(reply, 'that media link redirected somewhere refused');
  } catch { /* res.url may be empty in tests */ }
  if (!res.ok) return fail(reply, `the provider returned ${res.status}`);
  const ct = (res.headers?.get?.('content-type') || '').split(';')[0].trim().toLowerCase();
  const max = (MAX[m.type] || 32) * 1024 * 1024;
  const declared = Number(res.headers?.get?.('content-length') || 0);
  if (declared > max) return fail(reply, `the file is too large for WhatsApp (${Math.round(declared / 1048576)}MB)`);
  let buf, filePath = null, total = 0;
  if (STREAM_TYPES.has(m.type) && res.body) {
    // Stream to disk with backpressure; cap enforced mid-stream;
    // only the first chunk is kept for magic-byte sniffing.
    filePath = path.join(os.tmpdir(),
      `peace-media-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
    const out = fs.createWriteStream(filePath);
    let head = Buffer.alloc(0);
    try {
      for await (const chunk of res.body) {
        const c = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        total += c.length;
        if (total > max) throw new Error('too-large');
        if (head.length < 64) head = Buffer.concat([head, c]).subarray(0, 64);
        if (!out.write(c)) await new Promise(r => out.once('drain', r));
      }
      await new Promise((resolve, reject) =>
        out.end(err => err ? reject(err) : resolve()));
    } catch (e) {
      out.destroy(); fs.rmSync(filePath, { force: true });
      return fail(reply, e.message === 'too-large'
        ? `the file is too large for WhatsApp (over ${MAX[m.type] || 32}MB)`
        : 'the download broke mid-way');
    }
    if (total < MIN_BYTES) { fs.rmSync(filePath, { force: true });
      return fail(reply, 'the provider sent an empty file'); }
    buf = head;
  } else {
    try { buf = await readBoundedBody(res, max); }
    catch (e) { return fail(reply, e.message === 'too-large'
      ? `the file is too large for WhatsApp (over ${MAX[m.type] || 32}MB)`
      : 'the download broke mid-way'); }
    total = buf.length;
    if (buf.length < MIN_BYTES) return fail(reply, 'the provider sent an empty file');
  }
  const sniffed = sniffMime(buf);
  // HTML/JSON/text where media was promised = provider queue/error page.
  if (['image', 'video', 'audio', 'sticker'].includes(m.type)) {
    // Opus audio rides a WebM container (yt-dlp bestaudio fallback):
    // EBML sniff reads video/webm, accept it as audio/webm.
    const okSniff = sniffed && (sniffed.startsWith(m.type === 'sticker' ? 'image/' : m.type + '/')
      || (m.type === 'audio' && sniffed === 'video/webm'));
    if (!okSniff) { if (filePath) fs.rmSync(filePath, { force: true });
      return fail(reply, `the provider sent ${ct || 'non-media'} instead of ${m.type} (busy or refused)`); }
    m.mimetype = m.type === 'audio' && sniffed === 'video/webm' ? 'audio/webm' : sniffed;
  } else { // document: real file, not an error page
    if (/text\/html|application\/json/.test(ct) && !sniffed) {
      if (filePath) fs.rmSync(filePath, { force: true });
      return fail(reply, `the provider sent ${ct} instead of a file`); }
    m.mimetype = m.mimetype || sniffed || ct || 'application/octet-stream';
    if (!m.fileName) {
      const ext = { 'application/zip': 'zip', 'application/pdf': 'pdf' }[m.mimetype] || 'bin';
      m.fileName = `peace-file.${ext}`;
    }
  }
  if ((m.type === 'image' || m.type === 'sticker') && !filePath) {
    const art = inspectArt(buf);
    if (!art.ok) return fail(reply, art.why);
    m.width = art.width; m.height = art.height;
  }
  if (filePath) { m.filePath = filePath; m.fileSize = total; m.buffer = null; }
  else m.buffer = buf;
  return reply;
}
