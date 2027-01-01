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
const AUDIUS_JSON_MAX = 1024 * 1024;
const DM_JSON_MAX = 512 * 1024;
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
      title: h.title?.runs?.map(r => r.text).join('') || '',
      channel: h.ownerText?.runs?.map(r => r.text).join('') || '' }));
    if (!candidates.length) throw new Error('innertube search: no result');
    // Wrong-song law: audio search candidates must score against
    // the query (title+channel) — live "Lithe Tore Up" returned
    // Don Toliver's TORE UP as top hit and it was sent as hers.
    if (kind === 'audio') {
      candidates = candidates
        .map(c => ({ ...c, score: scoreTrack(q, c.title, c.channel) }))
        .filter(c => c.score > 0)
        .sort((a, b) => b.score - a.score);
      if (!candidates.length)
        throw noCooldownError('innertube: no scored match');
    }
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
const BAD_VARIANT = /\b(speed\s*up|sped\s*up|instrumental|karaoke|cover|tribute|remix|edit|sped|slowed|nightcore|8d|reverb|type beat|freestyle|mashup|riddim|bootleg|blend|refix|snippet|preview)\b/i;
const tokens = s => String(s || '').toLowerCase()
  .replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 1);
export function scoreTrack(query, title, artist = '', secs = 0) {
  if (secs && (secs < 60 || secs > 900)) return -1;
  if (BAD_VARIANT.test(title) && !BAD_VARIANT.test(query)) return -1;
  // Mashup marker: "Song A x Song B" is not the song.
  if (/\sx\s/i.test(title) && !/\sx\s/i.test(query)) return -1;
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
export function parseMp3pmCandidates(html, query) {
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
  return items.filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(hit => ({ title: hit.author
        ? `${hit.author} - ${hit.title}` : hit.title,
      url: hit.url, source: 'mp3.pm', durationSecs: hit.secs,
      duration: fmtDuration(hit.secs) }));
}
export function parseMp3pm(html, query) {
  const hit = parseMp3pmCandidates(html, query)[0];
  if (!hit) throw noCooldownError('mp3.pm: no scored full-track match');
  return hit;
}
// A 404/no-match is a catalog miss for THIS query, not a source
// refusal: it must never cool the rung down for the next song
// (live: "T.I. Blaze Lose My Mind" 404s on mp3.pm — catalog miss —
// and the old ladder then skipped mp3.pm for 5min for everyone).
export function noCooldownError(message) {
  const e = new Error(message);
  e.noCooldown = true;
  return e;
}
export const isNoCooldown = e => !!e?.noCooldown ||
  /no scored|no match|no results|HTTP 404/i.test(e?.message || '');
// Search variants: punctuation ("T.I.") and feat. tails 404 on
// several catalogs while the plain form hits. Bounded, deduped.
export function searchVariants(query) {
  const q = String(query || '').trim();
  const plain = q.replace(/\([^)]*\)/g, ' ')
    .replace(/\b(feat|ft|featuring)\b.*$/i, ' ')
    .replace(/[^a-zA-Z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  return [...new Set([q, plain].filter(Boolean))].slice(0, 2);
}
const BROWSER_HEADERS = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
  accept: 'text/html,application/xhtml+xml,audio/*,*/*;q=0.8',
  'accept-language': 'en-US,en;q=0.9' };
export async function mp3pmAudio(query, { fetchImpl = fetch } = {}) {
  // Verified from this box 2027-01-01: search 200 + direct file
  // for catalog hits (Lucid Dreams 9.6MB), search 404 = catalog
  // miss (Lose My Mind / Tore Up), download HEAD flaky (connection
  // closes) while GET range answers 206 audio. Law: try query
  // variants on both hosts, walk ranked candidates (a dead first
  // file is not a dead rung), probe by GET range with referer,
  // 404 anywhere is a miss variant — never a cooldown.
  let lastErr = null;
  let sawCandidates = 0;
  for (const variant of searchVariants(query)) {
    for (const host of ['mp3.pm', 'www.mp3.pm']) {
      let res;
      try {
        res = await fetchImpl(`https://${host}/search?q=` +
          encodeURIComponent(variant),
          { signal: AbortSignal.timeout(10000),
            headers: BROWSER_HEADERS });
      } catch (e) { lastErr = e; continue; }
      if (res.status === 404) {
        lastErr = noCooldownError('mp3.pm: no results (404)');
        continue;
      }
      if (!res.ok) {
        lastErr = new Error('mp3.pm HTTP ' + res.status);
        continue;
      }
      const candidates = parseMp3pmCandidates(
        await readBoundedText(res, MP3PM_HTML_MAX), query);
      if (!candidates.length) {
        lastErr = noCooldownError('mp3.pm: no scored full-track match');
        continue;
      }
      sawCandidates += candidates.length;
      for (const got of candidates.slice(0, 4)) {
        try {
          const probe = await fetchImpl(got.url, {
            signal: AbortSignal.timeout(8000),
            headers: { ...BROWSER_HEADERS, range: 'bytes=0-1023',
              referer: `https://${host}/search?q=` +
                encodeURIComponent(variant) } });
          const ct = (probe.headers?.get?.('content-type') || '')
            .toLowerCase();
          if ((probe.ok || probe.status === 206) &&
              !/text\/html/.test(ct)) {
            const range = probe.headers?.get?.('content-range') || '';
            const total = Number(range.split('/')[1] || 0) ||
              Number(probe.headers?.get?.('content-length') || 0);
            if (total > 1024) got.sizeBytes = total;
            try { await probe.body?.cancel?.(); } catch { /* done */ }
            return got;
          }
          lastErr = probe.status === 404
            ? noCooldownError('mp3.pm download HTTP 404')
            : new Error('mp3.pm download HTTP ' + probe.status);
          try { await probe.body?.cancel?.(); } catch { /* done */ }
        } catch (e) { lastErr = e; }
      }
      // Candidates existed here but every file was dead; the
      // other host re-issues fresh download tokens, so keep going.
    }
  }
  if (sawCandidates && lastErr && !isNoCooldown(lastErr))
    throw lastErr;
  throw lastErr || noCooldownError('mp3.pm: no scored full-track match');
}

// Nigerian blog CDN rung (LoadedHitz, WP REST). Verified live
// 2027-01-01: "T.I. Blaze Lose My Mind" — WP search needs the
// title words (full query returns 0), post content carries a
// direct CDN MP3, file 206 range, 4.95MB. Duration is proven
// from the file itself: ID3v2 size + first MPEG frame bitrate
// gives 150s for Lose My Mind (exact), so the full-track gate
// holds without trusting the blog. Other Naija blogs probed
// same day (Naijaloaded/TooXclusive/9jaflaver/Mp3bullet/Fakaza/
// Naijavibes/TrendyHipHop/VistaNaij/LoadedSongs) embed streams
// or wall the server IP — no direct file, not wired.
const MPEG1_L3_KBPS = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128,
  160, 192, 224, 256, 320, 0];
