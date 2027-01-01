// Downloader service — yt-dlp does the real extraction (YouTube, TikTok,
// Instagram, Facebook, X, and ~1000 other sites). Returns a direct media
// URL the WhatsApp adapter streams; nothing is stored on disk.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { lowMem } from './lowmem.js';
// Bounded for the 256MB host: version probes, binary fetch and
// extraction each capped; pip rung (180s + RSS spike) never runs
// low-mem — .play ack-then-nothing for 3min was this ladder.
export const YTDLP_TIMEOUTS = { versionMs: 5000, fetchMs: 30000,
  execMs: 45000, pipLowMem: false };

export function ytdlpArgs(target, kind) {
  const format = kind === 'audio'
    ? 'bestaudio[ext=m4a]/bestaudio/best'
    : 'best[ext=mp4][height<=720]/best[height<=720]/best';
  return ['--no-playlist', '--no-warnings', '--socket-timeout', '15',
    '--retries', '1', '--extractor-retries', '1', '-f', format,
    '--print', '%(title)s\t%(url)s\t%(duration_string)s',
    '--', target]; // '--' stops user text being read as yt-dlp options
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
const defaultExec = (file, args, opts = {}) => new Promise((resolve, reject) => {
  execFile(file, args, { timeout: opts.timeout || YTDLP_TIMEOUTS.execMs,
    maxBuffer: 4 * 1024 * 1024, env: opts.env || process.env },
    (err, stdout, stderr) => err
      ? reject(new Error(String(stderr || err.message || err).slice(0, 500)))
      : resolve(stdout));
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
  platform = process.platform, arch = process.arch, env = process.env } = {}) {
  const errors = [];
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
    let bytes = 0;
    const out = fs.createWriteStream(tmp);
    try {
      if (res.body) for await (const chunk of res.body) { bytes += chunk.length;
        if (!out.write(chunk)) await new Promise(r => out.once('drain', r)); }
      else { const buf = Buffer.from(await res.arrayBuffer()); bytes = buf.length; out.write(buf); }
      await new Promise((resolve, reject) => out.end(err => err ? reject(err) : resolve()));
    } catch (e) { out.destroy(); fs.rmSync(tmp, { force: true }); throw e; }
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
// Warm the engine at boot so the first .play does not pay the download.
export function prewarmYtdlp() {
  return ensureYtdlp().then(s => { console.log('yt-dlp ready source=' + s.source); return s.source; })
    .catch(e => { console.error('yt-dlp provision fail:', String(e.message || e).slice(0, 200)); return null; });
}
function specRunner(exec, ensure) {
  return async args => {
    const spec = await ensure();
    try {
      return await exec(spec.file, [...spec.prefix, ...args],
        { env: { ...process.env, ...(spec.env || {}) } });
    } catch (err) {
      // Hosts behind a TLS-intercepting proxy / broken CA bundle fail
      // every extraction with CERTIFICATE_VERIFY_FAILED; one retry
      // without cert verification beats a dead .play.
      if (/certificate_verify_failed|certificate verify failed/i.test(err?.message || '')) {
        const retry = [...args];
        const sep = retry.indexOf('--');
        retry.splice(sep >= 0 ? sep : retry.length, 0, '--no-check-certificates');
        return exec(spec.file, [...spec.prefix, ...retry],
          { env: { ...process.env, ...(spec.env || {}) } });
      }
      throw new Error(friendlyYtdlpError(err?.message || err, args[args.length - 1]));
    }
  };
}

export function makeDownloader(run = null, deps = {}) {
  const exec = run || specRunner(deps.exec || defaultExec, deps.ensure || ensureYtdlp);
  return async (target, kind = 'video') => {
    const t0 = Date.now();
    console.log(`download start kind=${kind} target=${String(target).slice(0, 60)}`);
    try {
      const got = parseYtdlp(await exec(ytdlpArgs(target, kind)));
      console.log(`download ok kind=${kind} ms=${Date.now() - t0} title=${got.title.slice(0, 60)}`);
      return got;
    } catch (err) {
      console.error(`download fail kind=${kind} ms=${Date.now() - t0}: ${String(err?.message || err).slice(0, 200)}`);
      throw new Error(friendlyYtdlpError(err?.message || err, target));
    }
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
  return async (query, limit = 5) => {
    try {
      return parseYtdlpSearch(await exec(ytdlpSearchArgs(query, limit)));
    } catch (err) {
      throw new Error(friendlyYtdlpError(err?.message || err));
    }
  };
}
