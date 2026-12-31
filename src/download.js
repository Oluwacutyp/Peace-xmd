// Downloader service — yt-dlp does the real extraction (YouTube, TikTok,
// Instagram, Facebook, X, and ~1000 other sites). Returns a direct media
// URL the WhatsApp adapter streams; nothing is stored on disk.
import { execFile } from 'node:child_process';

export function ytdlpArgs(target, kind) {
  const format = kind === 'audio'
    ? 'bestaudio[ext=m4a]/bestaudio/best'
    : 'best[ext=mp4][height<=720]/best[height<=720]/best';
  return ['--no-playlist', '--no-warnings', '-f', format,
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
    return 'downloader tool (yt-dlp) is not installed on this host';
  if (/etimedout|timed out|timeout/.test(low))
    return 'download timed out — the source took too long to respond';
  const last = text.split('\n').filter(Boolean).pop() || '';
  const clean = last.replace(/^ERROR:\s*(\[[^\]]+\]\s*[^:]+:\s*)?/i, '').trim();
  return (clean || 'yt-dlp failed').slice(0, 180);
}

export function makeDownloader(run = null) {
  const exec = run || ((args) => new Promise((resolve, reject) => {
    execFile(process.env.YTDLP_BIN || 'yt-dlp', args,
      { timeout: 90000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout, stderr) => err
        ? reject(new Error(friendlyYtdlpError(stderr || err.message, args[args.length - 1])))
        : resolve(stdout));
  }));
  return async (target, kind = 'video') => {
    try {
      return parseYtdlp(await exec(ytdlpArgs(target, kind)));
    } catch (err) {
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
export function makeSearcher(run = null) {
  const exec = run || ((args) => new Promise((resolve, reject) => {
    execFile(process.env.YTDLP_BIN || 'yt-dlp', args,
      { timeout: 60000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout, stderr) => err
        ? reject(new Error(friendlyYtdlpError(stderr || err.message)))
        : resolve(stdout));
  }));
  return async (query, limit = 5) => {
    try {
      return parseYtdlpSearch(await exec(ytdlpSearchArgs(query, limit)));
    } catch (err) {
      throw new Error(friendlyYtdlpError(err?.message || err));
    }
  };
}
