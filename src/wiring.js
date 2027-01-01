// Wiring (owner audit 2026-12-31): cultivation, story and fights feed
// the ONE economy. Before: power() ignored realm/qi, .work ignored
// cultivation, story fx were qi/stones/rep/chaos only, gang treasury
// only moved in gangwar. Now every number shown is applied.
import { syncTreasury } from './coherence.js';
// Cultivation power: realm +8%/realm, stage +1%/stage, qi flat
// +1 per 100 qi (cap +50) — body levels, gear stays combat-only.
export function cultPower(u) {
  const j = u?.jianghu; if (!j) return { mult: 1, flat: 0, realm: 0 };
  const realm = j.realm || 0, stage = j.stage || 1;
  return { mult: 1 + realm * 0.08 + Math.max(0, stage - 1) * 0.01,
    flat: Math.min(50, Math.floor((j.qi || 0) / 100)), realm, stage };
}
export const workMult = u => 1 + (u?.jianghu?.realm || 0) * 0.05;
// Fight loot feeds the gang: 5% tithe to treasury, +rep, territory
// points. Returns {keep, tithe, gang} — keep is what attacker banks.
export function gangTithe(db, fromId, net) {
  const gang = Object.values(db?.gangs || {}).find(g => g.members?.includes(fromId));
  if (!gang || !(net > 0)) return { keep: net, tithe: 0, gang: null };
  const tithe = Math.round(net * 0.05);
  gang.treasury = (gang.treasury || 0) + tithe; syncTreasury(gang);
  gang.rep = (gang.rep || 0) + 1;
  gang.territoryPts = (gang.territoryPts || 0) + 1;
  return { keep: net - tithe, tithe, gang };
}
export const titheNote = (t, fmt) => t.tithe
  ? `🏴 Gang tithe ${fmt(t.tithe)} → *${t.gang.name}* treasury (rep ${t.gang.rep}, territory ${t.gang.territoryPts}pts)` : null;
