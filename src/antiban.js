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
  const v = String(env.PEACE_ANTIBAN || 'off').toLowerCase();
  return PRESETS[v] ? { enabled: true, preset: PRESETS[v] } : { enabled: false, preset: null };
}
// Gate law: pacing may DELAY a command reply, never DROP it —
// allowed:false returning null in sendReply was total silence for
// .wallet/.menu while the direct-send .play ack still arrived
// (live 2026-12-31 19:04). Delay capped 10s so replies stay live.
export function normalizeGateDecision(d) {
  return { allowed: true, dropped: false,
    delayMs: Math.min(Math.max(0, d?.delayMs || 0), 10000),
    reason: d?.reason };
}
export async function createAntiBanGate({ env = process.env, load = () => import('baileys-antiban') } = {}) {
  const cfg = resolveAntiBanConfig(env);
  let provider = null, fallback = null;
  if (cfg.enabled) {
    try { const mod = await load(); provider = new mod.AntiBan(cfg.preset); }
    catch (e) { fallback = String(e?.message || e); }
  }
  return {
    enabled: !!provider,
    async beforeSend(chat, text = '') {
      if (!provider) return { allowed: true, delayMs: 0, layer: 'in-house' };
      try {
        const d = await provider.beforeSend(chat, String(text).slice(0, 500));
        return { ...normalizeGateDecision(d), layer: ANTIBAN_PKG };
      } catch { return { allowed: true, delayMs: 0, layer: 'in-house' }; }
    },
    afterSend(chat, text = '') { try { provider?.afterSend(chat, String(text).slice(0, 500)); } catch {} },
    onDisconnect(r) { try { provider?.onDisconnect(r); } catch {} },
    onReconnect() { try { provider?.onReconnect(); } catch {} },
    stats() {
      let s = null; try { s = provider?.getStats() || null; } catch {}
      return { layer: provider ? ANTIBAN_PKG : 'in-house', preset: cfg.preset, fallback, provider: s };
    },
  };
}
