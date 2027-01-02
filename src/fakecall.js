// Fake call (owner-shared FEI mechanism 2026-12-29; built
// 2026-12-31; library/framing extension owner-tested 2027-01-01):
// reply to a video with .fakecall and the bot rings the sender with
// a real WhatsApp video call; after they answer, the video loops as
// the bot's camera feed (H.264 Constrained Baseline via baileys-voip
// VideoPlayer, audio track loops too).
//
// Extension: per-user persistent video library (.fakecall set saves
// the replied/uploaded video to disk + db metadata, survives
// restarts), on/off toggle, choose/delete/list, voice-call mode
// (audio only), smart aspect framing — portrait source gets a
// portrait call frame, never a blind stretch (stretch bends the
// picture; it exists only when explicitly chosen) — fit letterbox,
// fill crop (upper-third anchored, faces live there), blur-fill,
// zoom/pan/position, playback speed, loop, mute/audio source,
// auto-hangup duration, and a framed preview before ringing.
// Media is prepared with bounded ffmpeg (1 thread, small frame,
// timeout) before the call so voip's own scale/pad is a no-op.
// baileys-voip + node-datachannel are OPTIONAL deps: if the host
// cannot install/load them, the command says so honestly and sends
// the looping video in chat instead — never claims a ring that did
// not happen. One fake call at a time; .fakecall stop hangs up.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';

const norm = jid => {
  const [user, server] = String(jid || '').split('@');
  if (!user || !server) return null;
  return `${user.split(':')[0]}@${server}`;
};

// Who to ring: the command sender. In a group that is the
// participant (rung on their DM); in DM the chat itself. Never self.
export function callTarget(key = {}, { selfJid = '' } = {}) {
  const raw = String(key.remoteJid || '').endsWith('@g.us')
    ? key.participant : key.remoteJid;
  const target = norm(raw);
  if (!target || target.endsWith('@g.us')) return null;
  if (selfJid && target === norm(selfJid)) return null;
  return target;
}

// ---- settings ------------------------------------------------------
export const FRAME_MODES = ['smart', 'fit', 'fill', 'blur', 'stretch'];
export const POSITIONS = ['center', 'top', 'bottom', 'left', 'right'];
const clamp = (v, lo, hi, dflt) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt;
};
export function normalizeSettings(s = {}) {
  const o = s && typeof s === 'object' ? s : {};
  return {
    enabled: o.enabled !== false,
    mode: o.mode === 'voice' ? 'voice' : 'video',
    frame: FRAME_MODES.includes(o.frame) ? o.frame : 'smart',
    speed: clamp(o.speed, 0.5, 2, 1),
    loop: o.loop !== false,
    mute: o.mute === true,
    audio: o.audio === 'none' ? 'none' : 'video', // video track | none
    durationSec: Math.round(clamp(o.durationSec, 0, 3600, 0)), // 0 = until hangup
    zoom: clamp(o.zoom, 1, 3, 1),
    pos: POSITIONS.includes(o.pos) ? o.pos : 'center',
    panX: clamp(o.panX, -50, 50, 0), // % shift of crop window
    panY: clamp(o.panY, -50, 50, 0),
  };
}

// ---- command parsing ------------------------------------------------
const onOff = v => ['on', 'yes', 'true'].includes(v) ? true
  : ['off', 'no', 'false'].includes(v) ? false : null;
