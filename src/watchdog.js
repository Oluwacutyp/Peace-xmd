// Hang guard (owner live 2026-12-31): .list online silenced the whole
// bot. Two causes: (1) presenceSubscribe awaited sequentially with no
// timeout — one Baileys query never resolving blocks forever;
// (2) action replies re-entered the serial send queue from inside a
// queue task (self-deadlock, fixed in whatsapp.js via AsyncLocalStorage).
// Law: no await on the message path is unbounded.
export class TimeoutError extends Error {
  constructor(label, ms) {
    super(`${label || 'operation'} timed out after ${ms}ms`);
    this.name = 'TimeoutError'; this.label = label; this.ms = ms;
  }
}
const NO_FALLBACK = Symbol('no-fallback');
// servercap16: a corrupt bound must never become a 1ms overflow
// timer (Infinity/NaN setTimeout fires immediately, killing the
// guarded operation) or an unbounded wait. Clamp to [1, 10min];
// non-finite falls back to 30s.
export const boundMs = (ms, dflt = 30000) =>
  typeof ms === 'number' && Number.isFinite(ms)
    ? Math.min(600000, Math.max(1, Math.floor(ms))) : dflt;
// withTimeout(promise, ms, {label, fallback}) — fallback (any value,
// incl. null) resolves on timeout; omitted fallback throws TimeoutError.
export function withTimeout(promise, ms, { label = '', fallback = NO_FALLBACK } = {}) {
  const bound = boundMs(ms);
  let timer;
  const timeout = new Promise((resolve, reject) => {
    timer = setTimeout(() => fallback === NO_FALLBACK
      ? reject(new TimeoutError(label, bound)) : resolve(fallback), bound);
    timer.unref?.();
  });
  return Promise.race([Promise.resolve(promise), timeout])
    .finally(() => clearTimeout(timer));
}
// Presence sweep for .listonline: subscribe to everyone IN PARALLEL,
// each bounded, then one short wait for presence.update events.
// Hanging subscribes can never delay the reply past the bound.
export async function collectOnline({ people = [], subscribe, presenceCache,
  subscribeTimeoutMs = 1500, waitMs = 1200 } = {}) {
  // servercap16: corrupt rows crashed the sweep; a huge group fired
  // one parallel presenceSubscribe per id (2000 proven) on a 256MB
  // host. Sanitize rows, cap people/ids, run 16-wide lanes.
  const clean = (Array.isArray(people) ? people : []).slice(0, 1024)
    .filter(p => p && typeof p === 'object')
    .map(p => ({ canonical: typeof p.canonical === 'string'
        ? p.canonical.slice(0, 128) : '',
      allIds: (Array.isArray(p.allIds) ? p.allIds : [p.canonical])
        .filter(id => typeof id === 'string' && id)
        .map(id => id.slice(0, 128)).slice(0, 8) }))
    .filter(p => p.canonical && p.allIds.length);
  const ids = [...new Set(clean.flatMap(p => p.allIds))].slice(0, 2048);
  let next = 0;
  const lane = async () => {
    while (next < ids.length) {
      const id = ids[next++];
      await withTimeout(Promise.resolve().then(() => subscribe(id)),
        boundMs(subscribeTimeoutMs, 1500),
        { label: 'presenceSubscribe', fallback: null }).catch(() => null);
    }
  };
  await Promise.all(Array.from({ length: Math.min(16, ids.length) }, lane));
  const wait = boundMs(waitMs, 1200);
  if (wait > 0 && ids.length)
    await new Promise(r => setTimeout(r, Math.min(wait, 10000)));
  const get = presenceCache && typeof presenceCache.get === 'function'
    ? id => { try { return presenceCache.get(id); } catch { return null; } }
    : () => null;
  return clean.filter(p => p.allIds.some(id =>
    ['available', 'composing', 'recording'].includes(get(id))))
    .map(p => p.canonical);
}
