// Baileys logger — console stays readable on small hosts.
// Live 2026-12-31: default pino flooded bot-hosting console with
// SignalError no-sender-key group/status decrypt errors + thumbnail
// warns. Those are recoverable: Baileys sends retry receipts and
// enableAutoSessionRecreation defaults true, so the sender re-keys
// and the next message decrypts; a missing thumbnail lib only loses
// the preview. Downgrade known noise to a rate-limited one-liner
// (with suppressed count), keep real errors loud, never throw.
const NOISE_RE = /failed to decrypt|sender key|failed to obtain extra info|no image processing|failed to process sender key/i;

export const isRecoverableNoise = msg => NOISE_RE.test(String(msg || ''));

export function createWaLogger({ sink = l => console.log(l), now = Date.now,
  windowMs = 60000, level = 'info' } = {}) {
  const order = { trace: 10, debug: 20, info: 30, warn: 40, error: 50, fatal: 60 };
  const min = Object.hasOwn(order, level) ? order[level] : 30;
  const win = Number.isFinite(windowMs)
    ? Math.min(3600000, Math.max(0, windowMs)) : 60000;
  const clip = s => String(s ?? '').slice(0, 500);
  const buckets = new Map(); // noise key -> {last, suppressed}
  const emit = (lvl, args) => {
    try {
      if ((order[lvl] ?? 30) < min) return;
      let obj = null, msg = '';
      for (const a of args) {
        if (typeof a === 'string') msg = a;
        else if (a && typeof a === 'object') obj = a;
      }
      const errMsg = clip(obj?.err?.message || obj?.error?.message || '');
      const text = clip(msg) || errMsg;
      if (isRecoverableNoise(text) || isRecoverableNoise(errMsg)) {
        const key = /decrypt|sender key/i.test(text + errMsg)
          ? 'decrypt' : 'thumbnail';
        const b = buckets.get(key) || { last: 0, suppressed: 0 };
        const rawT = now();
        const t = Number.isFinite(rawT) ? rawT : b.last;
        if (t - b.last < win) { b.suppressed++; buckets.set(key, b); return; }
        const extra = b.suppressed ? ` (${b.suppressed} suppressed)` : '';
        buckets.set(key, { last: t, suppressed: 0 });
        sink(key === 'decrypt'
          ? `🔐 decrypt retry: sender-key/session recovering via retry receipt${extra}`
          : `🖼️ thumbnail skipped (image lib unavailable)${extra}`);
        return;
      }
      const detail = errMsg && errMsg !== text ? `: ${errMsg}` : '';
      sink(`${lvl}: ${text}${detail}`.trim().slice(0, 600));
    } catch { /* logging must never crash the bot */ }
  };
  const logger = {};
  for (const lvl of Object.keys(order)) logger[lvl] = (...a) => emit(lvl, a);
  logger.child = () => logger;
  logger.level = Object.hasOwn(order, level) ? level : 'info';
  return logger;
}
