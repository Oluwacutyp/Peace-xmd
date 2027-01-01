// Living-world forces — Police -> EFCC -> FBI joint task force.
// Owner law (2027-01-01): no artificial timers on crime. You may heist
// or rob again immediately; what stops you is the world reacting —
// heat draws stronger forces, and every attempt rolls the full ladder:
// clean escape / chased but escaped / arrested / seized. Arrest and
// seizure are consequences (fine, injury, asset seizure, case closed),
// never a lockout timer.
//
// FBI bust (originated beyond the Septorch screenshot, 2027-01-01):
// a bust is not one flat punishment, it is a STATE the world keeps.
// Federal seizure strips POCKET cash only — bank, safe, clan vault,
// land, weapons and troops are protected assets, named with values.
// The tail is the real sentence: a watchlist that pre-positions the
// response (intercept/checkpoint odds move, shown = applied), a
// deposit sanction that closes the bank door but leaves the clan
// vault as a risky loophole, jail that an ally or syndicate treasury
// can bail, ICU that a hospital/ally can discharge. Nothing is a
// flat lock: watched players may still heist — SWAT is simply
// already there. Repeat busts while watched escalate strikes;
// laying low (boat/foot, regroup, safehouse time) sheds the tail.
import { pursuitOdds, openCase, locationOf } from './geography.js';
export const FORCES = [
  { id: 'police', name: '🚔 Police', minHeat: 0 },
  { id: 'efcc', name: '🦅 EFCC', minHeat: 40 },
  { id: 'fbi', name: '🕵️ FBI Joint Task Force', minHeat: 75 },
];
export const forceTier = (heat = 0, stakes = 0) =>
  stakes >= 5_000_000 || heat >= 75 ? FORCES[2]
    : stakes >= 1_500_000 || heat >= 40 ? FORCES[1] : FORCES[0];

// --- Bust state: watchlist tail, deposit sanction, jail. ----------
// Stored on the user record so every surface reads one truth.
// Lazy expiry everywhere — no sweeper needed, restart-safe.
export const watchlistOf = (u, now = Date.now()) =>
  u?.watchlist?.until > now ? u.watchlist : null;
export const sanctionOf = (u, now = Date.now()) =>
  u?.depositSanctionUntil > now ? { until: u.depositSanctionUntil } : null;
export const jailOf = (u, now = Date.now()) =>
  u?.jailUntil > now ? { until: u.jailUntil, bail: u.jailBail || 0 } : null;
export const tailLevel = (u, now = Date.now()) => {
  const w = watchlistOf(u, now);
  if (!w) return 0;
  // Tail cools as expiry nears; strikes keep it hot.
  const daysLeft = (w.until - now) / 864e5;
  return Math.min(3, 1 + (w.strikes > 1 ? 1 : 0) + (daysLeft > 3 ? 1 : 0));
};
const fmtDur = ms => ms >= 864e5 ? `${Math.ceil(ms / 864e5)}d`
  : ms >= 3600e3 ? `${Math.ceil(ms / 3600e3)}h` : `${Math.max(1, Math.ceil(ms / 60000))}m`;

// Apply a bust's state. Tier scales everything: police = partial
// seizure, no tail. EFCC = half pocket + deposit sanction. FBI =
// pocket to zero + watchlist + sanction + jail + ICU. Repeat bust
// while watched: strike++, tail extends, sanction lengthens.
export function applyBust(u, { force, stakes = 0, now = Date.now() } = {}) {
  const tier = force?.id || 'police';
  const prior = watchlistOf(u, now);
  const strikes = (prior?.strikes || 0) + (tier === 'police' ? 0 : 1);
  const out = { tier, strikes, watchlist: null, sanctionMs: 0, jailMs: 0, icuMs: 0 };
  if (tier !== 'police') {
    const days = tier === 'fbi' ? Math.min(14, 7 + (strikes - 1) * 3) : Math.min(7, 3 + (strikes - 1) * 2);
    u.watchlist = { until: Math.max(prior?.until || 0, now + days * 864e5),
      strikes, since: prior?.since || now, force: force.name };
    out.watchlist = u.watchlist;
    out.sanctionMs = (tier === 'fbi' ? 24 : 12) * 3600e3 * Math.min(3, strikes);
    u.depositSanctionUntil = Math.max(u.depositSanctionUntil || 0, now + out.sanctionMs);
  }
  if (tier === 'fbi') {
    out.jailMs = 30 * 60000; out.icuMs = 20 * 60000;
    u.jailUntil = Math.max(u.jailUntil || 0, now + out.jailMs);
    u.jailBail = Math.max(500_000, Math.round(stakes * 0.1));
    u.icuUntil = Math.max(u.icuUntil || 0, now + out.icuMs);
    u.injured = 'fbi-bust';
  } else if (tier === 'efcc') {
    out.jailMs = 15 * 60000;
    u.jailUntil = Math.max(u.jailUntil || 0, now + out.jailMs);
    u.jailBail = Math.max(250_000, Math.round(stakes * 0.08));
  }
  return out;
}

