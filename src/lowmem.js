// Low-memory profile for 256MB hosts (bot-hosting): auto-detected from
// the cgroup limit, PEACE_LOW_MEM=on|off overrides. Gates yt-dlp
// prewarm, pulse cadence/save frequency, status backlog batch size.
import fs from 'node:fs';

export function cgroupLimitBytes(read = p => fs.readFileSync(p, 'utf8')) {
  for (const p of ['/sys/fs/cgroup/memory.max',
    '/sys/fs/cgroup/memory/memory.limit_in_bytes']) {
    try {
      const v = String(read(p) ?? '').trim();
      if (v && v !== 'max') { const n = Number(v);
        if (Number.isSafeInteger(n) && n > 0) return n; }
    } catch {}
  }
  return null;
}
export function detectLowMem(env = process.env, limit = cgroupLimitBytes()) {
  const flag = String(env?.PEACE_LOW_MEM || 'auto').trim().toLowerCase();
  if (['on', '1', 'true', 'yes'].includes(flag)) return true;
  if (['off', '0', 'false', 'no'].includes(flag)) return false;
  return Number.isFinite(limit) && limit > 0 && limit <= 384 * 1024 * 1024;
}
let cached = null;
export const lowMem = () => cached ??= detectLowMem();
export const memLine = (tag = 'mem') => {
  // memoryUsage throws on restricted hosts; timeline must not
  // crash boot there (servercap17, rssMbSafe law).
  const t = String(tag ?? 'mem').slice(0, 40) || 'mem';
  try {
    const u = process.memoryUsage();
    return `${t} rss=${Math.round(u.rss / 1048576)}MB heap=${Math.round(u.heapUsed / 1048576)}/${Math.round(u.heapTotal / 1048576)}MB ext=${Math.round(u.external / 1048576)}MB lowMem=${lowMem()}`;
  } catch { return `${t} rss=unknown lowMem=${lowMem()}`; }
};
// Timeline sampler: one line a minute so the next OOM has a trail
// (which minute, how fast RSS climbed) instead of a bare exit 137.
export function startMemTimeline(log = console.log, ms = 60000) {
  const every = Number.isFinite(ms)
    ? Math.min(3600000, Math.max(1000, ms)) : 60000;
  const safe = () => { try { log(memLine('mem')); } catch {} };
  try { log(memLine('mem boot')); } catch {}
  return setInterval(safe, every).unref?.();
}

