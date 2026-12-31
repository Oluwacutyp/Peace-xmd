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
// withTimeout(promise, ms, {label, fallback}) — fallback (any value,
// incl. null) resolves on timeout; omitted fallback throws TimeoutError.
export function withTimeout(promise, ms, { label = '', fallback = NO_FALLBACK } = {}) {
  let timer;
  const timeout = new Promise((resolve, reject) => {
    timer = setTimeout(() => fallback === NO_FALLBACK
      ? reject(new TimeoutError(label, ms)) : resolve(fallback), ms);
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
  const ids = [...new Set(people.flatMap(p => p.allIds || [p.canonical]))];
  await Promise.all(ids.map(id =>
    withTimeout(Promise.resolve().then(() => subscribe(id)),
      subscribeTimeoutMs, { label: 'presenceSubscribe', fallback: null })
      .catch(() => null)));
  if (waitMs > 0) await new Promise(r => setTimeout(r, waitMs));
  return people.filter(p => (p.allIds || [p.canonical]).some(id =>
    ['available', 'composing', 'recording'].includes(presenceCache?.get(id))))
    .map(p => p.canonical);
}
