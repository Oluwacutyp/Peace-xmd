// Downloader service — yt-dlp does the real extraction (YouTube, TikTok,
// Instagram, Facebook, X, and ~1000 other sites). Returns a direct media
// URL the WhatsApp adapter streams; nothing is stored on disk.
import { execFile } from 'node:child_process';

export function ytdlpArgs(target, kind) {
  const format = kind === 'audio'
    ? 'bestaudio[ext=m4a]/bestaudio/best'
    : 'best[ext=mp4][height<=720]/best[height<=720]/best';
  return ['--no-playlist', '--no-warnings', '-f', format,
    '--print', '%(title)s\t%(url)s\t%(duration_string)s', target];
}

export function parseYtdlp(stdout) {
  const line = String(stdout).trim().split('\n').filter(Boolean).pop() || '';
  const [title, url, duration] = line.split('\t');
  if (!url || !/^https?:\/\//.test(url)) throw new Error('no downloadable media found');
  return { title: title || 'media', url, duration: duration || '' };
}

export function makeDownloader(run = null) {
  const exec = run || ((args) => new Promise((resolve, reject) => {
    execFile(process.env.YTDLP_BIN || 'yt-dlp', args,
      { timeout: 90000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout, stderr) => err
        ? reject(new Error(String(stderr || err.message).split('\n').filter(Boolean).pop() || 'yt-dlp failed'))
        : resolve(stdout));
  }));
  return async (target, kind = 'video') => parseYtdlp(await exec(ytdlpArgs(target, kind)));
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
        ? reject(new Error(String(stderr || err.message).split('\n').filter(Boolean).pop() || 'yt-dlp failed'))
        : resolve(stdout));
  }));
  return async (query, limit = 5) => parseYtdlpSearch(await exec(ytdlpSearchArgs(query, limit)));
}
