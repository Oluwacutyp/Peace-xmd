// Peace-xmd document thumbnail designs — raw protocol, mined clean
// from an owner-shared snippet 2027-01-01. The snippet fetched an
// image from a third-party host, hard-gated to one bot number,
// foreign-branded and spammed five relays. None inherited:
// any paired number, own/replied media, one document by default,
// gallery capped, zero network.
//
// Protocol shape: an image uploaded AS a document
// (prepareWAMessageMedia {document}) renders as a file bubble whose
// preview comes from fields clients trust without downloading:
// jpegThumbnail (a big 720x720 crop, not the tiny default),
// thumbnailWidth/Height declaring its geometry, title/fileName and
// caption. Variants the server accepts beyond the documented shape:
//  - documentWithCaptionMessage wrapper (caption under the file);
//  - thumbnailDirectPath/thumbnailSha256/thumbnailEncSha256 copied
//    from a prepared imageMessage (server-side thumb, sharper);
//  - interactiveMessage header carrying the documentMessage
//    (media card + native-flow button);
//  - application/pdf + pageCount (PDF bubble with image preview).
// generateWAMessageFromContent + relayMessage carry all of them,
// same as aurabanner/voicewave/enccomment.
//
// Originated past the snippet:
//  - five named variants + three thumbnail geometries
//    (square 720, wide 1280x720, tall 720x1280);
//  - reply to any image to document THAT image; bare .docthumb uses
//    only the bundled Galaxy ridge art — own media, no fetch;
//  - the pdf variant is a REAL one-page PDF embedding the jpeg
//    (DCTDecode), so the file actually opens — not jpeg bytes
//    wearing a pdf mimetype;
//  - custom title words ride fileName/title/caption/body;
//  - `all` gallery capped at 5 paced relays, meaning-labelled
//    buttons, junk input teaches the variants;
//  - honest fallback: normal document + plain note on failure.
import { RENDER_LAW } from './rendermatrix.js';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { withTimeout } from './watchdog.js';
import { bizNodesFor } from './nativecard.js';

export const DOC_VARIANTS = {
  doc:       { label: '📄 Document',        desc: 'file bubble, big jpeg thumbnail' },
  caption:   { label: '💬 Caption doc',     desc: 'documentWithCaptionMessage wrapper' },
  thumbpath: { label: '🖼️ Server thumb',    desc: 'thumbnailDirectPath copied from image upload' },
  card:      { label: '🪪 Media card',      desc: 'interactive header document + button' },
  pdf:       { label: '📕 PDF page',        desc: 'real one-page PDF, image preview' },
};
const GALLERY = Object.keys(DOC_VARIANTS);
export const THUMB_GEOMETRIES = {
  square: { w: 720,  h: 720 },
  wide:   { w: 1280, h: 720 },
  tall:   { w: 720,  h: 1280 },
};
const PREPARE_TIMEOUT_MS = 60000;
const RELAY_TIMEOUT_MS = 20000;
const THUMB_TIMEOUT_MS = 20000;
const MAX_IMAGE_BYTES = 16 * 1024 * 1024;

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

export function parseDocThumb(arg = '') {
  const words = String(arg || '').trim().split(/\s+/).filter(Boolean);
  let variants = null, geometry = 'square';
  const titleWords = [];
  for (const w of words) {
    const lw = w.toLowerCase();
    if (!variants && (lw === 'all' || lw === 'gallery')) variants = [...GALLERY];
    else if (!variants && DOC_VARIANTS[lw]) variants = [lw];
    else if (THUMB_GEOMETRIES[lw] && !titleWords.length) geometry = lw;
    else titleWords.push(w);
  }
  if (!variants && titleWords.length && words.length === 1 &&
      !THUMB_GEOMETRIES[words[0].toLowerCase()])
    return { error: `📄 No document design "${words[0]}". Designs: ` +
      Object.entries(DOC_VARIANTS)
        .map(([n, v]) => `\`.docthumb ${n}\` ${v.label} — ${v.desc}`).join('\n') +
      '\nGeometries: `square` 720×720 · `wide` 1280×720 · `tall` 720×1280.' +
      '\nReply to an image to document that image, or send bare for Galaxy art.' +
      '\nAdd title words: `.docthumb card Galaxy Pass`.' };
  return { variants: variants || ['doc'], geometry,
    title: (titleWords.join(' ') || 'PEACE').slice(0, 60) };
}

