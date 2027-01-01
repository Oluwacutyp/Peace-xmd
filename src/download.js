// Downloader service — yt-dlp does the real extraction (YouTube, TikTok,
// Instagram, Facebook, X, and ~1000 other sites). Returns a direct media
// URL the WhatsApp adapter streams; nothing is stored on disk.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { lowMem } from './lowmem.js';
import { streamBoundedToFile, readBoundedJson, readBoundedText } from './mediaguard.js';
// Provider JSON/text caps (96MB heap): res.json()/text() buffered the
// whole body before any verdict. Innertube search/player and the
// SoundCloud script bundles are the big ones; search APIs are small.
const INNERTUBE_JSON_MAX = 4 * 1024 * 1024;
const SC_HOME_MAX = 2 * 1024 * 1024;
const SC_SCRIPT_MAX = 4 * 1024 * 1024;
const SC_SEARCH_MAX = 2 * 1024 * 1024;
const DEEZER_JSON_MAX = 1024 * 1024;
const MP3PM_HTML_MAX = 1024 * 1024;
// Bounded for the 256MB host: version probes, binary fetch and
// extraction each capped; pip rung (180s + RSS spike) never runs
// low-mem — .play ack-then-nothing for 3min was this ladder.
export const YTDLP_TIMEOUTS = { versionMs: 5000, fetchMs: 30000,
  execMs: 45000, pipLowMem: false };
// Composed .play budget (live 2026-12-31 19:36 ack-then-5min-silence):
// per-rung bounds stacked past the 120s handle cap (InnerTube worst
// 90s + provision ~40s + exec 45s), so the fallback itself queued
// late. One deadline governs API rung + yt-dlp exec together.
export const PLAY_BUDGET_MS = 75000;
export const API_RUNG_BUDGET_MS = 25000;

// Child RSS cap (low-mem): node sits ~145MB on the 256MB host.
// Round 1 (88MB cap, 200ms poll) still died live 2026-12-31 19:55:
// the PyInstaller child spikes past the cgroup between polls, so
// polling can never save a binary that big. Law now: low-mem NEVER
// spawns the PyInstaller binary (or pip) — InnerTube pure JS, then
// the 3MB yt-dlp zipapp under system python3 (measured peak RSS
// ~72MB; 145+72 < 256), then honest error. Cap 80MB + 50ms poll is
// the backstop for the zipapp child, not the primary defence.
export const CHILD_RSS_LIMIT_MB = 80;
// Provisioning download caps, enforced mid-stream: the zipapp is
// ~3MB (12MB ceiling kept), the standalone binary ~30MB (64MB
// ceiling). Before this, size was checked only after the whole
// body had landed on disk (zipapp) or never above the minimum
// (binary) — a broken/hostile release response filled the disk.
export const YTDLP_ZIPAPP_MAX_BYTES = 12_000_000;
export const YTDLP_BINARY_MAX_BYTES = 64 * 1024 * 1024;

export function ytdlpArgs(target, kind, low = lowMem(), client = null) {
  // Low-mem: smallest adequate stream — a 48-64kbps m4a song is
  // ~1.5MB, not a 130kbps ~4MB buffer riding Baileys encryption.
  const format = kind === 'audio'
    ? (low ? 'bestaudio[ext=m4a][abr<=64]/bestaudio[abr<=96]/bestaudio[ext=m4a]/bestaudio'
      : 'bestaudio[ext=m4a]/bestaudio/best')
    : (low ? 'best[ext=mp4][height<=360]/best[height<=360]/best'
      : 'best[ext=mp4][height<=720]/best[height<=720]/best');
  return ['--no-playlist', '--no-warnings', '--no-cache-dir',
    // tv_embedded measured live 2026-12-31: extracts from the
    // datacenter IP where default/android_vr/mweb/ios all hit
    // LOGIN_REQUIRED or no-format, tv hits DRM.
    ...(client ? ['--extractor-args',
      `youtube:player_client=${client}`] : []),
    '--socket-timeout', '15',
    '--retries', '1', '--extractor-retries', '1', '-f', format,
    '--print', '%(title)s\t%(url)s\t%(duration_string)s',
    '--', target]; // '--' stops user text being read as yt-dlp options
}

