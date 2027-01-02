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
import { waitText } from './corepack.js';
// servercap21: finite-number-or-default, no coercion. A corrupt
// row must never mint (negative-wallet seizure erased the debt),
// persist NaN/Infinity bust state, or hold a permanent tail.
const fin = (v, d = 0) => typeof v === 'number' && Number.isFinite(v) ? v : d;
const money = v => { const n = fin(v); return n > 0 ? Math.min(n, 1e15) : 0; };
const count = v => { const n = fin(v); return n > 0 ? Math.min(Math.floor(n), 1e6) : 0; };
const nowOf = now => { const n = fin(now, NaN); return n > 0 ? n : Date.now(); };
// A live tail/sanction/jail is bounded: the longest real watchlist
// is 14d, so anything past 31d (or Infinity/string) is corrupt.
const liveUntil = (v, now) => { const n = fin(v, NaN);
  return n > now && n <= now + 31 * 864e5 ? n : null; };
const extendUntil = (v, now, ms) =>
  Math.max(liveUntil(v, now) || 0, now + ms);
export const FORCES = [
  { id: 'police', name: '🚔 Police', minHeat: 0 },
  { id: 'efcc', name: '🦅 EFCC', minHeat: 40 },
  { id: 'fbi', name: '🕵️ FBI Joint Task Force', minHeat: 75 },
];
export const forceTier = (heat = 0, stakes = 0) =>
  money(stakes) >= 5_000_000 || fin(heat) >= 75 ? FORCES[2]
    : money(stakes) >= 1_500_000 || fin(heat) >= 40 ? FORCES[1] : FORCES[0];

// --- Bust state: watchlist tail, deposit sanction, jail. ----------
// Stored on the user record so every surface reads one truth.
// Lazy expiry everywhere — no sweeper needed, restart-safe.
export const watchlistOf = (u, now = Date.now()) => {
  const t = nowOf(now);
  return liveUntil(u?.watchlist?.until, t) ? u.watchlist : null;
};
export const sanctionOf = (u, now = Date.now()) => {
  const until = liveUntil(u?.depositSanctionUntil, nowOf(now));
  return until ? { until } : null;
};
export const jailOf = (u, now = Date.now()) => {
  const until = liveUntil(u?.jailUntil, nowOf(now));
  return until ? { until, bail: money(u.jailBail) } : null;
};
export const tailLevel = (u, now = Date.now()) => {
  const t = nowOf(now);
  const w = watchlistOf(u, t);
  if (!w) return 0;
  // Tail cools as expiry nears; strikes keep it hot.
  const daysLeft = (w.until - t) / 864e5;
  return Math.min(3, 1 + (count(w.strikes) > 1 ? 1 : 0) + (daysLeft > 3 ? 1 : 0));
};
// Exact clock (scenedelta12): ceil d/h/m rounded the sentence the
// player lives under — waitText names the remaining second. A bust
// extends prior state, so the scene names the TOTAL remaining on
// each until, never only the slice this bust added.
const fmtDur = ms => waitText(Math.max(0, Math.min(fin(ms), 31 * 864e5)));
const totalLeft = (until, sliceMs, now) => {
  const u = liveUntil(until, now);
  return u ? u - now : sliceMs;
};

// Apply a bust's state. Tier scales everything: police = partial
// seizure, no tail. EFCC = half pocket + deposit sanction. FBI =
// pocket to zero + watchlist + sanction + jail + ICU. Repeat bust
// while watched: strike++, tail extends, sanction lengthens.
export function applyBust(u, { force, stakes = 0, now = Date.now() } = {}) {
  now = nowOf(now); stakes = money(stakes);
  const tier = ['police', 'efcc', 'fbi'].includes(force?.id) ? force.id : 'police';
  const prior = watchlistOf(u, now);
  const strikes = Math.min(99, count(prior?.strikes)) + (tier === 'police' ? 0 : 1);
  const out = { tier, strikes, watchlist: null, sanctionMs: 0, jailMs: 0, icuMs: 0 };
  if (tier !== 'police') {
    const days = tier === 'fbi' ? Math.min(14, 7 + (strikes - 1) * 3) : Math.min(7, 3 + (strikes - 1) * 2);
    u.watchlist = { until: extendUntil(prior?.until, now, days * 864e5),
      strikes, since: fin(prior?.since) > 0 ? prior.since : now,
      force: typeof force.name === 'string' ? force.name.slice(0, 60) : tier };
    out.watchlist = u.watchlist;
    out.sanctionMs = (tier === 'fbi' ? 24 : 12) * 3600e3 * Math.min(3, strikes);
    u.depositSanctionUntil = extendUntil(u.depositSanctionUntil, now, out.sanctionMs);
  }
  if (tier === 'fbi') {
    out.jailMs = 30 * 60000; out.icuMs = 20 * 60000;
    u.jailUntil = extendUntil(u.jailUntil, now, out.jailMs);
    u.jailBail = Math.min(1e12, Math.max(500_000, Math.round(stakes * 0.1)));
    u.icuUntil = extendUntil(u.icuUntil, now, out.icuMs);
    u.injured = 'fbi-bust';
  } else if (tier === 'efcc') {
    out.jailMs = 15 * 60000;
    u.jailUntil = extendUntil(u.jailUntil, now, out.jailMs);
    u.jailBail = Math.min(1e12, Math.max(250_000, Math.round(stakes * 0.08)));
  }
  return out;
}

