// Peace-xmd voice-note waveform designs — raw protocol, mined clean
// from an owner-shared snippet 2027-01-01. The snippet fetched an mp3
// from a third-party host, hard-gated to one bot number, and spammed
// five notes. None inherited: any paired number, own/replied audio,
// one note by default, gallery capped.
//
// Protocol shape: audio is normalised to ogg/opus (ffmpeg, host dep),
// uploaded via prepareWAMessageMedia as PTT, then the audioMessage's
// 64-byte `waveform` is rewritten with a designed shape (values
// 2..100) and `seconds` set to 2147483647 — clients render the
// designed bars and an eternal duration. generateWAMessageFromContent
// + relayMessage carry it, same as aurabanner/enccomment.
//
// Originated past the snippet:
//  - seven named designs (five mined shapes + shango lightning +
//    galaxy nebula), meaning-labelled buttons;
//  - reply to any audio/voice note to re-wave THAT sound; bare
//    .voicewave synthesises the house galaxy chime locally (ffmpeg
//    lavfi) — zero network, zero bundled audio asset;
//  - true duration by default (Web rendered eternal as 3:14:07);
//    `eternal` opts into the endless trick, `real` stays accepted;
//  - `all` gallery capped at 5 paced notes, never a spam loop;
//  - honest fallback: normal voice note + plain note on failure.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { withTimeout } from './watchdog.js';

export const ETERNAL_SECONDS = 2147483647;
const PREPARE_TIMEOUT_MS = 60000;
const RELAY_TIMEOUT_MS = 20000;
const FFMPEG_TIMEOUT_MS = 60000;
const MAX_AUDIO_BYTES = 16 * 1024 * 1024;

const clamp = v => Math.max(2, Math.min(100, Math.round(v)));
const make = fn => { const b = Buffer.alloc(64);
  for (let i = 0; i < 64; i++) b[i] = clamp(fn(i)); return b; };
const centre = i => Math.abs((i - 31.5) / 31.5);

export const WAVE_DESIGNS = {
  mound:   { label: '⛰️ Mound',   fn: i => 6 + 94 * Math.pow(1 - centre(i), 1.35) },
  twin:    { label: '🏔️ Twin peaks', fn: i => 8 + 92 * Math.pow(Math.abs(Math.sin(i / 63 * Math.PI * 2)), 1.4) },
  ripple:  { label: '🌊 Ripple',  fn: i => (18 + 82 * Math.pow(1 - centre(i), 1.2)) * (0.68 + 0.32 * Math.sin(i / 63 * Math.PI * 6)) },
  crown:   { label: '👑 Crown',   fn: i => { const p = i % 16;
    const spike = (p === 0 || p === 8) ? 26 : (p === 4 || p === 12) ? 16 : 0;
    return 8 + 72 * Math.pow(1 - centre(i), 1.3) + spike * (1 - centre(i)); } },
  trident: { label: '🔱 Trident', fn: i => 8 + 92 * Math.pow(Math.abs(Math.sin(i / 63 * Math.PI * 3)), 1.5) },
  shango:  { label: '⚡ Shango lightning', fn: i => {
    const bolt = [4, 13, 22, 31, 32, 41, 50, 59].includes(i) ? 55 : 0;
    return 6 + 40 * Math.pow(1 - centre(i), 1.6) + bolt * (1 - centre(i) * 0.5); } },
  galaxy:  { label: '🌌 Galaxy nebula', fn: i =>
    10 + 55 * Math.exp(-Math.pow((i - 20) / 9, 2)) +
         85 * Math.exp(-Math.pow((i - 44) / 7, 2)) +
         12 * Math.sin(i / 63 * Math.PI * 8) },
};
const GALLERY = ['mound', 'twin', 'ripple', 'crown', 'shango'];

export const waveformFor = name =>
  make((WAVE_DESIGNS[name] || WAVE_DESIGNS.mound).fn);

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

export function parseVoiceWave(arg = '') {
  const words = String(arg || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  let eternal = false; const designs = [];
  const add = n => { if (!designs.includes(n)) designs.push(n); };
  for (const w of words) {
    if (w === 'eternal') eternal = true;
    else if (w === 'real') eternal = false;
    else if (w === 'all' || w === 'gallery') GALLERY.forEach(add);
    else if (WAVE_DESIGNS[w]) add(w);
    else return { error: `🎙️ No waveform design "${w}". Designs: ` +
      Object.entries(WAVE_DESIGNS)
        .map(([n, d]) => `\`.voicewave ${n}\` ${d.label}`).join(' · ') +
      '\nReply to a voice note to re-wave that sound, or send bare for the Galaxy chime.' +
      '\nAdd `eternal` for the endless-duration trick, `all` for the 5-design gallery.' };
  }
  return { designs: (designs.length ? designs : ['mound']).slice(0, 5), eternal };
}

export function oggOpusSeconds(buf) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf || []);
  let at = -1, i = 0;
  while ((i = b.indexOf('OggS', i)) >= 0) { at = i; i += 4; }
  if (at < 0 || at + 14 > b.length) return 0;
  const granule = Number(b.readBigInt64LE(at + 6));
  // Opus granule position always counts 48k samples/sec, whatever
  // the encode rate (ours stays 16kHz for iPhone).
  return granule > 0 ? Math.max(1, Math.round(granule / (48 * 1000))) : 0;
}

