// Living-world forces — Police -> EFCC -> FBI joint task force.
// Owner law (2027-01-01): no artificial timers on crime. You may heist
// or rob again immediately; what stops you is the world reacting —
// heat draws stronger forces, and every attempt rolls the full ladder:
// clean escape / chased but escaped / arrested / seized. Arrest and
// seizure are consequences (fine, injury, asset seizure, case closed),
// never a lockout timer.
import { pursuitOdds, openCase, locationOf } from './geography.js';
export const FORCES = [
  { id: 'police', name: '🚔 Police', minHeat: 0 },
  { id: 'efcc', name: '🦅 EFCC', minHeat: 40 },
  { id: 'fbi', name: '🕵️ FBI Joint Task Force', minHeat: 75 },
];
export const forceTier = (heat = 0, stakes = 0) =>
  stakes >= 5_000_000 || heat >= 75 ? FORCES[2]
    : stakes >= 1_500_000 || heat >= 40 ? FORCES[1] : FORCES[0];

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
// arrests/seizures counters). Returns outcome + lootKeptPct so callers
// credit only what survives. Shown odds = applied odds.
export function resolveForces({ u, heat = 0, stakes = 0, rng = Math.random, fmt = x => '₦' + x, success = false, node = null, crimeState = null }) {
  const force = forceTier(heat, stakes);
  // Forces are somewhere: station strength, federal offices and
  // jurisdiction move the odds. Shown odds = applied odds.
  const at = node || (u ? locationOf(u).node.id : 'yaba');
  const odds = pursuitOdds({ u, heat, stakes, node: at, crimeState });
  const intercept = odds.intercept;
  const pct = odds.pct;
  if (rng() >= intercept)
    return { outcome: 'clean', force, intercept: pct, lootKeptPct: 100, seized: 0, fine: 0,
      text: `🌫️ ${force.name} response ${pct}% — you vanished before they arrived.` };
  const roll = rng();
  const seizeAt = heat >= 75 ? 0.45 : heat >= 40 ? 0.3 : 0.15;
  if (roll < seizeAt) { // seized: assets taken, case closed, heat halved
    const seized = Math.min(u.wallet || 0, Math.round((u.wallet || 0) * 0.15));
    u.wallet -= seized; u.seizures = (u.seizures || 0) + 1; u.injury = (u.injury || 0) + 1;
    return { outcome: 'seized', force, intercept: pct, lootKeptPct: 0, seized, fine: 0, heatAfter: Math.floor(heat / 2),
      text: `🚨 *SEIZED by ${force.name}!* Intercept ${pct}%. Assets seized ${fmt(seized)} (15% of wallet)${success ? ', loot confiscated' : ''}, injury +1, case closed — heat halved. No lockout: the world, not a timer, is the cost.` };
  }
  if (roll < seizeAt + 0.35) { // arrested: fine + ICU, loot lost
    const fine = Math.min(u.wallet || 0, Math.max(25_000, Math.round(stakes * 0.1)));
    u.wallet -= fine; u.arrests = (u.arrests || 0) + 1; u.injury = (u.injury || 0) + 1;
    const kase = openCase(u, { node: at, stakes, force: force.name });
    return { outcome: 'arrested', force, intercept: pct, lootKeptPct: 0, seized: 0, fine,
      text: `🚔 *ARRESTED by ${force.name}!* Intercept ${pct}%. Fine ${fmt(fine)}${success ? ', loot confiscated' : ''}, ICU injury +1. Case opened: ${kase.charge}, bail ${fmt(kase.bail)}, evidence ${kase.evidence}% — .court. No lockout; the law is a system, not a timer.` };
  }
  const fine = Math.min(u.wallet || 0, Math.round(stakes * 0.03));
  u.wallet -= fine;
  return { outcome: 'chased', force, intercept: pct, lootKeptPct: 75, seized: 0, fine,
    text: `🏃 *CHASED by ${force.name} — escaped!* Intercept ${pct}%. Dropped ${fmt(fine)} shaking them${success ? ' and 25% of the loot' : ''}.` };
}