export function parseFakeCallArgs(arg = '') {
  const raw = String(arg || '').trim();
  const [head, ...rest] = raw.split(/\s+/).filter(Boolean);
  const sub = (head || '').toLowerCase();
  const tail = rest.join(' ');
  const val = (rest[0] || '').toLowerCase();
  if (!sub || sub === 'call' || sub === 'start') return { sub: 'call' };
  if (['stop', 'hangup', 'end'].includes(sub)) return { sub: 'stop' };
  if (sub === 'on' || sub === 'off') return { sub };
  if (sub === 'set' || sub === 'save')
    return { sub: 'set', name: tail.replace(/^audio\b/i, '').trim().slice(0, 40),
      audio: /^audio\b/i.test(tail) };
  if (sub === 'list' || sub === 'library') return { sub: 'list' };
  if (sub === 'use' || sub === 'choose' || sub === 'select') {
    const n = Number(val);
    return Number.isInteger(n) && n >= 1 ? { sub: 'use', index: n }
      : { error: 'which one? `.fakecall use <number>` — `.fakecall list` shows them' };
  }
  if (sub === 'delete' || sub === 'remove' || sub === 'del') {
    const n = Number(val);
    return Number.isInteger(n) && n >= 1 ? { sub: 'delete', index: n }
      : { error: 'which one? `.fakecall delete <number>` — `.fakecall list` shows them' };
  }
  if (sub === 'preview' || sub === 'test') return { sub: 'preview' };
  if (sub === 'settings' || sub === 'help' || sub === 'menu') return { sub: 'settings' };
  if (sub === 'mode')
    return ['video', 'voice'].includes(val) ? { sub, value: val }
      : { error: 'mode is `video` or `voice`: `.fakecall mode voice`' };
  if (sub === 'frame' || sub === 'framing' || sub === 'aspect')
    return FRAME_MODES.includes(val) ? { sub: 'frame', value: val }
      : { error: `frame is one of ${FRAME_MODES.join('|')}: \`.fakecall frame smart\`` };
  if (sub === 'speed') {
    const n = Number(val);
    return n >= 0.5 && n <= 2 ? { sub, value: n }
      : { error: 'speed is 0.5–2: `.fakecall speed 1.5`' };
  }
  if (sub === 'loop' || sub === 'mute') {
    const b = onOff(val);
    return b === null ? { error: `\`.fakecall ${sub} on|off\`` } : { sub, value: b };
  }
  if (sub === 'audio')
    return ['video', 'none'].includes(val) ? { sub, value: val }
      : { error: 'audio is `video` (the clip soundtrack) or `none`: `.fakecall audio none`' };
  if (sub === 'duration') {
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 && n <= 3600
      ? { sub, value: Math.round(n) }
      : { error: 'duration is seconds 0–3600 (0 = until hangup): `.fakecall duration 120`' };
  }
  if (sub === 'zoom') {
    const n = Number(val);
    return n >= 1 && n <= 3 ? { sub, value: n }
      : { error: 'zoom is 1–3: `.fakecall zoom 1.4`' };
  }
  if (sub === 'pos' || sub === 'position')
    return POSITIONS.includes(val) ? { sub: 'pos', value: val }
      : { error: `pos is one of ${POSITIONS.join('|')}: \`.fakecall pos top\`` };
  if (sub === 'pan') {
    const [x, y] = tail.split(/[\s,]+/).map(Number);
    return Number.isFinite(x) && Number.isFinite(y)
      ? { sub, value: { panX: clamp(x, -50, 50, 0), panY: clamp(y, -50, 50, 0) } }
      : { error: 'pan is x y percentages: `.fakecall pan 0 -20` (up)' };
  }
  return { error: `unknown option *${sub.slice(0, 30)}*` };
}

