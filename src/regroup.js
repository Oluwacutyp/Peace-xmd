// Regroup + travel — owner rebalance (2027-01-01).
// Timers exist to stop spam/farming, but flat 15/20/120m locks are
// dead design. Instead: a team that just clashed/assassinated must
// REGROUP, escalating 4m -> 5m -> 16m (cap) on rapid repeats, and
// the run home depends on how far the target was and how fast your
// troops move. Crime (heist/rob) keeps forces as first cost: first
// two rapid ops free, then the same ladder. Victims get an
// escalating calm window so one player cannot be farmed.
// Streak decays after 45m idle past ready — calm resets to 4m.
import { locationOf, nodeOf } from './geography.js';
export const REGROUP_LADDER_MIN = [4, 5, 16];
export const CALM_DECAY_MS = 45 * 60e3;
const COMBAT = new Set(['clash', 'joint', 'shoot']);
// servercap25: live-tail law (servercap24 sibling) — finite, future,
// <=31d, no coercion; corrupt tails grant no benefit.
const liveUntil=(v,now=Date.now())=>typeof v==='number'&&Number.isFinite(v)&&v>now&&v<=now+31*864e5?v:null;
const CRIME = new Set(['heist', 'rob']);

// Galaxy region coordinates (km grid) + Nigerian/international vault
// cities on the same grid, Lagos home field at origin-ish.
export const POS = {
  qinghe: [0, 0], bamboo: [90, 60], kaifeng: [240, 140], desert: [520, 260],
  ghost: [380, -220], abyss: [640, -340],
  lagos: [0, 0], ibadan: [110, 70], ph: [430, -60], enugu: [460, 90],
  kano: [620, 520], abuja: [480, 330],
  cotonou: [-90, 10], lome: [-220, 20], banjul: [-1500, 700], accra: [-420, 30],
  kigali: [2400, -500], nairobi: [3300, -250], cairo: [2900, 2600],
  casablanca: [-1800, 3300], joburg: [1700, -3200], london: [-800, 5200],
  dubai: [4800, 2600], newyork: [-7800, 3800],
};
const UNIT_SPEED = { bodyguard: 32, militant: 45, pmc: 68, safecracker: 55, mechpilot: 92, assassin: 124 };
const CAR_SPEED = { camry: 8, benz: 14, range: 18, g63: 22, rolls: 16, bugatti: 42 };
const GEAR_SPEED = { odm: 26, shadow: 14, nichirin: 10, plasma: 6 };

export function troopSpeed(u = {}) {
  let weighted = 0, count = 0;
  for (const [id, q] of Object.entries(u.units || {})) {
    if (!q || !UNIT_SPEED[id]) continue;
    weighted += UNIT_SPEED[id] * q; count += q;
  }
  let speed = count ? weighted / count : 38; // lone operator on foot/bike
  // A fast vanguard pulls the column: best unit present adds pull.
  const best = Math.max(0, ...Object.entries(u.units || {})
    .filter(([, q]) => q > 0).map(([id]) => UNIT_SPEED[id] || 0));
  if (best) speed = speed * 0.7 + best * 0.3;
  for (const [id, q] of Object.entries(u.cars || {}))
    if (q > 0) speed += CAR_SPEED[id] || 0;
  for (const [id, q] of Object.entries(u.items || {}))
    if (q > 0) speed += GEAR_SPEED[id] || 0;
  speed *= 1 + (u.sfLv || 0) * 0.06 + (u.armouryLv || 0) * 0.03;
  if (Object.keys(u.land || {}).length) speed *= 1.1; // forward bases
  return Math.round(Math.min(220, Math.max(24, speed)));
}

// ONE geography: a player's position is their geography node
// (whereami/travel), converted to the km grid; Galaxy region is
// the fallback for players who never travelled. Vault cities map
// to their geography node; international stays on the grid.
const CITY_NODE = { lagos: 'ikoyi', ibadan: 'ibadan', ph: 'ph', enugu: 'enugu', kano: 'kano', abuja: 'abuja' };
const nodeKm = n => [Math.round((n.lon - 3.37) * 110), Math.round((n.lat - 6.51) * 111)];
const posOf = x => {
  if (typeof x === 'string')
    return CITY_NODE[x] ? nodeKm(nodeOf(CITY_NODE[x])) : POS[x] || POS.lagos;
  if (x?.geo?.node || x?.geo?.travel) return nodeKm(locationOf(x).node);
  return POS[x?.jianghu?.region] || POS[x?.region] || POS.qinghe;
};

// Distance attacker base -> target (user or vault city id), and the
// return-run minutes at troop speed. Shown math = applied math:
// travelMin = clamp(round(distanceKm/50 * 60/speed), 0, 10).
export function travelPlan(u, target) {
  const [ax, ay] = posOf(u), [bx, by] = posOf(target);
  const same = ax === bx && ay === by;
  const distanceKm = same ? 12 : Math.round(Math.hypot(bx - ax, by - ay));
  const speed = troopSpeed(u);
  const travelMin = Math.min(10, Math.round((distanceKm / 50) * (60 / speed)));
  return { distanceKm, speed, travelMin,
    text: `🗺️ ${distanceKm}km at ${speed}km/h — return run ${travelMin}m` };
}