// RSS degrade decisions (planning thresholds 350/500/700MB, tune
// from live host): unknown RSS never invented, hysteresis holds
// degrade until below warn so cards do not flap.
export const MEM_THRESHOLDS = { warnMb: 350, criticalMb: 500, hardMb: 700 };
// RSS in MB, or null when unreadable (restricted hosts throw from
// memoryUsage) — unknown is never invented as 0, so memLevel and
// conversionDecision see 'unknown', not a fake healthy reading.
// whatsapp.js imports this from here; it must stay exported.
export function rssMbSafe(read = () => process.memoryUsage().rss) {
  try {
    const n = read();
    return typeof n === 'number' && Number.isFinite(n) && n > 0
      ? Math.round(n / 1048576) : null;
  } catch { return null; }
}
export function memLevel(rssMb, t = MEM_THRESHOLDS) {
  const th = k => Number.isFinite(t?.[k]) && t[k] > 0
    ? t[k] : MEM_THRESHOLDS[k];
  t = { warnMb: th('warnMb'), criticalMb: th('criticalMb'),
    hardMb: th('hardMb') };
  if (rssMb == null || !Number.isFinite(rssMb) || rssMb < 0) return { level: 'unknown', degrade: false, reason: 'rss_unavailable' };
  if (rssMb >= t.hardMb) return { level: 'hard', degrade: true, skipMedia: true, reason: 'rss_hard' };
  if (rssMb >= t.criticalMb) return { level: 'critical', degrade: true, skipMedia: true, reason: 'rss_critical' };
  if (rssMb >= t.warnMb) return { level: 'warn', degrade: false, reason: 'rss_warn' };
  return { level: 'ok', degrade: false, reason: 'rss_ok' };
}
export function nextDegrade(prev, rssMb, t = MEM_THRESHOLDS) {
  const m = memLevel(rssMb, t);
  if (m.level === 'unknown') return prev;
  if (m.degrade) return true;
  return !!(prev && rssMb >= (Number.isFinite(t?.warnMb) && t.warnMb > 0 ? t.warnMb : MEM_THRESHOLDS.warnMb));
}
export function cardFallback({ title, lines, error, degraded } = {}) {
  const why = degraded ? 'low memory' : error ? 'card render failed' : 'card unavailable';
  const safe = (Array.isArray(lines) ? lines : []).map(x => String(x).slice(0, 200)).slice(0, 20);
  return { text: [`${String(title ?? 'Card').slice(0, 80) || 'Card'} (text version — ${why})`, ...safe].join('\n').slice(0, 4000), fallback: true, reason: why };
}
export function boundPayload(payload, { maxBytes = 65536, maxItems = 50 } = {}) {
  maxBytes = Number.isFinite(maxBytes) && maxBytes >= 0 ? maxBytes : 65536;
  maxItems = Number.isFinite(maxItems)
    ? Math.min(10000, Math.max(0, Math.floor(maxItems))) : 50;
  if (payload == null || typeof payload !== 'object') return { ok: false, error: 'payload_not_object' };
  const out = Array.isArray(payload.items)
    ? { ...payload, items: payload.items.slice(0, maxItems), truncated: payload.items.length > maxItems } : payload;
  let bytes; try { bytes = Buffer.byteLength(JSON.stringify(out,
    (k, v) => Buffer.isBuffer(v) || v?.type === 'Buffer' ? { __bufferBytes: v.length ?? v.data?.length ?? 0 } : v))
    + Object.values(out).reduce((a, v) => a + (Buffer.isBuffer(v) ? v.length : 0), 0); }
  catch { return { ok: false, error: 'payload_unserializable' }; }
  if (bytes > maxBytes) return { ok: false, error: 'payload_too_large', bytes, maxBytes };
  return { ok: true, payload: out, bytes };
}
export function vvRevealDecision({ expired, alreadyRevealed, mem } = {}) {
  if (expired) return { reveal: false, reason: 'expired', text: 'This view-once has expired.' };
  if (alreadyRevealed) return { reveal: false, reason: 'already_revealed', text: 'Already revealed.' };
  if (mem?.level === 'hard') return { reveal: false, reason: 'low_memory', text: 'Low memory — try again shortly. Not revealed yet.' };
  return { reveal: true, reason: 'ok' };
}
// Media-conversion bounds: waveform/document/sticker peak estimate
// + cold first-command reserve; defer/degrade never claims done.
export const CONVERSION_LIMITS = {
  waveform: { maxBytes: 25e6, maxSeconds: 600, peakMult: 3, degradeBuckets: 40 },
  document: { maxBytes: 20e6, maxPages: 100, peakMult: 4, degradePages: 20 },
  sticker: { maxBytes: 8e6, maxPixels: 4096 * 4096, peakMult: 6, degradePixels: 512 * 512 },
};
const fin = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
export function estimatePeakMb(kind, input = {}, { cold = false } = {}) {
  const L = Object.hasOwn(CONVERSION_LIMITS, kind)
    ? CONVERSION_LIMITS[kind] : null;
  if (!L || !fin(input.bytes)) return null;
  let mb = input.bytes * L.peakMult / 1e6;
  if (kind === 'sticker' && fin(input.width) && fin(input.height))
    mb = Math.max(mb, input.width * input.height * 8 / 1e6);
  return Math.round(mb + (cold ? 120 : 0));
}
export function conversionDecision(kind, input = {}, ctx = {}) {
  const L = Object.hasOwn(CONVERSION_LIMITS, kind)
    ? CONVERSION_LIMITS[kind] : null;
  if (!L) return { action: 'refuse', reason: 'unknown_kind', message: 'Conversion unavailable for that kind.' };
  if (!fin(input.bytes) || !input.bytes) return { action: 'refuse', reason: 'bad_input', message: 'That file looks empty or unreadable — nothing converted.' };
  if (input.bytes > L.maxBytes) return { action: 'refuse', reason: 'too_large', message: `File too large to convert here (limit ${Math.round(L.maxBytes / 1e6)}MB) — nothing converted.` };
  if (kind === 'waveform' && fin(input.seconds) && input.seconds > L.maxSeconds) return { action: 'refuse', reason: 'too_long', message: 'Audio too long for a waveform here — nothing converted.' };
  if (kind === 'document' && fin(input.pages) && input.pages > L.maxPages) return { action: 'refuse', reason: 'too_many_pages', message: 'Document too long to convert here — nothing converted.' };
  if (kind === 'sticker' && fin(input.width) && fin(input.height) && input.width * input.height > L.maxPixels)
    return { action: 'degrade', reason: 'downscale', targetPixels: L.degradePixels, message: 'Large image — making a smaller sticker instead.' };
  const rss = fin(ctx.rssMb) ? ctx.rssMb : null, peak = estimatePeakMb(kind, input, { cold: !!ctx.cold });
  const degrade = reason => kind === 'waveform'
    ? { action: 'degrade', reason, buckets: L.degradeBuckets, message: 'Memory is tight — sending a simpler waveform.' }
    : kind === 'document'
      ? { action: 'degrade', reason, maxPages: L.degradePages, message: `Memory is tight — converting the first ${L.degradePages} pages only.` }
      : { action: 'degrade', reason, targetPixels: L.degradePixels, message: 'Memory is tight — making a smaller sticker.' };
  if ((ctx.queued ?? 0) >= 4) return { action: 'defer', reason: 'queue_full', message: 'Conversion queue is full — try again in a moment. Nothing converted yet.' };
  if (rss !== null && rss >= 700) return { action: 'defer', reason: 'low_memory', message: 'Low memory right now — conversion deferred, your file is untouched. Try again shortly.' };
  if (rss !== null && peak !== null && rss + peak > 700) return { action: 'defer', reason: 'would_exceed', peakMb: peak, message: 'That conversion would use too much memory right now — deferred, nothing converted yet.' };
  if (rss !== null && rss >= 500) return degrade('low_memory');
  if (rss !== null && rss >= 350 && (ctx.inFlight ?? 0) >= 1) return { action: 'defer', reason: 'busy_low_memory', message: 'Another conversion is running and memory is tight — deferred, nothing converted yet.' };
  if (ctx.cold && rss !== null && rss + 120 > 500) return degrade('first_command_spike');
  return { action: 'allow', reason: 'ok', peakMb: peak, message: null };
}
export function outputBound(kind, out = {}) {
  const caps = { waveform: 2e6, document: 25e6, sticker: 1e6 };
  if (!Object.hasOwn(caps, kind)) return { ok: false, reason: 'unknown_kind' };
  if (!fin(out.bytes)) return { ok: false, reason: 'bad_output' };
  if (out.bytes > caps[kind]) return { ok: false, reason: 'output_too_large', message: 'Converted file came out too large to send — nothing sent.' };
  return { ok: true };
}