// Protected-asset ledger: what a bust can NEVER touch, with values,
// so the reply proves the boundary instead of asserting it.
export function protectedLedger(u, fmt, clanVault = 0) {
  const rows = [
    ['🏦 Bank vault', money(u?.bank)], ['🔐 Safe', money(u?.safe)],
    ...(money(clanVault) ? [['🏰 Clan personal vault', money(clanVault)]] : []),
  ].filter(([, v]) => v > 0).map(([k, v]) => `${k} ${fmt(v)}`);
  // Bounded scan: a corrupt 200k-entry bag was walked whole per bust.
  const sum = bag => { let total = 0, seen = 0;
    if (bag && typeof bag === 'object')
      for (const k in bag) { if (++seen > 512) break; total += count(bag[k]); }
    return Math.min(total, 1e9); };
  const troops = sum(u?.units);
  const gear = sum(u?.items);
  const land = sum(u?.land);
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
    `⛔ *DEPOSIT SANCTION ${fmtDur(totalLeft(u.depositSanctionUntil, bust.sanctionMs, now))} left:* the bank door is shut (\`.deposit\` refused). Clan vault still seals — but every sanctioned deposit heats your syndicate. Pocket ${fmt(money(u.wallet))} is exposed meanwhile: spend it, seal it, or lose it.`);
  if (bust.jailMs) lines.push(
    `🚔 *JAIL ${fmtDur(totalLeft(u.jailUntil, bust.jailMs, now))} left* — bail ${fmt(money(u.jailBail))} via \`.court bail\` (an ally can post it: \`.court bail @you\`; syndicate treasury too). Time served decays evidence and heat.`);
  if (bust.icuMs) lines.push(
    `🏥 *ICU ${fmtDur(totalLeft(u.icuUntil, bust.icuMs, now))} left* — discharge \`.hospital treat\` or an ally pays \`.icu visit @you\`.`);
  lines.push(`🛡️ *Protected — NOT touched:* ${protectedLedger(u, fmt)}`);
  return '\n' + lines.join('\n');
}

// Laying low sheds the tail: low-profile travel / regroup /
// safehouse time shave watchlist hours. Called by geography.
export function shedTail(u, hours, now = Date.now()) {
  now = nowOf(now);
  const w = watchlistOf(u, now);
  const shed = fin(hours, NaN);
  if (!w || !(shed > 0) || shed > 24 * 31) return 0;
  w.until -= shed * 3600e3;
  if (w.until <= now) { delete u.watchlist; return shed; }
  return shed;
}

// Shelter the nuke/bunker layer consumes: own bunker item, syndicate
// shield/safehouse, or vault insurance. One truth, every surface.
export function shelterOf(u, gang = null) {
  if (count(u?.items?.bunker) > 0) return { kind: 'bunker', label: '🏰 Own Bunker', cover: 1 };
  if (gang?.safehouse === true) return { kind: 'safehouse', label: '🏠 Syndicate Safehouse', cover: 1 };
  if (liveUntil(gang?.shieldUntil, Date.now())) return { kind: 'shield', label: '🛡️ Syndicate Shield', cover: 1 };
  if (u?.insured === true) return { kind: 'insurance', label: '📑 Vault Insurance', cover: 0.8 };
  return null;
}