// ---- framing ---------------------------------------------------------
// Call frame: smart matches the source orientation so a portrait
// clip fills a portrait phone instead of sitting between black
// bars (or worse, stretched). Other modes use the classic 640x360
// landscape camera frame.
export function frameFor(source = {}, settings = normalizeSettings({})) {
  const w = Number(source.width) || 640, h = Number(source.height) || 360;
  if (settings.frame !== 'smart') return { width: 640, height: 360 };
  const ar = w / h;
  if (ar < 0.8) return { width: 360, height: 640 };   // portrait
  if (ar > 1.25) return { width: 640, height: 360 };  // landscape
  return { width: 480, height: 480 };                 // square-ish
}
const even = n => Math.max(2, Math.round(n / 2) * 2);
// Crop-window anchor: faces sit in the upper third, so fill/smart
// default y is biased up unless the user picks a position/pan.
function anchor(settings) {
  const base = { center: [0.5, 0.35], top: [0.5, 0], bottom: [0.5, 1],
    left: [0, 0.35], right: [1, 0.35] }[settings.pos] || [0.5, 0.35];
  return [clamp(base[0] + settings.panX / 100, 0, 1, 0.5),
          clamp(base[1] + settings.panY / 100, 0, 1, 0.35)];
}
export function videoFilter(source = {}, settings = normalizeSettings({})) {
  const { width: W, height: H } = frameFor(source, settings);
  const [ax, ay] = anchor(settings);
  const zoomCrop = settings.zoom > 1
    ? `crop=iw/${settings.zoom}:ih/${settings.zoom}:` +
      `(iw-iw/${settings.zoom})*${ax.toFixed(3)}:(ih-ih/${settings.zoom})*${ay.toFixed(3)},`
    : '';
  const fill = `${zoomCrop}scale=${W}:${H}:force_original_aspect_ratio=increase,` +
    `crop=${W}:${H}:(iw-${W})*${ax.toFixed(3)}:(ih-${H})*${ay.toFixed(3)}`;
  switch (settings.frame) {
    case 'stretch': // explicit only — distorts, help says so
      return `${zoomCrop}scale=${W}:${H}`;
    case 'fit':
      return `${zoomCrop}scale=${W}:${H}:force_original_aspect_ratio=decrease,` +
        `pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:black`;
    case 'blur':
      return `split[a][b];[a]scale=${W}:${H}:force_original_aspect_ratio=increase,` +
        `crop=${W}:${H},gblur=sigma=24[bg];[b]${zoomCrop}` +
        `scale=${W}:${H}:force_original_aspect_ratio=decrease[fg];` +
        `[bg][fg]overlay=(W-w)/2:(H-h)/2`;
    default: // smart + fill: crop, never distort
      return fill;
  }
}