export function buildAudioMessage(prepared, design = 'mound', eternal = false,
  realSeconds = 0) {
  return { ...prepared, ptt: true, mimetype: 'audio/ogg; codecs=opus',
    waveform: waveformFor(design),
    seconds: eternal ? ETERNAL_SECONDS
      : (realSeconds || prepared.seconds || 0) };
}

const runFfmpeg = (args, bin) => new Promise((resolve, reject) =>
  execFile(bin, args, { timeout: FFMPEG_TIMEOUT_MS, maxBuffer: 1024 * 1024 },
    err => err ? reject(err) : resolve()));

// Normalise any replied audio to ogg/opus voice shape, bounded.
export async function toOggOpus(buf, { ffmpegBin = process.env.FFMPEG_BIN || 'ffmpeg' } = {}) {
  if (!buf?.length) throw new Error('no audio to convert');
  if (buf.length > MAX_AUDIO_BYTES) throw new Error('audio too large to re-wave');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-wave-'));
  const input = path.join(dir, 'in.audio'), output = path.join(dir, 'out.ogg');
  try {
    fs.writeFileSync(input, buf);
    await runFfmpeg(['-y', '-v', 'error', '-i', input, '-vn', '-map_metadata', '-1',
      // WA voice shape: mono Ogg Opus 16kHz, 60ms packets.
      // iPhone refuses ffmpeg 48kHz / 20ms-frame files.
      '-af', 'aresample=16000', '-c:a', 'libopus', '-b:a', '32k',
      '-frame_duration', '60',
      '-ac', '1', '-ar', '16000', '-f', 'ogg', output], ffmpegBin);
    const ogg = fs.readFileSync(output);
    if (!ogg.length) throw new Error('conversion produced no audio');
    return ogg;
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
}

// House galaxy chime, synthesised locally — own audio, no asset, no fetch.
export async function houseChimeOgg({ ffmpegBin = process.env.FFMPEG_BIN || 'ffmpeg' } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-chime-'));
  const output = path.join(dir, 'chime.ogg');
  try {
    await runFfmpeg(['-y', '-v', 'error',
      '-f', 'lavfi', '-i', 'sine=frequency=523.25:duration=3',
      '-f', 'lavfi', '-i', 'sine=frequency=783.99:duration=3',
      '-f', 'lavfi', '-i', 'sine=frequency=1046.5:duration=3',
      '-filter_complex',
      '[0]volume=0.25[a];[1]volume=0.18,adelay=350|350[b];' +
      '[2]volume=0.12,adelay=700|700[c];[a][b][c]amix=inputs=3,' +
      'afade=t=in:st=0:d=0.15,afade=t=out:st=2.2:d=0.8',
      '-t', '3',
      '-c:a', 'libopus', '-b:a', '32k', '-frame_duration', '60',
      '-ac', '1', '-ar', '16000',
      '-f', 'ogg', output], ffmpegBin);
    const ogg = fs.readFileSync(output);
    if (!ogg.length) throw new Error('chime synthesis produced no audio');
    return ogg;
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
}

export async function sendVoiceWaves({ chat, botJid, ogg, designs = ['mound'],
  eternal = false, paceMs = 1200, prepare, upload, generate, relay,
  sendFallback } = {}) {
  const list = [...new Set(designs)].slice(0, 5);
  let sent = 0;
  try {
    if (!ogg?.length) throw new Error('no audio to wave');
    const realSeconds = oggOpusSeconds(ogg);
    const { audioMessage } = await withTimeout(
      prepare({ audio: ogg, mimetype: 'audio/ogg; codecs=opus', ptt: true }, { upload }),
      PREPARE_TIMEOUT_MS, { label: 'voiceWave prepare' });
    for (const design of list) {
      const am = buildAudioMessage(audioMessage, design, eternal, realSeconds);
      const gen = generate(chat, { audioMessage: am }, { userJid: botJid });
      await withTimeout(relay(chat, gen.message, { messageId: gen.key.id }),
        RELAY_TIMEOUT_MS, { label: 'voiceWave relay' });
      sent++;
      if (paceMs && sent < list.length)
        await new Promise(r => setTimeout(r, paceMs));
    }
    return { mode: 'wave', sent, designs: list, eternal };
  } catch (e) {
    const why = String(e?.message || e).slice(0, 160);
    if (sendFallback && sent === 0) await sendFallback(why);
    return { mode: sent ? 'partial' : 'fallback', sent, why, designs: list };
  }
}

export const VOICEWAVE_COMMANDS = [{
  name: 'voicewave', category: 'makers', aliases: ['waveform', 'voicedesign'],
  desc: 'Designed voice-note waveform (true duration; add eternal for endless)',
  usage: '.voicewave [mound|twin|ripple|crown|trident|shango|galaxy|all] [eternal] (reply to audio, or bare = Galaxy chime)',
  ownerOnly: false, groupOnly: false, adminOnly: false,
  run: ctx => {
    const p = parseVoiceWave(ctx.arg);
    if (p.error) return R(p.error, { buttons: Object.entries(WAVE_DESIGNS)
      .slice(0, 5).map(([n, d]) => ({ id: `.voicewave ${n}`, label: d.label })) });
    return R('', { action: { type: 'voiceWave', designs: p.designs, eternal: p.eternal } });
  },
}];
