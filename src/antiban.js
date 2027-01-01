// Anti-ban, have-it-all (owner 2026-12-31): in-house SendQueue
// (jitter/composing/reconnect ramp, corepack.js) is ALWAYS the base layer.
// Third-party baileys-antiban is an optional composable rung on top,
// off by default: PEACE_ANTIBAN=on|safe|strict|balanced enables it.
// Supply-chain audit 2026-12-31: baileys-antiban@4.10.0 tarball read
// before install — no install scripts, no hardcoded endpoints except
// opt-in webhook/telegram alert URLs, no creds.json access in send path
// (credsSnapshot is opt-in, never wired here), readable dist + source
// maps. lotusbail / @roxylabss/baileys are credential-stealing clones —
// never install; capability comes from the clean package + our own layer.
export const ANTIBAN_PKG = 'baileys-antiban@4.10.0';
const PRESETS = { on: 'conservative', safe: 'conservative', balanced: 'moderate', strict: 'conservative', moderate: 'moderate', conservative: 'conservative' };
export function resolveAntiBanConfig(env = process.env) {
  // servercap18: PEACE_ANTIBAN=constructor/__proto__ read inherited
  // PRESETS keys and enabled the provider with a function/object
  // preset; null env crashed boot config.
  const raw = env && typeof env === 'object' ? env.PEACE_ANTIBAN : '';
  const v = (typeof raw === 'string' ? raw.slice(0, 32) : '').toLowerCase();
  return Object.hasOwn(PRESETS, v)
    ? { enabled: true, preset: PRESETS[v] }
    : { enabled: false, preset: null };
}
// Gate law: pacing may DELAY a command reply, never DROP it —
// allowed:false returning null in sendReply was total silence for
// .wallet/.menu while the direct-send .play ack still arrived
// (live 2026-12-31 19:04). Delay capped 10s so replies stay live.
export function normalizeGateDecision(d) {
  // servercap18: delayMs 'abc' became NaN (setTimeout NaN fires
  // immediately, pacing law broken); reason echoed unbounded.
  const delay = typeof d?.delayMs === 'number' && Number.isFinite(d.delayMs)
    ? d.delayMs : 0;
  return { allowed: true, dropped: false,
    delayMs: Math.min(Math.max(0, delay), 10000),
    reason: typeof d?.reason === 'string' ? d.reason.slice(0, 120) : undefined };
}
export async function createAntiBanGate({ env = process.env, load = () => import('baileys-antiban') } = {}) {
  const cfg = resolveAntiBanConfig(env);
  let provider = null, fallback = null;
  if (cfg.enabled) {
    try { const mod = await load(); provider = new mod.AntiBan(cfg.preset); }
    catch (e) { fallback = String(e?.message || e).slice(0, 200); }
  }
  return {
    enabled: !!provider,
    async beforeSend(chat, text = '') {
      if (!provider) return { allowed: true, delayMs: 0, layer: 'in-house' };
      try {
        const d = await provider.beforeSend(chat, (typeof text === 'string' ? text.slice(0, 500) : ''));
        return { ...normalizeGateDecision(d), layer: ANTIBAN_PKG };
      } catch { return { allowed: true, delayMs: 0, layer: 'in-house' }; }
    },
    afterSend(chat, text = '') { try { provider?.afterSend(chat, (typeof text === 'string' ? text.slice(0, 500) : '')); } catch {} },
    onDisconnect(r) { try { provider?.onDisconnect(r); } catch {} },
    onReconnect() { try { provider?.onReconnect(); } catch {} },
    stats() {
      let s = null; try { s = provider?.getStats() || null; } catch {}
      return { layer: provider ? ANTIBAN_PKG : 'in-house', preset: cfg.preset, fallback, provider: s };
    },
  };
}