// ---- library (db metadata; media files on disk, never in db json) ---
export const FC_MAX_VIDEOS = 5;
export const FC_MAX_BYTES = 20 * 1024 * 1024;
// Library exact shapes (next89): junk videos (10000 entries,
// objects, 5000-char names, absurd dimensions, arbitrary
// file paths) walled .fakecall list/settings with
// undefined/[object Object], blocked .fakecall set forever
// (library "full" of junk), and a junk file/audioFile path
// was what delete/preview/call would unlink/read. Same
// reader at every library surface: <=5 videos, 8-hex id
// deduped, writer-sanitized name, file exactly
// .../fakecall/<user-hash>/<id>.mp4 (or the fcDir override
// twin), bounded dimensions/duration/bytes, selectedId
// in-list, audioFile exactly .../<user-hash>/soundtrack.bin.
// Over-envelope/junk drops, never points outside; real
// records kept at face. Scan bounded like the sticker pack.
const fcBound = (v, hi) => {
  const n = typeof v === 'number' && Number.isFinite(v) ? v : 0;
  return Math.min(hi, Math.max(0, Math.floor(n)));
};
const fcFileOk = (file, key, base) => {
  if (typeof file !== 'string' || !file) return false;
  if (file === path.join(fcDir(key), base)) return true;
  const dir = path.dirname(file);
  return path.basename(file) === base
    && path.basename(dir) === path.basename(fcDir(key))
    && path.basename(path.dirname(dir)) === 'fakecall';
};
const fcCleanVideo = (v, key) => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  if (!/^[0-9a-f]{8}$/.test(v.id || '')) return null;
  if (!fcFileOk(v.file, key, v.id + '.mp4')) return null;
  return { id: v.id,
    name: String(typeof v.name === 'string' ? v.name : 'clip')
      .replace(/[^\w .'-]/g, '').slice(0, 40) || 'clip',
    file: v.file,
    width: fcBound(v.width, 16384),
    height: fcBound(v.height, 16384),
    durationSec: fcBound(v.durationSec, 86400),
    hasAudio: v.hasAudio !== false,
    bytes: fcBound(v.bytes, FC_MAX_BYTES),
    addedAt: Number.isFinite(v.addedAt) && v.addedAt > 0
      && v.addedAt <= Date.now() + 3600e3
      ? Math.floor(v.addedAt) : 0 };
};
export function fcUser(db, jid) {
  if (!db || typeof db !== 'object') return null;
  if (!db.fakecall || typeof db.fakecall !== 'object'
      || Array.isArray(db.fakecall)) db.fakecall = {};
  if (!db.fakecall.users || typeof db.fakecall.users !== 'object'
      || Array.isArray(db.fakecall.users))
    db.fakecall.users = {};
  const key = norm(jid) || String(jid || 'unknown');
  const users = db.fakecall.users;
  if (!Object.hasOwn(users, key) || !users[key] || typeof users[key] !== 'object')
    Object.defineProperty(users, key, { value: {}, enumerable: true,
      writable: true, configurable: true });
  const u = users[key];
  if (!Array.isArray(u.videos)) u.videos = [];
  const kept = [], seen = new Set();
  const scan = Math.min(u.videos.length, 1000);
  for (let i = 0; i < scan && kept.length < FC_MAX_VIDEOS; i++) {
    const v = fcCleanVideo(u.videos[i], key);
    if (!v || seen.has(v.id)) continue;
    seen.add(v.id); kept.push(v);
  }
  u.videos = kept;
  if (!kept.some(v => v.id === u.selectedId))
    u.selectedId = kept[0]?.id || null;
  if (!fcFileOk(u.audioFile, key, 'soundtrack.bin'))
    delete u.audioFile;
  u.settings = normalizeSettings(u.settings);
  return u;
}
export function fcSettings(db, jid, patch = null) {
  const u = fcUser(db, jid);
  if (patch) u.settings = normalizeSettings({ ...u.settings, ...patch });
  return u.settings;
}
export function fcList(db, jid) {
  const u = fcUser(db, jid);
  return { videos: u.videos, selectedId: u.selectedId || null,
    settings: u.settings, audioFile: u.audioFile || null };
}
export function fcAddVideo(db, jid, meta = {}) {
  const u = fcUser(db, jid);
  if (u.videos.length >= FC_MAX_VIDEOS)
    return { ok: false, why: `library full (${FC_MAX_VIDEOS}) — \`.fakecall delete <n>\` first` };
  const bytes = Number(meta?.bytes) || 0;
  if (bytes > FC_MAX_BYTES)
    return { ok: false, why: `video over ${FC_MAX_BYTES / 1048576}MB — trim/compress it first` };
  const id = randomBytes(4).toString('hex');
  // Writer shape only (next89): the stored file is always
  // fcDir/<id>.mp4 — the adapter renames its incoming tmp
  // there; a caller-supplied path never persists.
  const video = fcCleanVideo({
    id,
    name: typeof meta?.name === 'string' ? meta.name : 'clip',
    file: path.join(fcDir(jid), id + '.mp4'),
    width: Number(meta?.width) || 0,
    height: Number(meta?.height) || 0,
    durationSec: Math.round(Number(meta?.durationSec) || 0),
    hasAudio: meta?.hasAudio !== false,
    bytes,
    addedAt: Date.now(),
  }, norm(jid) || String(jid || 'unknown'));
  u.videos.push(video);
  u.selectedId = video.id;
  return { ok: true, video };
}
export function fcSelect(db, jid, index) {
  const u = fcUser(db, jid);
  const v = u.videos[index - 1];
  if (!v) return { ok: false, why: `no video #${index} — \`.fakecall list\`` };
  u.selectedId = v.id;
  return { ok: true, video: v };
}
export function fcRemove(db, jid, index) {
  const u = fcUser(db, jid);
  const v = u.videos[index - 1];
  if (!v) return { ok: false, why: `no video #${index} — \`.fakecall list\`` };
  u.videos.splice(index - 1, 1);
  if (u.selectedId === v.id) u.selectedId = u.videos[0]?.id || null;
  return { ok: true, video: v };
}
export function fcSelected(db, jid) {
  const u = fcUser(db, jid);
  return u.videos.find(v => v.id === u.selectedId) || u.videos[0] || null;
}
// Disk layout: <dataDir>/fakecall/<userHash>/<id>.mp4 — hash, never
// a raw JID in a path. PEACE_FAKECALL_DIR overrides (tests/hosts).
export function fcDir(jid, { env = process.env } = {}) {
  const base = env.PEACE_FAKECALL_DIR
    || path.join(path.dirname(env.PEACE_DATA || 'data/peace.json'), 'fakecall');
  const hash = createHash('sha256').update(norm(jid) || String(jid))
    .digest('hex').slice(0, 16);
  return path.join(base, hash);
}

// ---- media probe + bounded prepare -----------------------------------
const run = (bin, args, timeoutMs) => new Promise((resolve, reject) => {
  execFile(bin, args, { timeout: timeoutMs, maxBuffer: 4 * 1024 * 1024 },
    (err, stdout, stderr) => err
      ? reject(new Error(String(stderr || err.message).slice(-300)))
      : resolve(stdout));
});
export async function probeMedia(file, { runFn = run } = {}) {
  try {
    const out = await runFn(process.env.FFPROBE_BIN || 'ffprobe',
      ['-v', 'error', '-show_entries',
       'stream=codec_type,width,height:format=duration', '-of', 'json', file], 10000);
    const j = JSON.parse(out);
    const v = (j.streams || []).find(s => s.codec_type === 'video');
    return { width: v?.width || 0, height: v?.height || 0,
      hasAudio: (j.streams || []).some(s => s.codec_type === 'audio'),
      durationSec: Math.round(Number(j.format?.duration) || 0) };
  } catch { return { width: 0, height: 0, hasAudio: true, durationSec: 0, probeFailed: true }; }
}
export function buildPrepareArgs({ input, outVideo, outAudio, source = {},
  settings = normalizeSettings({}), hasAudio = true, previewSec = 0 }) {
  const vf = `${videoFilter(source, settings)},setpts=PTS/${settings.speed},fps=15,format=yuv420p`;
  const cap = previewSec ? ['-t', String(previewSec)] : [];
  const video = ['-y', '-threads', '1', '-i', input, ...cap,
    '-vf', vf, '-an', '-c:v', 'libx264', '-preset', 'veryfast',
    '-profile:v', 'baseline', '-level', '3.1', '-b:v', '600k',
    '-movflags', '+faststart', outVideo];
  const wantAudio = hasAudio && !settings.mute && settings.audio !== 'none';
  const audio = wantAudio
    ? ['-y', '-threads', '1', '-i', input, ...cap, '-vn',
       '-af', `atempo=${settings.speed}`, '-ac', '1', '-ar', '16000', outAudio]
    : null;
  const flat = [...video, ...(audio || [])];
  flat.video = video; flat.audio = audio;
  return flat;
}
// Prepare framed video (+audio) files for the call/preview. Bounded:
// 1 thread, small frame, hard timeout; failure is honest, caller
// falls back to the raw clip with voip letterbox.
export async function prepareFakeCallMedia({ input, settings, source,
  previewSec = 0, runFn = run, dir = null }) {
  const work = dir || fs.mkdtempSync(path.join(os.tmpdir(), 'peace-fakecall-prep-'));
  const outVideo = path.join(work, 'framed.mp4');
  const outAudio = path.join(work, 'audio.wav');
  const args = buildPrepareArgs({ input, outVideo, outAudio, source,
    settings, hasAudio: source?.hasAudio !== false, previewSec });
  const ffmpeg = process.env.FFMPEG_BIN || 'ffmpeg';
  await runFn(ffmpeg, args.video, 90000);
  let audioFile = null;
  if (args.audio) {
    try { await runFn(ffmpeg, args.audio, 60000); audioFile = outAudio; }
    catch { audioFile = null; } // silent clip is fine, say so upstream
  }
  const frame = frameFor(source, settings);
  return { videoFile: outVideo, audioFile, width: frame.width,
    height: frame.height, dir: work };
}

// ---- help / cards ------------------------------------------------------
const fcCardVideos = lib => (Array.isArray(lib?.videos)
  ? lib.videos : []).slice(0, FC_MAX_VIDEOS)
  .filter(v => v && typeof v === 'object')
  .map(v => ({ id: v.id,
    name: String(typeof v.name === 'string' ? v.name : 'clip')
      .replace(/[^\w .'-]/g, '').slice(0, 40) || 'clip',
    width: fcBound(v.width, 16384),
    height: fcBound(v.height, 16384),
    durationSec: fcBound(v.durationSec, 86400),
    hasAudio: v.hasAudio !== false }));
export function fakeCallHelp(settings = normalizeSettings({}), lib = { videos: [] }) {
  const videos = fcCardVideos(lib);
  const sel = Math.max(0,
    videos.findIndex(v => v.id === lib?.selectedId));
  return [
    `📞 *Fake call* — ${settings.enabled ? 'ON' : 'OFF'} · ${settings.mode} · frame ${settings.frame} · speed ${settings.speed}× · loop ${settings.loop ? 'on' : 'off'} · mute ${settings.mute ? 'on' : 'off'} · duration ${settings.durationSec || '∞'}s · zoom ${settings.zoom} · pos ${settings.pos}`,
    videos.length
      ? `🎬 Library ${videos.length}/${FC_MAX_VIDEOS}, using #${sel + 1} *${videos[sel].name}*`
      : '🎬 Library empty — reply to a video with `.fakecall set` to save it for every call',
    '',
    '`.fakecall` ring me with saved/replied video · `.fakecall stop` hang up',
    '`.fakecall set [name]` save replied video · `.fakecall set audio` save replied audio as soundtrack',
    '`.fakecall list` · `.fakecall use <n>` · `.fakecall delete <n>` · `.fakecall preview` framed 3s test clip',
    '`.fakecall on|off` toggle · `.fakecall mode video` / `.fakecall mode voice` (audio-only call)',
    '`.fakecall frame smart|fit|fill|blur|stretch` smart matches your clip shape (portrait stays portrait), fit letterboxes, fill crops, blur fills with blurred bg, stretch distorts (explicit only)',
    '`.fakecall speed 0.5–2` · `.fakecall loop on|off` · `.fakecall mute on|off` · `.fakecall audio video|none`',
    '`.fakecall duration <sec>` auto-hangup · `.fakecall zoom 1–3` · `.fakecall pos center|top|bottom|left|right` · `.fakecall pan <x> <y>`',
    'Pre-cropped video? Save it with `.fakecall set` and frame `smart` keeps its shape.',
  ].join('\n');
}
export function fakeCallListCard(lib) {
  const videos = fcCardVideos(lib);
  if (!videos.length)
    return '🎬 *Fake call library empty*\nReply to a video with `.fakecall set` — it is saved and reused for every call until you delete it.';
  return '🎬 *Fake call library*\n' + videos.map((v, i) =>
    `${i + 1}. ${v.id === lib.selectedId ? '▶️' : '▫️'} *${v.name}*` +
    `${v.width ? ` ${v.width}×${v.height}` : ''}${v.durationSec ? ` ${v.durationSec}s` : ''}` +
    `${v.hasAudio ? ' 🔊' : ' 🔇'}`).join('\n') +
    '\n`.fakecall use <n>` choose · `.fakecall delete <n>` remove · `.fakecall preview` test framing';
}

// ---- the call -----------------------------------------------------------
let active = null; // { call, video, audio, dir, target, startedAt, timer }
const managers = new WeakMap(); // sock -> CallManager (one per socket)

export function fakeCallState() {
  return active
    ? { active: true, target: active.target, status: active.call.status,
        mode: active.mode, sinceMs: Date.now() - active.startedAt }
    : { active: false };
}

async function defaultLoadVoip() {
  return import('baileys-voip');
}

export async function placeFakeCall({ sock, target, videoBuf = null,
  videoFile = null, audioFile = null, mode = 'video',
  width = 640, height = 360, loop = true, durationSec = 0,
  voip = null, loadVoip = defaultLoadVoip, answerTimeoutMs = 45000 } = {}) {
  if (!target) return { ok: false, ringing: false, error: 'no target' };
  if (mode === 'video' && !videoBuf?.length && !videoFile)
    return { ok: false, ringing: false, error: 'no video' };
  if (mode === 'voice' && !audioFile && !videoBuf?.length && !videoFile)
    return { ok: false, ringing: false, error: 'no audio for voice call' };
  if (active) return { ok: false, ringing: false,
    error: `a fake call is already ${active.call.status} — .fakecall stop first` };
  let v = voip;
  if (!v) {
    try { v = await loadVoip(); }
    catch (e) { return { ok: false, ringing: false,
      error: `calling stack unavailable on this host (${String(e.message || e).slice(0, 120)})` }; }
  }
  let dir = null, file = videoFile;
  if (!file && videoBuf?.length) {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-fakecall-'));
    file = path.join(dir, 'loop.mp4');
    fs.writeFileSync(file, videoBuf);
  }
  const cleanup = () => { if (dir) try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} };
  try {
    let calls = managers.get(sock);
    if (!calls) { calls = v.createCallManager(sock); managers.set(sock, calls); }
    const call = await calls.place(target, { video: mode === 'video', fps: 15 });
    const video = mode === 'video' ? v.createVideoPlayer() : null;
    const audio = v.createAudioPlayer();
    if (video) call.subscribe(video);
    call.subscribe(audio);
    active = { call, video, audio, dir, target, mode, startedAt: Date.now(), timer: null };
    const end = () => {
      if (active?.call !== call) return;
      if (active.timer) clearTimeout(active.timer);
      active = null;
      try { video?.stop(); } catch {}
      try { audio.stop(); } catch {}
      cleanup();
    };
    call.on?.('state', s => { if (s?.status === v.CallStatus.Ended) end(); });
    // Ringing now. Media starts when they answer; loops until either
    // side hangs up (or duration cap). Detached — reply must not block.
    (async () => {
      try {
        await v.entersState(call, v.CallStatus.Active, answerTimeoutMs);
        if (active?.call !== call) return;
        if (video) video.play(v.createVideoResource(file,
          { width: even(width), height: even(height), fps: 15,
            ...(loop ? { inputArgs: ['-stream_loop', '-1'] } : {}) }));
        const audioSrc = audioFile || file;
        if (audioSrc) {
          const playAudio = () => {
            if (active?.call !== call) return;
            try { audio.play(v.createAudioResource(audioSrc)); } catch {}
          };
          if (loop) audio.on?.('stateChange', (o, n) => {
            if (n?.status === v.AudioPlayerStatus.Idle) playAudio();
          });
          playAudio();
        }
        if (durationSec > 0) {
          active.timer = setTimeout(() => { stopFakeCall().catch(() => {}); },
            durationSec * 1000);
          active.timer.unref?.();
        }
      } catch (e) {
        if (active) active.error = String(e.message || e).slice(0, 160);
        try { await call.hangup(); } catch {}
        end();
      }
    })();
    return { ok: true, ringing: true, callId: call.id || null, target, mode };
  } catch (e) {
    active = null; cleanup();
    return { ok: false, ringing: false, error: String(e.message || e).slice(0, 200) };
  }
}

export async function stopFakeCall() {
  if (!active) return { ok: false, why: 'no fake call running' };
  const { call, video, audio, dir, timer } = active;
  active = null;
  if (timer) clearTimeout(timer);
  try { video?.stop(); } catch {}
  try { audio.stop(); } catch {}
  try { await call.hangup(); } catch {}
  if (dir) try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
  return { ok: true };
}