// ── Alternative API rung (low-mem .play, no child process) ────────
// YouTube InnerTube search + ANDROID player, plain fetch in-node:
// zero child RSS. Datacenter IPs sometimes get LOGIN_REQUIRED —
// then this throws and the capped yt-dlp rung below takes over.
const INNERTUBE_KEY = 'AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8';
export function youtubeVideoId(target) {
  const t = String(target || '');
  const m = t.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? m[1] : null;
}
export function pickAudioFormat(formats = [], low = lowMem()) {
  const audio = formats.filter(f => f?.url && /^audio\//.test(f.mimeType || ''));
  if (!audio.length) return null;
  const byRate = [...audio].sort((a, b) => (a.bitrate || 0) - (b.bitrate || 0));
  if (low) return byRate.find(f => (f.bitrate || 0) >= 40000) || byRate[0];
  return [...byRate].reverse().find(f => (f.bitrate || 0) <= 160000) || byRate[0];
}
function findVideoRenderers(node, out = [], depth = 0) {
  if (!node || typeof node !== 'object' || depth > 12 || out.length >= 5)
    return out;
  if (node.videoRenderer?.videoId &&
      !out.some(v => v.videoId === node.videoRenderer.videoId))
    out.push(node.videoRenderer);
  for (const v of Object.values(node)) {
    if (Array.isArray(v)) v.forEach(x => findVideoRenderers(x, out, depth + 1));
    else findVideoRenderers(v, out, depth + 1);
    if (out.length >= 5) break;
  }
  return out;
}
export async function innertubeSearch(query, { fetchImpl = fetch,
  limit = 5 } = {}) {
  const res = await fetchImpl(
    `https://www.youtube.com/youtubei/v1/search?key=${INNERTUBE_KEY}`,
    { method: 'POST', signal: AbortSignal.timeout(8000),
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ query: String(query), context: { client:
        { clientName: 'WEB', clientVersion: '2.20241201.00.00' } } }) });
  if (!res.ok) throw new Error('innertube search HTTP ' + res.status);
  return findVideoRenderers(await readBoundedJson(res, INNERTUBE_JSON_MAX)).slice(0, limit).map(h => ({
    id: h.videoId,
    title: h.title?.runs?.map(r => r.text).join('') || 'video',
    duration: h.lengthText?.simpleText || '' }));
}
export function pickVideoFormat(formats = [], low = lowMem()) {
  const muxed = formats.filter(f => f?.url &&
    /^video\//.test(f.mimeType || '') && f.audioQuality);
  const ok = muxed.filter(f => !low || (f.height || 0) <= 360);
  return (ok.length ? ok : muxed)
    .sort((a, b) => (b.height || 0) - (a.height || 0))[0] || null;
}
export async function innertubeAudio(target, opts = {}) {
  return innertubeMedia(target, { ...opts, kind: 'audio' });
}
export async function innertubeMedia(target, { fetchImpl = fetch, low = lowMem(),
  budgetMs = API_RUNG_BUDGET_MS, kind = 'audio' } = {}) {
  const deadline = Date.now() + budgetMs;
  const left = () => deadline - Date.now();
  if (process.env.PEACE_PLAY_API === 'off') throw new Error('api rung off');
  let candidates = [];
  const direct = youtubeVideoId(target);
  if (direct) candidates = [{ videoId: direct, title: '' }];
  else {
    const q = String(target).replace(/^ytsearch\d*:/, '');
    if (/^https?:\/\//.test(q)) throw new Error('not a YouTube target');
    const res = await fetchImpl(
      `https://www.youtube.com/youtubei/v1/search?key=${INNERTUBE_KEY}`,
      { method: 'POST', signal: AbortSignal.timeout(Math.max(1000, Math.min(8000, left()))),
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query: q, context: { client:
          { clientName: 'WEB', clientVersion: '2.20241201.00.00' } } }) });
    if (!res.ok) throw new Error('innertube search HTTP ' + res.status);
    candidates = findVideoRenderers(await readBoundedJson(res, INNERTUBE_JSON_MAX)).map(h => ({
      videoId: h.videoId,
      title: h.title?.runs?.map(r => r.text).join('') || '' }));
    if (!candidates.length) throw new Error('innertube search: no result');
  }
  // Top hit can be login-walled while the next plays (Asake live
  // probe) — walk candidates before surrendering to yt-dlp.
  let lastErr = null;
  for (const { videoId, title } of candidates.slice(0, 3)) {
    if (left() < 1500) throw lastErr || new Error('innertube budget spent');
    try {
      const res = await fetchImpl(
        `https://www.youtube.com/youtubei/v1/player?key=${INNERTUBE_KEY}`,
        { method: 'POST', signal: AbortSignal.timeout(Math.max(1000, Math.min(8000, left()))),
          headers: { 'content-type': 'application/json' },
          // ANDROID_VR verified live 2026-12-31: direct audio URLs,
          // no LOGIN_REQUIRED (ANDROID 400, ANDROID_MUSIC walled).
          body: JSON.stringify({ videoId, contentCheckOk: true,
            racyCheckOk: true, context: { client:
            { clientName: 'ANDROID_VR', clientVersion: '1.60.19',
              deviceMake: 'Oculus', deviceModel: 'Quest 3',
              androidSdkVersion: 32, hl: 'en', gl: 'US' } } }) });
      if (!res.ok) throw new Error('innertube player HTTP ' + res.status);
      const j = await readBoundedJson(res, INNERTUBE_JSON_MAX);
      const status = j.playabilityStatus?.status;
      if (status && status !== 'OK')
        throw new Error('innertube player ' + status);
      const fmt = kind === 'audio'
        ? pickAudioFormat(j.streamingData?.adaptiveFormats, low)
        : pickVideoFormat(j.streamingData?.formats, low);
      if (!fmt) throw new Error('innertube player: no direct ' + kind + ' stream');
      const secs = Number(j.videoDetails?.lengthSeconds || 0);
      return { title: j.videoDetails?.title || title || 'media',
        url: fmt.url, source: 'youtube', durationSecs: secs,
        duration: fmtDuration(secs) };
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('innertube: no playable candidate');
}

export function parseYtdlp(stdout) {
  const line = String(stdout).trim().split('\n').filter(Boolean).pop() || '';
  const [title, url, duration] = line.split('\t');
  if (!url || !/^https?:\/\//.test(url)) throw new Error('no downloadable media found');
  return { title: title || 'media', url, duration: duration || '' };
}

function hostOf(target) {
  try { return new URL(target).hostname.replace(/^www\./, ''); }
  catch { return ''; }
}

export function friendlyYtdlpError(raw, target = '') {
  const text = String(raw || '').trim();
  const low = text.toLowerCase();
  const host = hostOf(target);
  const where = host ? ` (${host})` : '';
  if (/unsupported url/.test(low))
    return `this site${where} is not supported for direct download — try YouTube, TikTok, Instagram, X, Facebook, or a direct media link`;
  if (/cloudflare|turnstile|ddos-guard|captcha|just a moment|checking your browser|http error 403|403:\s*forbidden|unable to download webpage.*403/.test(low))
    return `this site${where} blocked automated access with bot protection or a 403 check — Peace-xmd cannot bypass verification gates`;
  if (/drm protected|video is drm|this video is protected/.test(low))
    return `this media${where} is DRM-protected and cannot be downloaded`;
  if (/sign in to confirm|login required|private video|members-only|cookies from browser|--cookies/.test(low))
    return `this media${where} is private or requires login`;
  if (/not available in your country|geo-?restrict|uploader has not made this video available/.test(low))
    return `this media${where} is region-restricted`;
  if (/enoent|not found/.test(low) && /yt-dlp/.test(low))
    return 'downloader engine could not be provisioned on this host (binary download and pip fallback both failed)';
  if (/no python3|python3.*not found|spawn python/.test(low))
    return 'this host has no python3 for the low-memory downloader and the big downloader binary would OOM-kill the bot — song not fetched, bot stays alive';
  if (/exceeded memory limit/.test(low))
    return 'the downloader hit this host\'s memory limit and was stopped to keep the bot alive — try again, or a shorter song';
  if (/etimedout|timed out|timeout/.test(low))
    return 'download timed out — the source took too long to respond';
  const last = text.split('\n').filter(Boolean).pop() || '';
  const clean = last.replace(/^ERROR:\s*(\[[^\]]+\]\s*[^:]+:\s*)?/i, '').trim();
  return (clean || 'yt-dlp failed').slice(0, 180);
}


// ── Self-provisioning ────────────────────────────────────────────────────
// Hosts like bot-hosting ship no yt-dlp and no install step we control, so
// .play died with "not installed". The bot now provisions its own engine:
// env override -> PATH -> cached binary -> download the official standalone
// binary into a runtime cache dir -> python -m yt_dlp -> pip --target.
// Single-flight; a failed provision cools down instead of hammering.
export function ytdlpAsset(platform = process.platform, arch = process.arch) {
  if (platform === 'win32') return 'yt-dlp.exe';
  if (platform === 'darwin') return 'yt-dlp_macos';
  return arch === 'arm64' ? 'yt-dlp_linux_aarch64' : 'yt-dlp_linux';
}
// Spawn with timeout + stdout cap + child RSS cap (low-mem).
// RSS polled from /proc; past CHILD_RSS_LIMIT_MB the child is
// SIGKILLed and the caller gets an honest error — the alternative
// was the cgroup killing node+child together (bot offline).
export const childRssMb = pid => {
  try {
    const m = fs.readFileSync(`/proc/${pid}/status`, 'utf8')
      .match(/VmRSS:\s*(\d+)\s*kB/);
    return m ? Number(m[1]) / 1024 : null;
  } catch { return null; }
};
const defaultExec = (file, args, opts = {}) => new Promise((resolve, reject) => {
  const env = { ...(opts.env || process.env),
    PYTHONDONTWRITEBYTECODE: '1', MALLOC_ARENA_MAX: '2',
    MALLOC_TRIM_THRESHOLD_: '65536', OMP_NUM_THREADS: '1' };
  let child;
  try { child = spawn(file, args, { env }); }
  catch (e) { return reject(e); }
  let stdout = '', stderr = '', settled = false;
  const cap = 4 * 1024 * 1024;
  const done = (fn, v) => { if (!settled) { settled = true;
    clearTimeout(timer); clearInterval(poller); fn(v); } };
  const timer = setTimeout(() => { child.kill('SIGKILL');
    done(reject, new Error('yt-dlp timed out')); },
    opts.timeout || YTDLP_TIMEOUTS.execMs);
  const rssCap = opts.rssLimitMb ?? (lowMem() ? CHILD_RSS_LIMIT_MB : 0);
  const poller = rssCap ? setInterval(() => {
    const rss = childRssMb(child.pid);
    if (rss && rss > rssCap) { child.kill('SIGKILL');
      done(reject, new Error(
        `yt-dlp exceeded memory limit (${Math.round(rss)}MB > ${rssCap}MB) — stopped to keep the bot alive`)); }
  }, 50) : null;
  poller?.unref?.();
  child.stdout.on('data', d => { stdout += d;
    if (stdout.length > cap) { child.kill('SIGKILL');
      done(reject, new Error('yt-dlp output too large')); } });
  child.stderr.on('data', d => { if (stderr.length < 8192) stderr += d; });
  child.on('error', e => done(reject, e));
  child.on('close', code => code === 0 ? done(resolve, stdout)
    : done(reject, new Error(String(stderr || `yt-dlp exited ${code}`).slice(0, 500))));
});
let provisioned = null; // Promise<spec> single-flight cache
let provisionFailedAt = 0;
export function ensureYtdlp(deps = {}) {
  if (!deps.exec && !deps.fetchImpl && !deps.dir && provisioned) return provisioned;
  const run = provisionYtdlp(deps).catch(err => {
    provisionFailedAt = Date.now();
    if (provisioned === run) provisioned = null;
    throw err;
  });
  if (!deps.exec && !deps.fetchImpl && !deps.dir) provisioned = run;
  return run;
}
async function provisionYtdlp({ exec = defaultExec, fetchImpl = fetch,
  dir = process.env.PEACE_TOOLS_DIR || path.join(os.tmpdir(), 'peace-xmd-tools'),
  platform = process.platform, arch = process.arch, env = process.env,
  low = lowMem() } = {}) {
  const errors = [];
  if (low) return provisionZipapp({ exec, fetchImpl, dir, env, errors });
  const trySpec = async spec => {
    await exec(spec.file, [...spec.prefix, '--version'],
      { timeout: YTDLP_TIMEOUTS.versionMs, env: { ...process.env, ...(spec.env || {}) } });
    return spec;
  };
  if (env.YTDLP_BIN) {
    try { return await trySpec({ file: env.YTDLP_BIN, prefix: [], source: 'env' }); }
    catch (e) { errors.push('env: ' + e.message); }
  }
  try { return await trySpec({ file: 'yt-dlp', prefix: [], source: 'path' }); }
  catch (e) { errors.push('path: ' + e.message); }
  const binName = platform === 'win32' ? 'yt-dlp.exe' : 'yt-dlp';
  const cached = path.join(dir, binName);
  if (fs.existsSync(cached)) {
    try { return await trySpec({ file: cached, prefix: [], source: 'cache' }); }
    catch (e) { errors.push('cache: ' + e.message); }
  }
  // Download the official standalone binary (no python needed).
  try {
    const asset = ytdlpAsset(platform, arch);
    const res = await fetchImpl(
      'https://github.com/yt-dlp/yt-dlp/releases/latest/download/' + asset,
      { redirect: 'follow', signal: AbortSignal.timeout(YTDLP_TIMEOUTS.fetchMs) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    // Stream to disk — buffering the ~30MB binary (twice, via
    // arrayBuffer+Buffer.from) spiked RSS into the 256MB OOM kill.
    fs.mkdirSync(dir, { recursive: true });
    const tmp = cached + '.part';
    let bytes;
    try { bytes = await streamBoundedToFile(res, tmp, YTDLP_BINARY_MAX_BYTES); }
    catch (e) { throw new Error(e.message === 'too-large'
      ? `binary too large (over ${YTDLP_BINARY_MAX_BYTES} bytes)` : e.message); }
    if (bytes < 1_000_000) { fs.rmSync(tmp, { force: true });
      throw new Error('binary too small: ' + bytes); }
    fs.chmodSync(tmp, 0o755);
    fs.renameSync(tmp, cached);
    return await trySpec({ file: cached, prefix: [], source: 'download' });
  } catch (e) { errors.push('download: ' + e.message); }
  // Python module already present? Low-mem skip: two 5s probes on a
  // host with no yt_dlp module is pure .play latency.
  for (const py of lowMem() ? [] : ['python3', 'python']) {
    try { return await trySpec({ file: py, prefix: ['-m', 'yt_dlp'], source: 'python' }); }
    catch (e) { errors.push(py + ': ' + e.message); }
  }
  // pip install into the cache dir, run as module with PYTHONPATH.
  // Low-mem: skip — 180s install on 256MB is ack-then-silence/OOM.
  if (lowMem() && !YTDLP_TIMEOUTS.pipLowMem)
    throw new Error('yt-dlp provisioning failed (low-mem, pip rung skipped) — ' + errors.join(' · ').slice(0, 300));
  try {
    const target = path.join(dir, 'pylib');
    await exec('python3', ['-m', 'pip', 'install', '--quiet', '--target', target, 'yt-dlp'],
      { timeout: 180000 });
    return await trySpec({ file: 'python3', prefix: ['-m', 'yt_dlp'],
      source: 'pip', env: { PYTHONPATH: target } });
  } catch (e) { errors.push('pip: ' + e.message); }
  throw new Error('yt-dlp provisioning failed — ' + errors.join(' · ').slice(0, 300));
}
// Low-mem provisioning: zipapp under system python3 ONLY. The
// standalone PyInstaller binary is banned here — it OOM-killed the
// whole bot twice (19:22, 19:55) faster than any RSS poller reacts.
// No python3 -> honest error, bot alive.
async function provisionZipapp({ exec, fetchImpl, dir, env, errors }) {
  const trySpec = async spec => {
    await exec(spec.file, [...spec.prefix, '--version'],
      { timeout: YTDLP_TIMEOUTS.versionMs, env: { ...process.env } });
    return spec;
  };
  let py = null;
  for (const cand of ['python3', 'python']) {
    try { await exec(cand, ['--version'],
      { timeout: YTDLP_TIMEOUTS.versionMs, env: { ...process.env } });
      py = cand; break;
    } catch (e) { errors.push(cand + ': ' + e.message); }
  }
  if (!py) throw new Error('yt-dlp provisioning failed (low-mem): no python3 on this host — ' +
    errors.join(' · ').slice(0, 200));
  // yt_dlp module already installed? Smallest spawn of all.
  try { return await trySpec({ file: py, prefix: ['-m', 'yt_dlp'], source: 'python' }); }
  catch (e) { errors.push('module: ' + e.message); }
  const zipapp = path.join(dir, 'yt-dlp.zipapp');
  if (fs.existsSync(zipapp)) {
    try { return await trySpec({ file: py, prefix: [zipapp], source: 'zipapp-cache' }); }
    catch (e) { errors.push('zipapp-cache: ' + e.message); }
  }
  try {
    const res = await fetchImpl(
      'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp',
      { redirect: 'follow', signal: AbortSignal.timeout(YTDLP_TIMEOUTS.fetchMs) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    fs.mkdirSync(dir, { recursive: true });
    const tmp = zipapp + '.part';
    let bytes;
    try { bytes = await streamBoundedToFile(res, tmp, YTDLP_ZIPAPP_MAX_BYTES); }
    catch (e) { throw new Error(e.message === 'too-large'
      ? `zipapp too large (over ${YTDLP_ZIPAPP_MAX_BYTES} bytes)` : e.message); }
    if (bytes < 1_000_000) {
      fs.rmSync(tmp, { force: true });
      throw new Error('zipapp size wrong: ' + bytes); }
    fs.renameSync(tmp, zipapp);
    return await trySpec({ file: py, prefix: [zipapp], source: 'zipapp' });
  } catch (e) { errors.push('zipapp: ' + e.message); }
  throw new Error('yt-dlp provisioning failed (low-mem zipapp) — ' +
    errors.join(' · ').slice(0, 300));
}
// Warm the engine at boot so the first .play does not pay the download.
export function prewarmYtdlp() {
  return ensureYtdlp().then(s => { console.log('yt-dlp ready source=' + s.source); return s.source; })
    .catch(e => { console.error('yt-dlp provision fail:', String(e.message || e).slice(0, 200)); return null; });
}
function specRunner(exec, ensure) {
  return async (args, opts = {}) => {
    const spec = await ensure();
    // Provisioning eats the same budget: exec gets what is left of
    // the deadline, not a fresh full timeout after a 40s provision.
    if (opts.deadline) opts = { ...opts,
      timeout: Math.max(3000, opts.deadline - Date.now()) };
    try {
      return await exec(spec.file, [...spec.prefix, ...args],
        { timeout: opts.timeout,
          env: { ...process.env, ...(spec.env || {}) } });
    } catch (err) {
      // Hosts behind a TLS-intercepting proxy / broken CA bundle fail
      // every extraction with CERTIFICATE_VERIFY_FAILED; one retry
      // without cert verification beats a dead .play.
      if (/certificate_verify_failed|certificate verify failed/i.test(err?.message || '')) {
        const retry = [...args];
        const sep = retry.indexOf('--');
        retry.splice(sep >= 0 ? sep : retry.length, 0, '--no-check-certificates');
        return exec(spec.file, [...spec.prefix, ...retry],
          { timeout: opts.timeout,
            env: { ...process.env, ...(spec.env || {}) } });
      }
      throw new Error(friendlyYtdlpError(err?.message || err, args[args.length - 1]));
    }
  };
}

// ── Full-track law (owner live 2027-01-01: 29s songs) ─────────
// Root cause: Deezer's 30s preview was the final rung and got
// accepted whenever YouTube/SoundCloud missed on the host IP.
// Law now: a preview-labelled or <60s result is REJECTED at every
// rung unless the user explicitly asked for a preview, duration is
// verified from source metadata before send, and the ladder leads
// with mp3.pm (owner-named, Devon-proven, direct full MP3s).
export const MIN_FULL_TRACK_SECS = 60;
export function parseDurationSecs(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return Math.round(v);
  const parts = String(v || '').trim().split(':').map(Number);
  if (!parts.length || parts.some(n => !Number.isFinite(n))) return 0;
  return parts.reduce((a, n) => a * 60 + n, 0);
}
export const fmtDuration = secs => secs
  ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}` : '';
export const durationSecsOf = got =>
  Number(got?.durationSecs || 0) || parseDurationSecs(got?.duration);
export function isPreviewResult(got) {
  if (!got) return true;
  if (got.preview || got.source === 'deezer-preview') return true;
  if (/\bpreview\b/i.test(got.title || '')) return true;
  const secs = durationSecsOf(got);
  return secs > 0 && secs < MIN_FULL_TRACK_SECS;
}
export function assertFullTrack(got, { allowPreview = false,
  requireKnown = false } = {}) {
  if (allowPreview) return got;
  const secs = durationSecsOf(got);
  if (isPreviewResult(got))
    throw new Error(`preview/short result rejected (${fmtDuration(secs) || '30s preview'}) — full track only`);
  if (requireKnown && !secs)
    throw new Error('duration unverified — refusing to send a possible preview');
  return got;
}
// One .play job per user, 2 concurrent globally, 8 waiting: a
// group spamming .play must not stack downloads on 256MB.
const playUsers = new Set();
let playRunning = 0;
const playWaiters = [];
export async function withPlaySlot(userKey, fn) {
  const key = String(userKey || 'anon');
  if (playUsers.has(key))
    throw new Error('already fetching a song for you — one at a time');
  if (playRunning >= 2 && playWaiters.length >= 8)
    throw new Error('music queue is full — try again in a moment');
  playUsers.add(key);
  try {
    if (playRunning >= 2)
      await new Promise(r => playWaiters.push(r));
    playRunning++;
    try { return await fn(); }
    finally {
      playRunning--;
      playWaiters.shift()?.();
    }
  } finally { playUsers.delete(key); }
}

// ── Alternative audio rungs (pure JS, zero child RSS) ───────────
// Live 2026-12-31 20:15: InnerTube + default yt-dlp both
// LOGIN_REQUIRED from the host IP, honest error, no song. Measured
// same night: SoundCloud progressive uploads stream direct mp3,
// Deezer previews are 30s. Wrong-song audio is worse than an error,
// so candidates are scored strict: query tokens must cover the
// title, instrumental/cover/karaoke/remix rejected unless asked.
const BAD_VARIANT = /\b(instrumental|karaoke|cover|tribute|remix|edit|sped|slowed|nightcore|8d|reverb|type beat|freestyle)\b/i;
const tokens = s => String(s || '').toLowerCase()
  .replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 1);
export function scoreTrack(query, title, artist = '', secs = 0) {
  if (secs && (secs < 60 || secs > 900)) return -1;
  if (BAD_VARIANT.test(title) && !BAD_VARIANT.test(query)) return -1;
  const q = new Set(tokens(query));
  const t = new Set([...tokens(title), ...tokens(artist)]);
  const hit = [...q].filter(w => t.has(w)).length;
  // Every query token must appear (artist + title): "At The Top"
  // by Umair must never answer "Asake Lonely At The Top".
  if (hit < q.size) return -1;
  return hit * 10 - Math.max(0, t.size - q.size);
}
let scClientId = null;
async function soundcloudClientId(fetchImpl) {
  if (scClientId) return scClientId;
  const home = await fetchImpl('https://soundcloud.com/',
    { signal: AbortSignal.timeout(8000),
      headers: { 'user-agent': 'Mozilla/5.0' } });
  const scripts = [...(await readBoundedText(home, SC_HOME_MAX))
    .matchAll(/src="(https:\/\/a-v2\.sndcdn\.com\/assets\/[^"]+\.js)"/g)]
    .map(m => m[1]);
  for (const s of scripts.slice(-8)) {
    const js = await readBoundedText(await fetchImpl(s,
      { signal: AbortSignal.timeout(8000) }), SC_SCRIPT_MAX);
    const m = js.match(/client_id["']?\s*[:=]\s*["']([a-zA-Z0-9]{32})["']/);
    if (m) return (scClientId = m[1]);
  }
  throw new Error('soundcloud: no client_id');
}
export async function soundcloudAudio(query, { fetchImpl = fetch } = {}) {
  const cid = await soundcloudClientId(fetchImpl);
  const res = await fetchImpl(
    'https://api-v2.soundcloud.com/search/tracks?limit=20&client_id=' +
    cid + '&q=' + encodeURIComponent(query),
    { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error('soundcloud search HTTP ' + res.status);
  const tracks = (await readBoundedJson(res, SC_SEARCH_MAX)).collection || [];
  const ranked = tracks.map(t => ({ t,
    score: scoreTrack(query, t.title, t.user?.username,
      Math.round((t.duration || 0) / 1000)),
    tr: t.media?.transcodings?.find(
      x => x.format?.protocol === 'progressive') }))
    .filter(x => x.score > 0 && x.tr)
    .sort((a, b) => b.score - a.score);
  if (!ranked.length) throw new Error('soundcloud: no scored match');
  const { t, tr } = ranked[0];
  const sres = await fetchImpl(tr.url + '?client_id=' + cid,
    { signal: AbortSignal.timeout(8000) });
  if (!sres.ok) throw new Error('soundcloud stream HTTP ' + sres.status);
  const { url } = await readBoundedJson(sres, 64 * 1024);
  if (!url) throw new Error('soundcloud: no stream url');
  const secs = Math.round((t.duration || 0) / 1000);
  return { title: t.title, url, source: 'soundcloud',
    durationSecs: secs, duration: fmtDuration(secs) };
}
export async function deezerPreview(query, { fetchImpl = fetch } = {}) {
  const res = await fetchImpl('https://api.deezer.com/search?limit=5&q=' +
    encodeURIComponent(query), { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error('deezer HTTP ' + res.status);
  const rows = (await readBoundedJson(res, DEEZER_JSON_MAX)).data || [];
  const hit = rows.map(d => ({ d, score: scoreTrack(query, d.title,
    d.artist?.name, d.duration) }))
    .filter(x => x.score > 0 && x.d.preview)
    .sort((a, b) => b.score - a.score)[0];
  if (!hit) throw new Error('deezer: no scored match');
  // 30s preview, labelled — only ever sent on explicit request
  // (full-track law above); never passed off as the song.
  return { title: `${hit.d.artist?.name || ''} - ${hit.d.title} (30s preview)`,
    url: hit.d.preview, duration: '0:30', durationSecs: 30,
    source: 'deezer-preview', preview: true };
}

// mp3.pm — owner-named lead source (Devon-proven). Search page is
// server-rendered: each item carries author/title/duration and a
// direct full-MP3 download URL. Verified live from this box
// 2027-01-01: "Asake Lonely At The Top" -> 03:10, ~6.3MB direct.
const decodeEntities = s => String(s || '')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const stripTags = s => decodeEntities(String(s || '').replace(/<[^>]+>/g, ' '));
export function parseMp3pm(html, query) {
  const items = [];
  // Host HTML variants: attribute order swaps, extra classes,
  // single quotes, nested spans inside author/title/time, http or
  // protocol-relative download URLs. The exact-shape regex missed
  // every one of those and the rung read as "no match".
  for (const m of String(html || '').matchAll(
    /<li\b([^>]*)>([\s\S]*?)<\/li>/gi)) {
    const attrs = m[1], body = m[2];
    if (!/cplayer-sound-item/.test(attrs)) continue;
    const rawUrl = attrs.match(
      /data-download-url\s*=\s*(?:"([^"]+)"|'([^']+)')/i);
    let url = decodeEntities(rawUrl?.[1] || rawUrl?.[2] || '');
    if (url.startsWith('//')) url = 'https:' + url;
    else if (/^http:\/\//i.test(url)) url = 'https://' + url.slice(7);
    const field = name => stripTags(body.match(new RegExp(
      `cplayer-data-sound-${name}[^>]*>([\\s\\S]*?)<\\/(?:i|b|em|span|a|div)>`, 'i'))?.[1]);
    const author = field('author');
    const title = field('title');
    const secs = parseDurationSecs(field('time'));
    if (!title || !/^https:\/\//.test(url)) continue;
    items.push({ url, author, title, secs,
      score: scoreTrack(query, title, author, secs) });
  }
  const hit = items.filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)[0];
  if (!hit) throw new Error('mp3.pm: no scored full-track match');
  return { title: hit.author ? `${hit.author} - ${hit.title}` : hit.title,
    url: hit.url, source: 'mp3.pm', durationSecs: hit.secs,
    duration: fmtDuration(hit.secs) };
}
const BROWSER_HEADERS = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
  accept: 'text/html,application/xhtml+xml,audio/*,*/*;q=0.8',
  'accept-language': 'en-US,en;q=0.9' };
export async function mp3pmAudio(query, { fetchImpl = fetch } = {}) {
  const res = await fetchImpl('https://mp3.pm/search?q=' +
    encodeURIComponent(query),
    { signal: AbortSignal.timeout(10000), headers: BROWSER_HEADERS });
  if (!res.ok) throw new Error('mp3.pm HTTP ' + res.status);
  const got = parseMp3pm(await readBoundedText(res, MP3PM_HTML_MAX), query);
  // Download liveness: a search hit whose file 403s from the host
  // IP is a rung MISS, not a hit — accepted as a hit it killed the
  // song at mediaguard with every later rung untried (live Asake).
  // Explicit HTTP refusal throws named; a network-level HEAD
  // failure stays tolerated (size unknown, GET may still work),
  // and 405/501 mean HEAD itself is unsupported, not the file.
  try {
    const head = await fetchImpl(got.url, { method: 'HEAD',
      signal: AbortSignal.timeout(6000), headers: BROWSER_HEADERS });
    if (!head.ok && head.status !== 405 && head.status !== 501)
      throw new Error('mp3.pm download HTTP ' + head.status);
    const ct = (head.headers?.get?.('content-type') || '').toLowerCase();
    if (head.ok && /text\/html/.test(ct))
      throw new Error('mp3.pm download sent a web page, not audio');
    const bytes = Number(head.headers?.get?.('content-length') || 0);
    if (bytes > 0) got.sizeBytes = bytes;
  } catch (e) {
    if (/^mp3\.pm download/.test(e.message || '')) throw e;
    /* size unknown, duration already verified */
  }
  return got;
}

export function makeDownloader(run = null, deps = {}) {
  const exec = run || specRunner(deps.exec || defaultExec, deps.ensure || ensureYtdlp);
  const low = deps.low ?? lowMem();
  const fetchImpl = deps.fetchImpl || fetch;
  // Bounded result cache (32 songs / 10min) + source health: a rung
  // that just failed cools down 5min instead of eating every .play
  // budget. Both maps are capped — 256MB host law.
  const cache = new Map();
  const health = new Map();
  const healthy = name => (health.get(name) || 0) < Date.now();
  const markDown = name => {
    if (health.size > 16) health.clear();
    health.set(name, Date.now() + 5 * 60 * 1000);
  };
  return async (target, kind = 'video', opts = {}) => {
    const t0 = Date.now();
    const allowPreview = !!opts.allowPreview;
    const q = String(target).replace(/^ytsearch\d*:/, '');
    const isSearch = !/^https?:\/\//.test(q);
    console.log(`download start kind=${kind} target=${String(target).slice(0, 60)}`);
    const verify = got => kind === 'audio'
      ? assertFullTrack(got, { allowPreview,
          requireKnown: isSearch && !allowPreview }) : got;
    if (kind === 'audio' && isSearch && !allowPreview) {
      const hit = cache.get(q.toLowerCase());
      if (hit && hit.until > Date.now()) return hit.got;
    }
    const remember = got => {
      if (kind === 'audio' && isSearch && !allowPreview) {
        if (cache.size >= 32) cache.delete(cache.keys().next().value);
        cache.set(q.toLowerCase(),
          { got, until: Date.now() + 10 * 60 * 1000 });
      }
      return got;
    };
    // Per-rung miss reasons ride into the final error (live Asake:
    // all-miss read as a generic break, nobody could tell which
    // source refused or why). Bounded, url/id-scrubbed, one line.
    const rungMisses = [];
    const rungMiss = (name, e) => {
      const why = String(e?.message || e || 'missed')
        .replace(/https?:\/\/\S+/g, '[link]')
        .replace(/\b\d{12,}\b/g, '[id]')
        .replace(/\s+/g, ' ').trim().slice(0, 70);
      if (rungMisses.length < 6) rungMisses.push(`${name}: ${why}`);
    };
    // Audio search ladder (full-track law): mp3.pm leads (owner
    // order, direct MP3, no child), then InnerTube (low-mem), then
    // yt-dlp zipapp, then SoundCloud. Deezer preview ONLY when the
    // user explicitly asked for a preview.
    if (kind === 'audio' && isSearch && !healthy('mp3.pm'))
      rungMiss('mp3.pm', new Error('cooling down after a recent refusal'));
    if (kind === 'audio' && isSearch && healthy('mp3.pm')) {
      try {
        const got = verify(await mp3pmAudio(q, { fetchImpl }));
        console.log(`download ok kind=audio via=mp3.pm ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
        return remember(got);
      } catch (e) {
        if (!/no scored/.test(e.message || '')) markDown('mp3.pm');
        rungMiss('mp3.pm', e);
        console.log(`download mp3.pm rung miss (${String(e.message || e).slice(0, 100)})`);
      }
    }
    if (low) {
      try {
        const got = verify(await innertubeMedia(target,
          { fetchImpl, low, kind }));
        console.log(`download ok kind=${kind} via=api ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
        return remember(got);
      } catch (e) {
        rungMiss('YouTube', e);
        console.log(`download api rung miss (${String(e.message || e).slice(0, 100)}) — yt-dlp rung`);
      }
    }
    // yt-dlp clients: tv_embedded first low-mem (measured extracting
    // where default LOGIN_REQUIREDs), default as second client.
    const clients = low ? ['tv_embedded', null] : [null];
    let lastErr = null;
    for (const client of clients) {
      const remaining = PLAY_BUDGET_MS - (Date.now() - t0);
      if (low && remaining < 10000) break;
      console.log(`download rung=ytdlp client=${client || 'default'} elapsed=${Date.now() - t0}ms budgetLeft=${remaining}ms`);
      try {
        const raw = parseYtdlp(await exec(
          ytdlpArgs(target, kind, low, client),
          { timeout: Math.max(5000,
              Math.min(YTDLP_TIMEOUTS.execMs, remaining)),
            deadline: t0 + PLAY_BUDGET_MS }));
        const got = verify({ ...raw, source: 'youtube',
          durationSecs: parseDurationSecs(raw.duration) });
        console.log(`download ok kind=${kind} client=${client || 'default'} ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
        return remember(got);
      } catch (err) { lastErr = err;
        rungMiss('yt-dlp' + (client ? ` ${client}` : ''), err);
        console.log(`download ytdlp client=${client || 'default'} miss (${String(err?.message || err).slice(0, 100)})`); }
    }
    if (kind === 'audio' && isSearch) {
      const rungs = [['soundcloud', soundcloudAudio],
        ...(allowPreview ? [['deezer-preview', deezerPreview]] : [])];
      for (const [name, rung] of rungs) {
        if (Date.now() - t0 > PLAY_BUDGET_MS - 3000) break;
        if (!healthy(name)) { rungMiss(name === 'soundcloud'
          ? 'SoundCloud' : name, new Error('cooling down')); continue; }
        try {
          const got = verify(await rung(q, { fetchImpl }));
          console.log(`download ok kind=audio via=${name} ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
          return remember(got);
        } catch (e) {
          if (!/no scored/.test(e.message || '')) markDown(name);
          rungMiss(name === 'soundcloud' ? 'SoundCloud' : name, e);
          console.log(`download ${name} rung miss (${String(e.message || e).slice(0, 100)})`); }
      }
    }
    console.error(`download fail kind=${kind} ms=${Date.now() - t0}: ${String(lastErr?.message || lastErr).slice(0, 200)}`);
    if (kind === 'audio' && isSearch && !allowPreview)
      throw new Error(`no full track found for "${q.slice(0, 60)}" — ` +
        (rungMisses.length ? rungMisses.join(' · ') + '. ' : '') +
        'I will not send a 29s preview as the song. Try again, or ' +
        '`.play preview ' + q.slice(0, 60) +
        '` if a preview is really what you want.');
    if (kind === 'audio' && isSearch && allowPreview)
      throw new Error(`no track or preview found for "${q.slice(0, 60)}" — ` +
        (rungMisses.length ? rungMisses.join(' · ') : 'every source missed') +
        '. Try again in a bit.');
    throw new Error(friendlyYtdlpError(lastErr?.message || lastErr, target));
  };
}

export function ytdlpSearchArgs(query, limit = 5) {
  return ['--no-playlist', '--no-warnings', '--flat-playlist',
    '--print', '%(id)s\t%(title)s\t%(duration_string)s',
    `ytsearch${Math.min(10, Math.max(1, limit))}:${query}`];
}
export function parseYtdlpSearch(stdout) {
  return String(stdout).trim().split('\n').filter(Boolean).map(line => {
    const [id, title, duration] = line.split('\t');
    return { id, title: title || 'video', duration: duration || '' };
  }).filter(r => /^[\w-]{6,}$/.test(r.id || ''));
}
export function makeSearcher(run = null, deps = {}) {
  const exec = run || specRunner(deps.exec || defaultExec, deps.ensure || ensureYtdlp);
  const low = deps.low ?? lowMem();
  return async (query, limit = 5) => {
    if (low) {
      try {
        const got = await innertubeSearch(query,
          { fetchImpl: deps.fetchImpl || fetch, limit });
        if (got.length) return got;
      } catch (e) {
        console.log('search api rung miss (' +
          String(e.message || e).slice(0, 80) + ') — zipapp rung');
      }
    }
    try {
      return parseYtdlpSearch(await exec(ytdlpSearchArgs(query, limit)));
    } catch (err) {
      throw new Error(friendlyYtdlpError(err?.message || err));
    }
  };
}