// Resolve the forces' response to one crime. Mutates u (wallet, injury,
// arrests/seizures counters, bust state). Returns outcome + lootKeptPct
// so callers credit only what survives. Shown odds = applied odds.
export function resolveForces({ u, heat = 0, stakes = 0, rng = Math.random, fmt = x => '₦' + x, success = false, node = null, crimeState = null, now = Date.now() }) {
  now = nowOf(now);
  heat = Math.max(0, Math.min(100, fin(heat)));
  stakes = money(stakes);
  // Corrupt pocket is untouched, never seized-from: a negative
  // wallet's debt was erased by seizure/fine (mint), NaN/Infinity/
  // string pockets rendered or persisted NaN.
  const pocket = money(u?.wallet);
  const rollOf = () => { let r; try { r = rng(); } catch { r = 1; }
    return typeof r === 'number' && Number.isFinite(r)
      ? Math.max(0, Math.min(1, r)) : 1; };
  const force = forceTier(heat, stakes);
  // Forces are somewhere: station strength, federal offices and
  // jurisdiction move the odds. Shown odds = applied odds.
  const at = node || (u ? locationOf(u).node.id : 'yaba');
  const odds = pursuitOdds({ u, heat, stakes, node: at, crimeState, now });
  const intercept = Math.max(0, Math.min(1, fin(odds.intercept)));
  const pct = Math.round(intercept * 100);
  const watched = watchlistOf(u, now);
  if (rollOf() >= intercept)
    return { outcome: 'clean', force, intercept: pct, lootKeptPct: 100, seized: 0, fine: 0,
      text: `🌫️ ${force.name} response ${pct}%${watched ? ' (tail included)' : ''} — you vanished before they arrived.` };
  const roll = rollOf();
  const seizeAt = heat >= 75 ? 0.45 : heat >= 40 ? 0.3 : 0.15;
  if (roll < seizeAt) { // seized: pocket by tier, bust state applied
    const pctTaken = force.id === 'fbi' ? 1 : force.id === 'efcc' ? 0.5 : 0.15;
    const seized = Math.min(pocket, Math.round(pocket * pctTaken));
    if (seized) u.wallet -= seized;
    u.seizures = count(u.seizures) + 1; u.injury = count(u.injury) + 1;
    const bust = applyBust(u, { force, stakes, now });
    const kase = force.id !== 'police' ? openCase(u, { node: at, stakes, force: force.name, now }) : null;
    if (kase && u.jailBail) kase.bail = Math.max(money(kase.bail), money(u.jailBail));
    return { outcome: 'seized', force, intercept: pct, lootKeptPct: 0, seized, fine: 0, bust,
      heatAfter: Math.floor(heat / 2),
      text: `🚨 *BUSTED by ${force.name}!* Intercept ${pct}%. Pocket cash seized ${fmt(seized)} (${Math.round(pctTaken * 100)}% of pocket${pctTaken === 1 && seized === pocket && pocket > 0 ? ' — stripped to zero' : ''})${success ? ', loot confiscated' : ''}, injury +1${kase ? `, case opened: ${kase.charge}, bail ${fmt(kase.bail)}` : ', case closed — heat halved'}.` +
        bustText(u, bust, fmt, now) };
  }
  if (roll < seizeAt + 0.35) { // arrested: fine + case + bust state
    const fine = Math.min(pocket, Math.max(25_000, Math.round(stakes * 0.1)));
    if (fine) u.wallet -= fine;
    u.arrests = count(u.arrests) + 1; u.injury = count(u.injury) + 1;
    const bust = applyBust(u, { force, stakes, now });
    const kase = openCase(u, { node: at, stakes, force: force.name, now });
    if (u.jailBail) kase.bail = Math.max(money(kase.bail), money(u.jailBail));
    return { outcome: 'arrested', force, intercept: pct, lootKeptPct: 0, seized: 0, fine, bust,
      text: `🚔 *ARRESTED by ${force.name}!* Intercept ${pct}%. Fine ${fmt(fine)}${success ? ', loot confiscated' : ''}, injury +1. Case opened: ${kase.charge}, bail ${fmt(money(kase.bail))}, evidence ${kase.evidence}% — .court.` +
        bustText(u, bust, fmt, now) };
  }
  const fine = Math.min(pocket, Math.round(stakes * 0.03));
  if (fine) u.wallet -= fine;
  return { outcome: 'chased', force, intercept: pct, lootKeptPct: 75, seized: 0, fine,
    text: `🏃 *CHASED by ${force.name} — escaped!* Intercept ${pct}%. Dropped ${fmt(fine)} shaking them${success ? ' and 25% of the loot' : ''}.${watched ? ' The tail saw your face — it stays on you.' : ''}` };
}