// Protected-asset ledger: what a bust can NEVER touch, with values,
// so the reply proves the boundary instead of asserting it.
export function protectedLedger(u, fmt, clanVault = 0) {
  const rows = [
    ['🏦 Bank vault', u?.bank || 0], ['🔐 Safe', u?.safe || 0],
    ...(clanVault ? [['🏰 Clan personal vault', clanVault]] : []),
  ].filter(([, v]) => v > 0).map(([k, v]) => `${k} ${fmt(v)}`);
  const troops = Object.values(u?.units || {}).reduce((a, q) => a + q, 0);
  const gear = Object.values(u?.items || {}).reduce((a, q) => a + q, 0);
  const land = Object.values(u?.land || {}).reduce((a, q) => a + q, 0);
  if (land) rows.push(`🏠 Land ×${land}`);
  if (gear) rows.push(`🔫 Weapons/gear ×${gear}`);
  if (troops) rows.push(`🪖 Troops ×${troops}`);
  return rows.length ? rows.join(' · ') : 'nothing banked yet — pocket was all you had';
}

export function bustText(u, bust, fmt, now = Date.now()) {
  if (!bust || bust.tier === 'police') return '';
  const lines = [];
  if (bust.watchlist) lines.push(
    `👁️ *WATCHLIST — ${bust.tier === 'fbi' ? 'FBI' : 'EFCC'} SURVEILLANCE ${fmtDur(bust.watchlist.until - now)}* (strike ${bust.strikes}): the tail pre-positions every response — intercept/checkpoint odds rise, flight manifests report you, federal vaults expect you. Heist anyway if you dare: SWAT is already there. Shed it: boat/foot travel, regroup, safehouse time. Full file: \`.court watchlist\``);
  if (bust.sanctionMs) lines.push(
    `⛔ *DEPOSIT SANCTION ${fmtDur(bust.sanctionMs)}:* the bank door is shut (\`.deposit\` refused). Clan vault still seals — but every sanctioned deposit heats your syndicate. Pocket cash is exposed meanwhile: spend it, seal it, or lose it.`);
  if (bust.jailMs) lines.push(
    `🚔 *JAIL ${fmtDur(bust.jailMs)}* — bail ${fmt(u.jailBail)} via \`.court bail\` (an ally can post it: \`.court bail @you\`; syndicate treasury too). Time served decays evidence and heat.`);
  if (bust.icuMs) lines.push(
    `🏥 *ICU ${fmtDur(bust.icuMs)}* — discharge \`.hospital treat\` or an ally pays \`.icu visit @you\`.`);
  lines.push(`🛡️ *Protected — NOT touched:* ${protectedLedger(u, fmt)}`);
  return '\n' + lines.join('\n');
}

// Laying low sheds the tail: low-profile travel / regroup /
// safehouse time shave watchlist hours. Called by geography.
export function shedTail(u, hours, now = Date.now()) {
  const w = watchlistOf(u, now);
  if (!w || hours <= 0) return 0;
  w.until -= hours * 3600e3;
  if (w.until <= now) { delete u.watchlist; return hours; }
  return hours;
}

// Shelter the nuke/bunker layer consumes: own bunker item, syndicate
// shield/safehouse, or vault insurance. One truth, every surface.
export function shelterOf(u, gang = null) {
  if ((u?.items?.bunker || 0) > 0) return { kind: 'bunker', label: '🏰 Own Bunker', cover: 1 };
  if (gang?.safehouse) return { kind: 'safehouse', label: '🏠 Syndicate Safehouse', cover: 1 };
  if (gang?.shieldUntil > Date.now()) return { kind: 'shield', label: '🛡️ Syndicate Shield', cover: 1 };
  if (u?.insured) return { kind: 'insurance', label: '📑 Vault Insurance', cover: 0.8 };
  return null;
}