const MPEG2_L3_KBPS = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96,
  112, 128, 144, 160, 0];
export function mp3FrameBitrateKbps(buf) {
  for (let i = 0; i + 4 <= buf.length; i++) {
    if (buf[i] !== 0xff || (buf[i + 1] & 0xe0) !== 0xe0) continue;
    const ver = (buf[i + 1] >> 3) & 3;
    const layer = (buf[i + 1] >> 1) & 3;
    const brIdx = (buf[i + 2] >> 4) & 15;
    if (layer !== 1 || !brIdx || brIdx === 15) continue;
    const table = ver === 3 ? MPEG1_L3_KBPS : MPEG2_L3_KBPS;
    if (table[brIdx]) return table[brIdx];
  }
  return 0;
}
export function id3v2Size(buf) {
  if (buf.length < 10 || buf.slice(0, 3).toString() !== 'ID3')
    return 0;
  return 10 + ((buf[6] & 0x7f) << 21 | (buf[7] & 0x7f) << 14 |
    (buf[8] & 0x7f) << 7 | (buf[9] & 0x7f));
}
async function probeMp3Duration(url, fetchImpl) {
  const head = await fetchImpl(url, {
    signal: AbortSignal.timeout(8000),
    headers: { ...BROWSER_HEADERS, range: 'bytes=0-4095' } });
  if (!head.ok && head.status !== 206)
    throw new Error('naija file HTTP ' + head.status);
  const total = Number((head.headers?.get?.('content-range') || '')
    .split('/')[1] || head.headers?.get?.('content-length') || 0);
  const buf = Buffer.from(await head.arrayBuffer());
  const tag = id3v2Size(buf);
  let kbps = mp3FrameBitrateKbps(buf.subarray(tag));
  if (!kbps && tag > buf.length && total > tag) {
    const frame = await fetchImpl(url, {
      signal: AbortSignal.timeout(8000),
      headers: { ...BROWSER_HEADERS,
        range: `bytes=${tag}-${tag + 4095}` } });
    if (frame.ok || frame.status === 206)
      kbps = mp3FrameBitrateKbps(
        Buffer.from(await frame.arrayBuffer()));
  }
  if (!kbps || !total)
    throw new Error('naija file: duration unverified');
  const secs = Math.round((total - tag) * 8 / (kbps * 1000));
  return { secs, sizeBytes: total };
}
export async function naijaBlogAudio(query,
  { fetchImpl = fetch } = {}) {
  const plain = searchVariants(query).at(-1);
  const words = plain.split(' ');
  const terms = [...new Set([plain,
    words.slice(-3).join(' '), words.slice(-2).join(' ')])]
    .filter(t => t.split(' ').length >= 2);
  let lastErr = null;
  for (const term of terms) {
    let res;
    try {
      res = await fetchImpl('https://loadedhitz.com.ng' +
        '/wp-json/wp/v2/posts?search=' +
        encodeURIComponent(term) +
        '&per_page=5&_fields=title,link,content',
        { signal: AbortSignal.timeout(10000),
          headers: BROWSER_HEADERS });
    } catch (e) { lastErr = e; continue; }
    if (!res.ok) {
      lastErr = new Error('loadedhitz HTTP ' + res.status);
      continue;
    }
    const posts = await readBoundedJson(res, AUDIUS_JSON_MAX)
      .catch(() => []);
    const ranked = (Array.isArray(posts) ? posts : [])
      .map(post => {
        const title = stripTags(post.title?.rendered || '');
        const mp3 = [...String(post.content?.rendered || '')
          .matchAll(/https?:\/\/[^\s"'<>]+\.mp3[^\s"'<>]*/g)]
          .map(m => m[0].replace(/&amp;/g, '&'))[0];
        return { title, mp3,
          score: scoreTrack(query, title, '', 0) };
      })
      .filter(x => x.score > 0 && x.mp3)
      .sort((a, b) => b.score - a.score);
    for (const hit of ranked.slice(0, 3)) {
      try {
        const { secs, sizeBytes } =
          await probeMp3Duration(hit.mp3, fetchImpl);
        if (secs < MIN_FULL_TRACK_SECS || secs > 900)
          throw noCooldownError(
            'loadedhitz: file is ' + fmtDuration(secs) +
            ', not a full track');
        return { title: hit.title, url: hit.mp3,
          source: 'loadedhitz', durationSecs: secs,
          duration: fmtDuration(secs), sizeBytes };
      } catch (e) { lastErr = e; }
    }
    if (ranked.length) break;
  }
  throw lastErr ||
    noCooldownError('loadedhitz: no scored match');
}

// Audius — prominent open catalog, public API, no key, full
// streams from server IPs. Verified live 2027-01-01: "Juice WRLD
// Lucid Dreams" clean 239s hit, stream 206 audio/mpeg 9.6MB;
// Lose My Mind / Tore Up correctly no scored hit (strict scoring
// + variant rejection keeps mashups/riddims out).
export async function audiusAudio(query, { fetchImpl = fetch } = {}) {
  const res = await fetchImpl(
    'https://api.audius.co/v1/tracks/search?query=' +
    encodeURIComponent(query) + '&app_name=PEACE',
    { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error('audius HTTP ' + res.status);
  const rows = (await readBoundedJson(res, AUDIUS_JSON_MAX)).data || [];
  const ranked = rows
    .filter(t => t.is_streamable !== false)
    .map(t => ({ t, score: scoreTrack(query, t.title,
      t.user?.name, Math.round(t.duration || 0)) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score);
  if (!ranked.length)
    throw noCooldownError('audius: no scored match');
  let lastErr = null;
  for (const { t } of ranked.slice(0, 3)) {
    const url = `https://api.audius.co/v1/tracks/${t.id}` +
      '/stream?app_name=PEACE';
    const secs = Math.round(t.duration || 0);
    const got = { title: t.title, url, source: 'audius',
      durationSecs: secs, duration: fmtDuration(secs) };
    try {
      const probe = await fetchImpl(url, {
        signal: AbortSignal.timeout(8000),
        headers: { range: 'bytes=0-1023' } });
      const ct = (probe.headers?.get?.('content-type') || '')
        .toLowerCase();
      try { await probe.body?.cancel?.(); } catch { /* done */ }
      if ((probe.ok || probe.status === 206) &&
          !/text\/html|application\/json/.test(ct)) return got;
      lastErr = new Error('audius stream HTTP ' + probe.status);
    } catch (e) { lastErr = e; }
  }
  throw lastErr || noCooldownError('audius: no scored match');
}

// Mdundo — African catalog, server-rendered search with duration,
// /stream/<id> 302s to a whole MP3. Verified live 2027-01-01
// (search HTML + stream audio/mpeg); strict scoring refuses
// same-title wrong-artist rows.
export async function mdundoAudio(query, { fetchImpl = fetch } = {}) {
  let rows = [];
  for (const variant of searchVariants(query)) {
    const res = await fetchImpl('https://mdundo.com/search?q=' +
      encodeURIComponent(variant),
      { signal: AbortSignal.timeout(10000), headers: BROWSER_HEADERS });
    if (!res.ok) throw new Error('mdundo HTTP ' + res.status);
    const html = await readBoundedText(res, 1024 * 1024);
    rows = [...html.matchAll(
      /mdundo\.com\/dl\/(\d+)[\s\S]{0,800}?song-title">([^<]*)<\/span><span class="song-author">([^<]*)<\/span>[\s\S]{0,300}?song-time[^>]*>([\d:]+)</g)]
      .map(m => ({ id: m[1], title: decodeEntities(m[2]),
        author: decodeEntities(m[3]),
        secs: parseDurationSecs(m[4]) }))
      .map(r => ({ ...r,
        score: scoreTrack(query, r.title, r.author, r.secs) }))
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score);
    if (rows.length) break;
  }
  if (!rows.length)
    throw noCooldownError('mdundo: no scored match');
  const hit = rows[0];
  return { title: `${hit.author} - ${hit.title}`,
    url: `https://mdundo.com/stream/${hit.id}`,
    source: 'mdundo', durationSecs: hit.secs,
    duration: fmtDuration(hit.secs) };
}

// Dailymotion — public search API, official videos, full length.
// Verified live 2027-01-01: "Juice WRLD Lucid Dreams" exact
// 231s, "Olamide Wo" exact 203s; Lose My Mind / Tore Up no exact
// hit (strict scoring refuses the near-misses). Extraction rides
// the existing yt-dlp rung on the video page.
export async function dailymotionSearch(query,
  { fetchImpl = fetch } = {}) {
  const res = await fetchImpl(
    'https://api.dailymotion.com/videos?search=' +
    encodeURIComponent(query) +
    '&fields=id,title,duration&limit=10',
    { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error('dailymotion HTTP ' + res.status);
  const rows = (await readBoundedJson(res, DM_JSON_MAX)).list || [];
  const hit = rows.map(v => ({ v,
      score: scoreTrack(query, v.title, '', v.duration || 0) }))
    .filter(x => x.score > 0 && /^x[\w]+$/.test(x.v.id || ''))
    .sort((a, b) => b.score - a.score)[0];
  if (!hit) throw noCooldownError('dailymotion: no scored match');
  return { id: hit.v.id, title: hit.v.title,
    durationSecs: hit.v.duration || 0,
    url: 'https://www.dailymotion.com/video/' + hit.v.id };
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
      if (rungMisses.length < 8) rungMisses.push(`${name}: ${why}`);
    };
    // Audio search ladder (full-track law, re-measured live
    // 2027-01-01 with Lose My Mind / Lucid Dreams / Tore Up):
    // mp3.pm leads (owner order, direct MP3, no child), Audius
    // (public API full streams), InnerTube (low-mem), SoundCloud
    // (pure JS, before any child spawn), yt-dlp YouTube,
    // Dailymotion official video via yt-dlp. Deezer preview ONLY
    // on explicit request. Cooldown law: 404/no-match catalog
    // misses NEVER cool a rung down — only refusals (403/5xx/
    // network) do, so one unknown song cannot block the next.
    const apiRung = async (name, label, fn) => {
      if (!healthy(name)) {
        rungMiss(label, new Error('cooling down'));
        return null;
      }
      try {
        const got = verify(await fn());
        console.log(`download ok kind=audio via=${name} ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
        return remember(got);
      } catch (e) {
        if (!isNoCooldown(e)) markDown(name);
        rungMiss(label, e);
        console.log(`download ${name} rung miss (${String(e.message || e).slice(0, 100)})`);
        return null;
      }
    };
    if (kind === 'audio' && isSearch) {
      const got = await apiRung('mp3.pm', 'mp3.pm',
        () => mp3pmAudio(q, { fetchImpl }));
      if (got) return got;
      if (Date.now() - t0 < PLAY_BUDGET_MS - 5000) {
        const gotN = await apiRung('loadedhitz', 'LoadedHitz',
          () => naijaBlogAudio(q, { fetchImpl }));
        if (gotN) return gotN;
      }
      if (Date.now() - t0 < PLAY_BUDGET_MS - 5000) {
        const gotM = await apiRung('mdundo', 'Mdundo',
          () => mdundoAudio(q, { fetchImpl }));
        if (gotM) return gotM;
      }
      if (Date.now() - t0 < PLAY_BUDGET_MS - 5000) {
        const got2 = await apiRung('audius', 'Audius',
          () => audiusAudio(q, { fetchImpl }));
        if (got2) return got2;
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
    if (kind === 'audio' && isSearch &&
        Date.now() - t0 < PLAY_BUDGET_MS - 5000) {
      const got = await apiRung('soundcloud', 'SoundCloud',
        () => soundcloudAudio(q, { fetchImpl }));
      if (got) return got;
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
        // Wrong-song law on search: ytsearch top hit can be a
        // same-title different artist (Lithe vs Don Toliver).
        if (kind === 'audio' && isSearch &&
            scoreTrack(q, got.title, '', got.durationSecs) <= 0)
          throw noCooldownError(
            `yt-dlp: top hit "${got.title.slice(0, 50)}" is not the song`);
        console.log(`download ok kind=${kind} client=${client || 'default'} ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
        return remember(got);
      } catch (err) { lastErr = err;
        rungMiss('yt-dlp' + (client ? ` ${client}` : ''), err);
        console.log(`download ytdlp client=${client || 'default'} miss (${String(err?.message || err).slice(0, 100)})`); }
    }
    // Dailymotion: scored official video, extracted by the same
    // yt-dlp child (no YouTube login wall on this host shape).
    if (kind === 'audio' && isSearch && healthy('dailymotion') &&
        PLAY_BUDGET_MS - (Date.now() - t0) > 15000) {
      try {
        const hit = await dailymotionSearch(q, { fetchImpl });
        const remaining = PLAY_BUDGET_MS - (Date.now() - t0);
        const raw = parseYtdlp(await exec(
          ytdlpArgs(hit.url, kind, low, null),
          { timeout: Math.max(5000,
              Math.min(YTDLP_TIMEOUTS.execMs, remaining)),
            deadline: t0 + PLAY_BUDGET_MS }));
        const got = verify({ ...raw, source: 'dailymotion',
          title: raw.title || hit.title,
          durationSecs: parseDurationSecs(raw.duration) ||
            hit.durationSecs });
        console.log(`download ok kind=audio via=dailymotion ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
        return remember(got);
      } catch (e) {
        if (!isNoCooldown(e)) markDown('dailymotion');
        rungMiss('Dailymotion', e);
        console.log(`download dailymotion rung miss (${String(e.message || e).slice(0, 100)})`);
      }
    }
    if (kind === 'audio' && isSearch && allowPreview &&
        Date.now() - t0 < PLAY_BUDGET_MS - 3000) {
      const got = await apiRung('deezer-preview', 'deezer-preview',
        () => deezerPreview(q, { fetchImpl }));
      if (got) return got;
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
