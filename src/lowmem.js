// Low-memory profile for 256MB hosts (bot-hosting): auto-detected from
// the cgroup limit, PEACE_LOW_MEM=on|off overrides. Gates yt-dlp
// prewarm, pulse cadence/save frequency, status backlog batch size.
import fs from 'node:fs';

export function cgroupLimitBytes(read = p => fs.readFileSync(p, 'utf8')) {
  for (const p of ['/sys/fs/cgroup/memory.max',
    '/sys/fs/cgroup/memory/memory.limit_in_bytes']) {
    try {
      const v = read(p).trim();
      if (v && v !== 'max') { const n = Number(v); if (n > 0) return n; }
    } catch {}
  }
  return null;
}
export function detectLowMem(env = process.env, limit = cgroupLimitBytes()) {
  const flag = String(env.PEACE_LOW_MEM || 'auto').toLowerCase();
  if (['on', '1', 'true', 'yes'].includes(flag)) return true;
  if (['off', '0', 'false', 'no'].includes(flag)) return false;
  return limit !== null && limit <= 384 * 1024 * 1024;
}
let cached = null;
export const lowMem = () => cached ??= detectLowMem();
export const memLine = (tag = 'mem') => {
  const u = process.memoryUsage();
  return `${tag} rss=${Math.round(u.rss / 1048576)}MB heap=${Math.round(u.heapUsed / 1048576)}/${Math.round(u.heapTotal / 1048576)}MB ext=${Math.round(u.external / 1048576)}MB lowMem=${lowMem()}`;
};
// Timeline sampler: one line a minute so the next OOM has a trail
// (which minute, how fast RSS climbed) instead of a bare exit 137.
export function startMemTimeline(log = console.log, ms = 60000) {
  log(memLine('mem boot'));
  return setInterval(() => log(memLine()), ms).unref?.();
}