const safeName = title =>
  String(title || 'PEACE').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') || 'PEACE';

export function buildDocumentMessage(prepared, { variant = 'doc',
  geometry = 'square', title = 'PEACE', thumb = null, thumbDims = null } = {}) {
  const g = THUMB_GEOMETRIES[geometry] || THUMB_GEOMETRIES.square;
  const pdf = variant === 'pdf';
  const fileName = `${safeName(title)}.${pdf ? 'pdf' : 'jpg'}`;
  const dm = { ...prepared,
    mimetype: pdf ? 'application/pdf' : 'image/jpeg',
    fileName, title: fileName, caption: title };
  if (thumb?.length) {
    dm.jpegThumbnail = thumb;
    dm.thumbnailWidth = thumbDims?.w || g.w;
    dm.thumbnailHeight = thumbDims?.h || g.h;
  } else {
    // No designed thumb: never declare geometry we did not encode —
    // Web trusts thumbnailWidth/Height and renders a stretched
    // placeholder over the tiny prepared preview.
    delete dm.thumbnailWidth; delete dm.thumbnailHeight;
  }
  if (pdf) dm.pageCount = 1;
  return dm;
}

export function wrapDocVariant(variant, documentMessage,
  { imageMessage = null, title = 'PEACE' } = {}) {
  if (variant === 'caption')
    return { documentWithCaptionMessage: { message: { documentMessage } } };
  if (variant === 'thumbpath' && imageMessage) {
    const dm = { ...documentMessage };
    for (const k of ['thumbnailDirectPath', 'thumbnailSha256', 'thumbnailEncSha256'])
      if (imageMessage[k] !== undefined) dm[k] = imageMessage[k];
    return { documentMessage: dm };
  }
  if (variant === 'card')
    return { interactiveMessage: {
      header: { title, hasMediaAttachment: true, documentMessage },
      body: { text: `🌌 ${title} — Galaxy document` },
      footer: { text: '✦ Think Creativity · Think Peace ✦' },
      nativeFlowMessage: { messageVersion: 1, buttons: [{ name: 'quick_reply',
        buttonParamsJson: JSON.stringify(
          { display_text: '🌌 Open Galaxy menu', id: '.menu' }) }],
        messageParamsJson: '' } } };
  return { documentMessage };
}

const stillExt = buf => {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf || []);
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg';
  if (b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return 'png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
};

// Big designed thumbnail crop via ffmpeg (host dep, no sharp on the
// 256MB tier); null on failure — document still sends, client falls
// back to its own preview. Never a blocker.
export async function makeThumbSized(imageBuf, geometry = 'square',
  { ffmpegBin = process.env.FFMPEG_BIN || 'ffmpeg' } = {}) {
  const ext = stillExt(imageBuf);
  if (!ext) return null;
  const g = THUMB_GEOMETRIES[geometry] || THUMB_GEOMETRIES.square;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doc-'));
  const input = path.join(dir, 'still.' + ext);
  const output = path.join(dir, 'thumb.jpg');
  try {
    fs.writeFileSync(input, imageBuf);
    // Clients (Web first) drop oversized inline thumbs: 1280x720 at
    // worst quality was still ~26KB and shipped anyway. Step size
    // and quality down until the preview fits the inline budget,
    // and report the ACTUAL dims so the declaration stays true.
    for (const f of [1, 0.75, 0.5, 0.375]) {
      const w = Math.round(g.w * f), h = Math.round(g.h * f);
      const vf = `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`;
      for (const q of ['5', '10', '16', '24', '30']) {
        await new Promise((resolve, reject) =>
          execFile(ffmpegBin, ['-y', '-v', 'error', '-i', input, '-vf', vf,
            '-frames:v', '1', '-q:v', q, output],
            { timeout: THUMB_TIMEOUT_MS, maxBuffer: 1024 * 1024 },
            err => err ? reject(err) : resolve()));
        const thumb = fs.readFileSync(output);
        if (thumb.length && thumb.length <= RENDER_LAW.docThumbMaxBytes)
          return { buffer: thumb, w, h };
      }
    }
    return null;
  } catch { return null; }
  finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
}
export async function makeThumb(imageBuf, geometry = 'square', opts = {}) {
  return (await makeThumbSized(imageBuf, geometry, opts))?.buffer || null;
}