const ladderFor = (kind, streak) => {
  if (CRIME.has(kind)) return streak <= 2 ? 0 : REGROUP_LADDER_MIN[Math.min(streak - 3, 2)];
  return REGROUP_LADDER_MIN[Math.min(Math.max(streak - 1, 0), 2)];
};

export function regroupLeft(u, nowMs = Date.now()) {
  const t=liveUntil(u?.regroup?.readyAt,nowMs); return t?t-nowMs:0;
}
export function calmLeft(t, nowMs = Date.now()) {
  const u2=liveUntil(t?.calm?.until,nowMs); return u2?u2-nowMs:0;
}

// Record one hostile op. Returns breakdown for the reply.
export function recordRegroup(u, { kind = 'clash', travelMin = 0, nowMs = Date.now() } = {}) {
  u.regroup ??= { streak: 0, readyAt: 0, lastAt: 0 };
  const r = u.regroup;
  if (typeof r.readyAt==='number'&&Number.isFinite(r.readyAt) && nowMs > r.readyAt + CALM_DECAY_MS) r.streak = 0;
  r.streak += 1; r.lastAt = nowMs; r.kind = kind;
  const ladderMin = ladderFor(kind, r.streak);
  const waitMin = ladderMin === 0 ? 0 : ladderMin + travelMin;
  r.readyAt = waitMin ? nowMs + waitMin * 60e3 : nowMs;
  r.ladderMin = ladderMin; r.travelMin = travelMin; r.waitMin = waitMin;
  return { streak: r.streak, ladderMin, travelMin, waitMin, readyAt: r.readyAt,
    text: waitMin
      ? `🧭 Team regroup ${ladderMin}m${travelMin ? ` + return run ${travelMin}m` : ''} = ${waitMin}m before the next strike (streak ${r.streak}; ladder 4→5→16, calm 45m resets)`
      : `🧭 No regroup yet — forces/heat are the cost (rapid repeat ${r.streak}/2 before the 4→5→16 ladder)` };
}

// Victim calm: escalating protection for the person just hit.
export function recordCalm(t, nowMs = Date.now()) {
  t.calm ??= { streak: 0, until: 0, lastAt: 0 };
  const c = t.calm;
  if (typeof c.until==='number'&&Number.isFinite(c.until) && nowMs > c.until + CALM_DECAY_MS) c.streak = 0;
  c.streak += 1; c.lastAt = nowMs;
  const min = REGROUP_LADDER_MIN[Math.min(c.streak - 1, 2)];
  c.until = nowMs + min * 60e3; c.min = min;
  return { min, streak: c.streak,
    text: `🕊️ ${t.name || 'Target'} calm window ${min}m (hit ${c.streak}× rapid — ladder 4→5→16, cannot be farmed)` };
}

// Exact remaining (scenedelta9): seconds-true under the hour —
// 3m30s reads "3m 30s", never ceil-rounded to "4m". A database
// could print a rounded minute; a clock names the second.
export const waitText = ms => {
  const total = Math.max(1, Math.ceil(ms / 1000));
  const d = Math.floor(total / 86400), h = Math.floor(total % 86400 / 3600),
    m = Math.floor(total % 3600 / 60), s = total % 60;
  if (d >= 2) return `${d}d ${h}h${m ? ` ${m}m` : ''}`;
  const hTotal = Math.floor(total / 3600); // hours stay hours under 48h
  if (hTotal) return `${hTotal}h ${m}m${s ? ` ${s}s` : ''}`;
  if (m) return s ? `${m}m ${s}s` : `${m}m`;
  return `${s}s`;
};
const nextRung = streak =>
  REGROUP_LADDER_MIN[Math.min(Math.max(streak, 0), 2)];

export function regroupRefusal(u, nowMs = Date.now()) {
  const left = regroupLeft(u, nowMs);
  if (!left) return null;
  const r = u.regroup;
  return `🧭 *Team still regrouping* — ${waitText(left)} left before the next strike lands. ` +
    `Why: regroup ${r.ladderMin}m${r.travelMin ? ` + return run ${r.travelMin}m` : ''} after strike ${r.streak} on the 4→5→16 ladder — ` +
    `strike the second it clears and the next wait climbs to ${nextRung(r.streak)}m; ` +
    `stay calm 45m past ready and the ladder resets to 4m. ` +
    `The clock is fixed, so spend it getting stronger:`;
}
export function calmRefusal(t, nowMs = Date.now()) {
  const left = calmLeft(t, nowMs);
  if (!left) return null;
  return `🕊️ *${t.name} is in a calm window* — ${waitText(left)} left after being hit ${t.calm.streak}×. ` +
    `Peace does not let one player be farmed: hit them the second it lifts and their calm climbs to ${nextRung(t.calm.streak)}m (ladder 4→5→16). ` +
    `Hunt someone else meanwhile, or train for the rematch:`;
}
export function regroupStatus(u, nowMs = Date.now()) {
  const left = regroupLeft(u, nowMs);
  return `🧭 Troop speed ${troopSpeed(u)}km/h · regroup ${left ? `${waitText(left)} left (streak ${u.regroup.streak})` : 'ready'} · ladder 4→5→16m + distance run`;
}
