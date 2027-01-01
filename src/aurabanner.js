// Peace-xmd aura banner video — raw protocol, mined clean from an
// owner-shared snippet 2027-01-01. The snippet fetched a video and a
// still from third-party hosts, hard-gated to one bot number, and
// relayed one fixed shape. None of that is inherited: any paired
// number, own bundled media by default, replied media when quoted,
// no external fetch anywhere.
//
// Protocol shape: prepareWAMessageMedia uploads the clip normally,
// then the videoMessage's DECLARED geometry is rewritten wide
// (2000x100) and its jpegThumbnail replaced with a matching strip
// crop (800x40); caption and streamingSidecar are deleted so nothing
// reflows the bubble. Clients lay the bubble out from the declared
// dims + thumbnail, so the video renders as a wide aura banner
// instead of a normal clip. generateWAMessageFromContent +
// relayMessage carry it, same as livephoto/enccomment.
//
// Originated past the snippet:
//  - three styles (aura 20:1, banner 8:1, ribbon 40:1), each with
//    its own strip thumbnail geometry;
//  - reply to any video to banner THAT clip, reply to an image to
//    use it as the strip still over the house galaxy loop; bare
//    .aurabanner uses only bundled assets (menu-loop.mp4 +
//    galaxy-ridge.jpg) — zero network;
//  - thumbnail via ffmpeg (already a host dependency for
//    livephoto), no sharp native dep on the 256MB tier;
//  - honest fallback: prepare/relay failure sends the clip as a
//    normal video with a plain note, never silent, never fake-wide.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { withTimeout } from './watchdog.js';

export const AURA_STYLES = {
  aura:   { width: 2000, height: 100, thumbW: 800, thumbH: 40 },
  banner: { width: 2000, height: 250, thumbW: 800, thumbH: 100 },
  ribbon: { width: 2000, height: 50,  thumbW: 800, thumbH: 20 },
};
const PREPARE_TIMEOUT_MS = 60000;
const RELAY_TIMEOUT_MS = 20000;
const THUMB_TIMEOUT_MS = 20000;

const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => [...String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim()].slice(0, cap).join('');
const styleOf = s => Object.hasOwn(AURA_STYLES, s) ? s : 'aura';
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

export function parseAura(arg = '') {
  const words = clean(arg, 60).toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return { style: 'aura' };
  const styles = [];
  for (const word of words) {
    if (word === 'all' || word === 'gallery') {
      for (const n of Object.keys(AURA_STYLES))
        if (!styles.includes(n)) styles.push(n);
    } else if (Object.hasOwn(AURA_STYLES, word)) {
      if (!styles.includes(word)) styles.push(word);
    } else return { error: `🌌 No banner style "${word}". Styles: ` +
      Object.entries(AURA_STYLES)
        .map(([n, s]) => `\`.aurabanner ${n}\` (${s.width}×${s.height})`).join(' · ') +
      '\nReply to a video to banner that clip, or send bare for the Galaxy loop.' +
      '\nAdd `all` for the 3-style gallery.' };
  }
  return styles.length === 1 ? { style: styles[0] }
    : { style: styles[0], styles: styles.slice(0, 3) };
}

export function buildAuraVideoMessage(prepared, style = 'aura', thumb = null) {
  if (!prepared || typeof prepared !== 'object' || Array.isArray(prepared))
    throw new Error('aura banner: prepared video required');
  const s = AURA_STYLES[styleOf(style)];
  const vm = { ...prepared, mimetype: 'video/mp4',
    width: s.width, height: s.height, gifPlayback: false };
  delete vm.caption;
  delete vm.streamingSidecar;
  delete vm.contextInfo;
  if (Buffer.isBuffer(thumb) && thumb.length && thumb.length <= 262144)
    vm.jpegThumbnail = thumb;
  else delete vm.jpegThumbnail;
  return vm;
}

export function stripThumbArgs(input, output, style = 'aura') {
  const s = AURA_STYLES[styleOf(style)];
  const vf = `scale=${s.thumbW}:${s.thumbH}:force_original_aspect_ratio=increase,` +
    `crop=${s.thumbW}:${s.thumbH}`;
  return ['-y', '-v', 'error', '-i', input, '-vf', vf,
    '-frames:v', '1', '-q:v', '4', output];
}

