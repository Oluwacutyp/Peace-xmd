// Energy economy — one shared truth. Energy is a resource with doors,
// never a wall: every spend surface can (a) act tired at scaled effect,
// (b) burn a connected resource (qi/stones/cores/pill/herbs/wallet feast),
// or (c) recover through rest/cook/sect support. Regen is fast enough to
// matter in a session and the ETA is always shown, never guessed.
import { waitText, doorReply } from './corepack.js';
export const REGEN_MS = 2 * 60000; // 1 energy / 2 min (was 9 — a dead end)
// Corrupt persisted rows must not shrink/inflate the cap, mint feast
// money (negative realm priced a feast below zero), or persist NaN
// energy (servercap20). Finite numbers only, no coercion; realm/stage
// clamp to the real ladders (17 realms, 9 stages).
const fin = (v, d = 0) => typeof v === 'number' && Number.isFinite(v) ? v : d;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const realmOf = j => clamp(Math.floor(fin(j?.realm)), 0, 16);
const stageOf = j => clamp(Math.floor(fin(j?.stage, 1)), 1, 9);
const energyOf = j => clamp(fin(j?.energy), 0, 100000);
export const maxEnergy = j => 100 + realmOf(j) * 20 + (stageOf(j) - 1) * 5
  + Math.max(0, clamp(fin(j?.stats?.vit, 5), 0, 505) - 5) * 2;
export function regenEnergy(j, now = Date.now()) {
  const max = maxEnergy(j), at = fin(now, Date.now());
  j.energy = clamp(energyOf(j), 0, max + 50); // heal corrupt, keep overcap bonus
  if (!Number.isFinite(j.energyAt) || j.energyAt > at) j.energyAt = at;
  if (j.energy >= max) { j.energyAt = at; return j.energy; }
  const ticks = Math.floor((at - (j.energyAt || at)) / REGEN_MS);
  if (ticks > 0) {
    j.energy = Math.min(max, j.energy + ticks);
    j.energyAt = (j.energyAt || at) + ticks * REGEN_MS; // keep the remainder
    if (j.energy >= max) j.energyAt = at;
  }
  return j.energy;
}
export const etaMinutes = (j, need) =>
  Math.max(0, Math.ceil(clamp(fin(need), 0, 10000) - energyOf(j))) * (REGEN_MS / 60000);
// Exact ETA (scenedelta12): etaMinutes ignored the tick remainder —
// 90s into a 2m tick it still promised "~6 min" for a 4m30s wait.
// The clock the player lives under counts the remainder.
export function etaMs(j, need, now = Date.now()) {
  const missing = Math.max(0,
    Math.ceil(clamp(fin(need), 0, 10000) - energyOf(j)));
  if (!missing) return 0;
  const at = fin(now, Date.now());
  const since = Number.isFinite(j?.energyAt) && j.energyAt <= at
    ? (at - j.energyAt) % REGEN_MS : 0;
  return missing * REGEN_MS - since;
}
export const feastPrice = j => 25000 * (1 + realmOf(j));
// Recovery doors available to THIS player right now, priced honestly.
export function recoveryDoors(u, j, need) {
  const doors = [], held = v => clamp(Math.floor(fin(v)), 0, 1e9);
  doors.push({ label: '🛌 Rest & recover', id: '.rest', note: 'rest restores energy + strain relief' });
  if (held(j?.mats?.herbs) >= 2) doors.push({ label: '🍲 Cook spirit stew (+25⚡)', id: '.cook', note: '2 herbs' });
  if (held(j?.cores) >= 1) doors.push({ label: '🔮 Absorb a core (+15⚡)', id: '.raid recover core', note: `${held(j.cores)} cores held` });
  if (held(j?.qi) >= 30) doors.push({ label: '🧘 Burn 30 qi (+15⚡)', id: '.raid recover qi', note: `${held(j.qi)} qi held` });
  if (held(j?.stones) >= 5) doors.push({ label: '🪨 Burn 5 stones (+15⚡)', id: '.raid recover stones', note: `${held(j.stones)} stones held` });
  if (held(j?.pills) >= 1) doors.push({ label: '🧪 Take a pill (+40⚡)', id: '.raid recover pill', note: `${held(j.pills)} pills held` });
  if (fin(u?.wallet, -1) >= feastPrice(j)) doors.push({ label: `🍖 Buy a feast (+50⚡)`, id: '.raid recover feast', note: `₦${feastPrice(j).toLocaleString('en-NG')} from wallet` });
  return doors;
}
// The gate reply: state + ETA + every door that actually works for them.
export function energyGate(u, j, need, action = 'that', now = Date.now()) {
  const doors = recoveryDoors(u, j, need);
  const want = clamp(fin(need), 0, 10000);
  const missing = Math.max(0, Math.ceil(want - energyOf(j)));
  return doorReply(
    `⚡ *Energy ${energyOf(j)}/${maxEnergy(j)}* — ${action} wants ${want}, ` +
    `${missing} more energy. Regen (1/2min) lands it in ` +
    `${waitText(etaMs(j, want, now))}, or recover now:\n` +
    doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.note}`).join('\n') +
    `\nNo wall: tired actions still land at scaled effect where the system allows it.`,
    doors.slice(0, 3).map(d => ({ label: d.label, id: d.id, why: d.note })),
    'Recover energy — applied at once');
}
// Burn a connected resource into energy. Returns {gained, note} or null.
// Nothing is consumed when there is no room to gain (full energy used
// to eat the core/pill/feast money for +0), and corrupt resource or
// wallet shapes refuse unchanged instead of coercing.
export function burnForEnergy(u, j, kind) {
  if (!j || typeof j !== 'object') return null;
  const cap = maxEnergy(j), room = cap - energyOf(j);
  if (room <= 0) return null;
  const add = n => { const g = Math.min(n, room); j.energy = energyOf(j) + g; return g; };
  const has = (v, n) => typeof v === 'number' && Number.isFinite(v) && v >= n;
  if (kind === 'core' && has(j.cores, 1)) { j.cores--; return { gained: add(15), note: '🔮 core absorbed' }; }
  if (kind === 'qi' && has(j.qi, 30)) { j.qi -= 30; return { gained: add(15), note: '🧘 30 qi burned' }; }
  if (kind === 'stones' && has(j.stones, 5)) { j.stones -= 5; return { gained: add(15), note: '🪨 5 stones burned' }; }
  if (kind === 'pill' && has(j.pills, 1)) { j.pills--; return { gained: add(40), note: '🧪 pill taken' }; }
  if (kind === 'feast' && has(u?.wallet, feastPrice(j))) {
    u.wallet -= feastPrice(j); j.food = clamp(fin(j.food), 0, 1e9) + 1;
    return { gained: add(50), note: `🍖 feast eaten (−₦${feastPrice(j).toLocaleString('en-NG')})` };
  }
  return null;
}
// Tired-action scaling: acting below full cost is always allowed;
// effect scales with what you brought, floor 40% so nobody is locked out.
export const tiredScale = (have, need) => {
  const h = clamp(fin(have), 0, 1e9), n = fin(need);
  return n <= 0 || h >= n ? 1 : clamp(0.4 + 0.6 * (h / n), 0.4, 1);
};