// Resolve the forces' response to one crime. Mutates u (wallet, injury,
// arrests/seizures counters, bust state). Returns outcome + lootKeptPct
// so callers credit only what survives. Shown odds = applied odds.
export function resolveForces({ u, heat = 0, stakes = 0, rng = Math.random, fmt = x => '₦' + x, success = false, node = null, crimeState = null, now = Date.now() }) {
  const force = forceTier(heat, stakes);
  // Forces are somewhere: station strength, federal offices and
  // jurisdiction move the odds. Shown odds = applied odds.
  const at = node || (u ? locationOf(u).node.id : 'yaba');
  const odds = pursuitOdds({ u, heat, stakes, node: at, crimeState, now });
  const intercept = odds.intercept;
  const pct = odds.pct;
  const watched = watchlistOf(u, now);
  if (rng() >= intercept)
    return { outcome: 'clean', force, intercept: pct, lootKeptPct: 100, seized: 0, fine: 0,
      text: `🌫️ ${force.name} response ${pct}%${watched ? ' (tail included)' : ''} — you vanished before they arrived.` };
  const roll = rng();
  const seizeAt = heat >= 75 ? 0.45 : heat >= 40 ? 0.3 : 0.15;
  if (roll < seizeAt) { // seized: pocket by tier, bust state applied
    const pctTaken = force.id === 'fbi' ? 1 : force.id === 'efcc' ? 0.5 : 0.15;
    const seized = Math.min(u.wallet || 0, Math.round((u.wallet || 0) * pctTaken));
    u.wallet -= seized; u.seizures = (u.seizures || 0) + 1; u.injury = (u.injury || 0) + 1;
    const bust = applyBust(u, { force, stakes, now });
    const kase = force.id !== 'police' ? openCase(u, { node: at, stakes, force: force.name, now }) : null;
    if (kase && u.jailBail) kase.bail = Math.max(kase.bail, u.jailBail);
    return { outcome: 'seized', force, intercept: pct, lootKeptPct: 0, seized, fine: 0, bust,
      heatAfter: Math.floor(heat / 2),
      text: `🚨 *BUSTED by ${force.name}!* Intercept ${pct}%. Pocket cash seized ${fmt(seized)} (${Math.round(pctTaken * 100)}% of pocket${pctTaken === 1 ? ' — stripped to zero' : ''})${success ? ', loot confiscated' : ''}, injury +1${kase ? `, case opened: ${kase.charge}, bail ${fmt(kase.bail)}` : ', case closed — heat halved'}.` +
        bustText(u, bust, fmt, now) };
  }
  if (roll < seizeAt + 0.35) { // arrested: fine + case + bust state
    const fine = Math.min(u.wallet || 0, Math.max(25_000, Math.round(stakes * 0.1)));
    u.wallet -= fine; u.arrests = (u.arrests || 0) + 1; u.injury = (u.injury || 0) + 1;
    const bust = applyBust(u, { force, stakes, now });
    const kase = openCase(u, { node: at, stakes, force: force.name, now });
    if (u.jailBail) kase.bail = Math.max(kase.bail, u.jailBail);
    return { outcome: 'arrested', force, intercept: pct, lootKeptPct: 0, seized: 0, fine, bust,
      text: `🚔 *ARRESTED by ${force.name}!* Intercept ${pct}%. Fine ${fmt(fine)}${success ? ', loot confiscated' : ''}, injury +1. Case opened: ${kase.charge}, bail ${fmt(kase.bail)}, evidence ${kase.evidence}% — .court.` +
        bustText(u, bust, fmt, now) };
  }
  const fine = Math.min(u.wallet || 0, Math.round(stakes * 0.03));
  u.wallet -= fine;
  return { outcome: 'chased', force, intercept: pct, lootKeptPct: 75, seized: 0, fine,
    text: `🏃 *CHASED by ${force.name} — escaped!* Intercept ${pct}%. Dropped ${fmt(fine)} shaking them${success ? ' and 25% of the loot' : ''}.${watched ? ' The tail saw your face — it stays on you.' : ''}` };
}