const stillExt = buf => {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf || []);
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg';
  if (b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return 'png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
};

// Strip thumbnail from a still; null (banner still sends, client
// falls back to its own preview) on any failure — never a blocker.
export async function makeStripThumb(stillBuf, style = 'aura',
  { ffmpegBin = process.env.FFMPEG_BIN || 'ffmpeg' } = {}) {
  if (!Buffer.isBuffer(stillBuf) || stillBuf.length > 16 * 1024 * 1024) return null;
  const ext = stillExt(stillBuf);
  if (!ext) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-aura-'));
  const input = path.join(dir, 'still.' + ext);
  const output = path.join(dir, 'strip.jpg');
  try {
    fs.writeFileSync(input, stillBuf);
    await new Promise((resolve, reject) =>
      execFile(ffmpegBin, stripThumbArgs(input, output, style),
        { timeout: THUMB_TIMEOUT_MS, maxBuffer: 1024 * 1024 },
        err => err ? reject(err) : resolve()));
    const thumb = fs.readFileSync(output);
    return thumb.length ? thumb : null;
  } catch { return null; }
  finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
}

export async function sendAuraBanner({ chat, botJid, videoBuf, stillBuf,
  style = 'aura', prepare, upload, generate, relay, sendFallback,
  makeThumb = makeStripThumb } = {}) {
  style = styleOf(style);
  try {
    if (!Buffer.isBuffer(videoBuf) || !videoBuf.length || videoBuf.length > 64 * 1024 * 1024)
      throw new Error('aura banner: video buffer required (max 64MB)');
    const thumb = stillBuf ? await makeThumb(stillBuf, style) : null;
    const { videoMessage } = await withTimeout(
      prepare({ video: videoBuf, mimetype: 'video/mp4' }, { upload }),
      PREPARE_TIMEOUT_MS, { label: 'auraBanner prepare' });
    const vm = buildAuraVideoMessage(videoMessage, style, thumb);
    const gen = generate(chat, { videoMessage: vm }, { userJid: botJid });
    await withTimeout(relay(chat, gen.message, { messageId: gen.key.id }),
      RELAY_TIMEOUT_MS, { label: 'auraBanner relay' });
    return { mode: 'banner', id: gen.key.id, style,
      width: vm.width, height: vm.height, thumb: !!thumb };
  } catch (e) {
    const why = clean(e?.message || e, 160) || 'aura banner failed';
    if (sendFallback) { try { await sendFallback(why); } catch {} }
    return { mode: 'fallback', why, style };
  }
}

// Gallery: sequential (256MB-safe, same buffers), one honest
// fallback only when NO style relayed — never three fallback videos.
export async function sendAuraBanners({ styles = ['aura'], sendFallback,
  ...rest } = {}) {
  const list = [...new Set((Array.isArray(styles) ? styles : [styles])
    .map(styleOf))].slice(0, 3);
  const results = [];
  for (const style of list)
    results.push(await sendAuraBanner({ ...rest, style }));
  const sent = results.filter(r => r.mode === 'banner');
  if (!sent.length) {
    const why = results[0]?.why || 'aura banner failed';
    if (sendFallback) { try { await sendFallback(why); } catch {} }
    return { mode: 'fallback', why, sent: 0, styles: list, results };
  }
  return { mode: sent.length === list.length ? 'banner' : 'partial',
    sent: sent.length, styles: list, results,
    why: results.find(r => r.mode !== 'banner')?.why || '' };
}

export const AURABANNER_COMMANDS = [{
  name: 'aurabanner', category: 'makers', aliases: ['widebanner', 'auravid'],
  desc: 'Wide aura banner video (declared 2000×100 + strip thumbnail protocol)',
  usage: '.aurabanner [aura|banner|ribbon|all] (reply to a video/image, or bare = Galaxy loop)',
  ownerOnly: false, groupOnly: false, adminOnly: false,
  run: ctx => {
    const p = parseAura(ctx?.arg);
    if (p.error) return R(p.error, { buttons: Object.keys(AURA_STYLES)
      .map(n => ({ id: `.aurabanner ${n}`, text: `🌌 ${n} banner` }))
        .concat({ id: '.aurabanner all', text: '🌌 All styles' }) });
    return R('', { action: { type: 'auraBanner', style: p.style, styles: p.styles } });
  },
}];