// Replied media is not always jpeg (png/webp image, sticker frame):
// shipping those bytes as image/jpeg / DCTDecode pdf is a file Web
// cannot preview or open. Normalise to real jpeg first.
export function jpegSize(buf) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf || []);
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 &&
        marker !== 0xc8 && marker !== 0xcc)
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    if (marker === 0xd9 || marker === 0xda) break;
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}
export async function normalizeJpeg(imageBuf,
  { ffmpegBin = process.env.FFMPEG_BIN || 'ffmpeg' } = {}) {
  const ext = stillExt(imageBuf);
  if (!ext) throw new Error('that media is not a still image to document');
  if (ext === 'jpg') return imageBuf;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-docjpg-'));
  const input = path.join(dir, 'still.' + ext);
  const output = path.join(dir, 'still.jpg');
  try {
    fs.writeFileSync(input, imageBuf);
    await new Promise((resolve, reject) =>
      execFile(ffmpegBin, ['-y', '-v', 'error', '-i', input,
        '-frames:v', '1', '-q:v', '3', output],
        { timeout: THUMB_TIMEOUT_MS, maxBuffer: 1024 * 1024 },
        err => err ? reject(err) : resolve()));
    const jpg = fs.readFileSync(output);
    if (!jpg.length || stillExt(jpg) !== 'jpg')
      throw new Error('image conversion produced no jpeg');
    return jpg;
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
}

// Real one-page PDF embedding the jpeg untouched (DCTDecode = the
// jpeg stream itself), page sized to the image aspect. The file
// opens in any reader; the bubble preview is the jpegThumbnail.
export function buildImagePdf(jpeg, width = 720, height = 720) {
  const w = Math.max(1, Math.round(width)), h = Math.max(1, Math.round(height));
  const objects = [];
  const add = body => { objects.push(body); return objects.length; };
  const imgId = add(null); // filled below, needs its own id first
  const content = `q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
  const contentId = add(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
  const pageId = add(`<< /Type /Page /Parent 0 0 R /MediaBox [0 0 ${w} ${h}] ` +
    `/Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>`);
  const pagesId = add(`<< /Type /Pages /Kids [${pageId} 0 R] /Count 1 >>`);
  objects[pageId - 1] = objects[pageId - 1].replace('/Parent 0 0 R', `/Parent ${pagesId} 0 R`);
  const catalogId = add(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
  objects[imgId - 1] = { stream: jpeg,
    dict: `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode ` +
      `/Length ${jpeg.length} >>` };
  const chunks = [Buffer.from('%PDF-1.4\n')];
  const offsets = [0];
  let pos = chunks[0].length;
  objects.forEach((body, i) => {
    offsets.push(pos);
    const head = Buffer.from(`${i + 1} 0 obj\n`);
    const tail = Buffer.from('\nendobj\n');
    const mid = body && body.stream
      ? Buffer.concat([Buffer.from(body.dict + '\nstream\n'), body.stream,
          Buffer.from('\nendstream')])
      : Buffer.from(body);
    chunks.push(head, mid, tail);
    pos += head.length + mid.length + tail.length;
  });
  const xref = pos;
  let table = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++)
    table += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  table += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\n` +
    `startxref\n${xref}\n%%EOF\n`;
  chunks.push(Buffer.from(table));
  return Buffer.concat(chunks);
}

export async function sendDocThumbs({ chat, botJid, imageBuf,
  variants = ['doc'], geometry = 'square', title = 'PEACE',
  paceMs = 1200, prepare, upload, generate, relay, sendFallback,
  makeThumb: thumbFn = null, normalize = normalizeJpeg } = {}) {
  const list = variants.slice(0, 5);
  let sent = 0;
  try {
    if (!imageBuf?.length) throw new Error('no image to document');
    if (imageBuf.length > MAX_IMAGE_BYTES) throw new Error('image too large to document');
    imageBuf = await normalize(imageBuf);
    // thumbFn override (tests) may return a bare Buffer; the real
    // path returns {buffer,w,h} so declared dims match the bytes.
    const sized = thumbFn ? await thumbFn(imageBuf, geometry)
      : await makeThumbSized(imageBuf, geometry);
    const thumb = Buffer.isBuffer(sized) ? sized : sized?.buffer || null;
    const thumbDims = Buffer.isBuffer(sized) ? null : sized;
    const g = THUMB_GEOMETRIES[geometry] || THUMB_GEOMETRIES.square;
    const real = jpegSize(imageBuf);
    for (const variant of list) {
      const payload = variant === 'pdf'
        ? buildImagePdf(imageBuf, real?.w || g.w, real?.h || g.h) : imageBuf;
      const { documentMessage } = await withTimeout(
        prepare({ document: payload,
          mimetype: variant === 'pdf' ? 'application/pdf' : 'image/jpeg',
          fileName: `${safeName(title)}.${variant === 'pdf' ? 'pdf' : 'jpg'}` },
          { upload }),
        PREPARE_TIMEOUT_MS, { label: 'docThumb prepare' });
      const dm = buildDocumentMessage(documentMessage,
        { variant, geometry, title, thumb, thumbDims });
      let imageMessage = null;
      if (variant === 'thumbpath') {
        ({ imageMessage } = await withTimeout(
          prepare({ image: imageBuf, caption: title }, { upload }),
          PREPARE_TIMEOUT_MS, { label: 'docThumb thumb prepare' }));
      }
      const content = wrapDocVariant(variant, dm, { imageMessage, title });
      const gen = generate(chat, content, { userJid: botJid });
      // Interactive card needs the biz/native_flow stanza node or
      // Web/phone render no button (nativecard law); raw relay
      // does not add it.
      await withTimeout(relay(chat, gen.message, { messageId: gen.key.id,
        ...(variant === 'card' ? { additionalNodes: bizNodesFor(chat) } : {}) }),
        RELAY_TIMEOUT_MS, { label: 'docThumb relay' });
      sent++;
      if (paceMs && sent < list.length)
        await new Promise(r => setTimeout(r, paceMs));
    }
    return { mode: 'doc', sent, variants: list, geometry, thumb: !!thumb };
  } catch (e) {
    const why = String(e?.message || e).slice(0, 160);
    if (sendFallback && sent === 0) await sendFallback(why);
    return { mode: sent ? 'partial' : 'fallback', sent, why, variants: list };
  }
}

export const DOCTHUMB_COMMANDS = [{
  name: 'docthumb', category: 'makers', aliases: ['docdesign', 'thumbdoc'],
  desc: 'Document thumbnail designs (big jpegThumbnail, caption wrapper, server thumb path, interactive card, real PDF)',
  usage: '.docthumb [doc|caption|thumbpath|card|pdf|all] [square|wide|tall] [title] (reply to an image, or bare = Galaxy art)',
  ownerOnly: false, groupOnly: false, adminOnly: false,
  run: ctx => {
    const p = parseDocThumb(ctx.arg);
    if (p.error) return R(p.error, { buttons: Object.entries(DOC_VARIANTS)
      .map(([n, v]) => ({ id: `.docthumb ${n}`, label: v.label })) });
    return R('', { action: { type: 'docThumb', variants: p.variants,
      geometry: p.geometry, title: p.title } });
  },
}];
