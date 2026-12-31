// Battle reports (owner benchmark 2026-12-31, Septorch Offshore Vault
// Raid): attacker/defender power incl. weapons/vest bonus, rolls, both
// arsenals, loot math with bodyguard block %, unit losses both sides.
// Every number shown is the number applied: losses are deducted from
// real units, blocked % is deducted from real gross loot.
import { cultPower } from './wiring.js';
const num = n => Math.round(n).toLocaleString('en-NG');
export const UNIT_EMOJI = { bodyguard: '🕴️', militant: '🪖', pmc: '🎖️',
  safecracker: '🔓', mechpilot: '🤖', assassin: '🥷' };

// Power split so the report can say "incl. +X from 6W/5V" honestly:
// gear bonus is gear atk/def after the armoury/SF multiplier, same
// multiplier power() applies to the total.
export function powerBreakdown(u, UNITS, findItem) {
  let atk = 10, def = 10, gearAtk = 0, gearDef = 0, weapons = 0, vests = 0;
  for (const [id, q] of Object.entries(u.items || {})) {
    const i = findItem(id); if (!i || !q) continue;
    gearAtk += (i.atk || 0) * q; gearDef += (i.def || 0) * q;
    if (i.cat === 'weapons') weapons += q;
    if (i.cat === 'defence') vests += q;
  }
  for (const [id, q] of Object.entries(u.units || {})) {
    const i = UNITS[id]; if (!i || !q) continue;
    atk += i.atk * q; def += i.def * q;
  }
  const cult = cultPower(u);
  const mult = (1 + (u.armouryLv || 0) * 0.1) * (1 + (u.sfLv || 0) * 0.15) * cult.mult;
  return { atk: Math.ceil((atk + gearAtk) * mult) + cult.flat,
    def: Math.ceil((def + gearDef) * mult) + cult.flat, mult, cult,
    gearAtk: Math.round(gearAtk * mult), gearDef: Math.round(gearDef * mult),
    weapons, vests };
}

export function arsenalLine(users, findItem) {
  const counts = {};
  for (const u of users)
    for (const [id, q] of Object.entries(u.items || {}))
      if (q) counts[id] = (counts[id] || 0) + q;
  const parts = Object.entries(counts)
    .map(([id, q]) => `${findItem(id)?.name || id} x${q}`);
  return parts.length ? parts.join(', ') : 'bare hands — .quicktrade';
}

// Bodyguards block a share of loot; attacker's Safe Crackers cut the
// block. Shown % = applied %.
export function blockMath(attackers, defender) {
  const bg = defender.units?.bodyguard || 0;
  const sc = attackers.reduce((s, u) => s + (u.units?.safecracker || 0), 0);
  const blockPct = Math.min(40, Math.round(bg * 1.25));
  const cutPct = Math.min(blockPct, 15, sc * 3);
  return { blockPct, cutPct, netPct: blockPct - cutPct, bg, sc };
}

// Deduct real unit losses at `rate` of deployed, jittered per type.
// A side that fielded units and lost the exchange always loses >=1.
export function applyLosses(u, rate, rng, UNITS, { minOne = false } = {}) {
  const lost = [];
  for (const [id, q] of Object.entries(u.units || {})) {
    if (!q) continue;
    let n = Math.min(q, Math.round(q * rate * (0.5 + rng())));
    if (n > 0) { u.units[id] = q - n; lost.push([id, n]); }
  }
  if (minOne && !lost.length) {
    const fielded = Object.entries(u.units || {}).filter(([, q]) => q > 0)
      .sort((a, b) => b[1] - a[1])[0];
    if (fielded) { u.units[fielded[0]]--; lost.push([fielded[0], 1]); }
  }
  return lost;
}

export const lossesLine = (lost, UNITS) => lost.length
  ? lost.map(([id, n]) => `${n} ${UNIT_EMOJI[id] || '⚔️'} ${UNITS[id]?.name || id}`).join(', ')
  : 'none';

// Full report. loot: {label, gross, net, block, insured} or null.
// extra: trailing lines (fine, split, record...).
export function battleReport({ title, attackerName, defenderName, atk, def,
  rollA, rollD, arsenalA, arsenalD, loot = null, lossesA, lossesD,
  UNITS, fmt, extra = [] }) {
  const lines = [
    title, '',
    `🪖 *Attacker:* ${attackerName} (ATK Power: *${num(atk.atk)}* _(incl. +${num(atk.gearAtk)} from ${atk.weapons}W/${atk.vests}V)_ | Roll: *${num(rollA)}*)`,
    `🛡️ *Defender:* ${defenderName} (DEF Power: *${num(def.def)}* _(incl. +${num(def.gearDef)} from ${def.weapons}W/${def.vests}V)_ | Roll: *${num(rollD)}*)`,
    '',
    `🚀 *Attacker Arsenal:* ${arsenalA}`,
    `🛡️ *Defender Arsenal:* ${arsenalD}`,
    '',
  ];
  if (loot) {
    const b = loot.block;
    lines.push(`🏝️ *${loot.label}:* *+${fmt(loot.net)}* _(gross ${fmt(loot.gross)} · Bodyguards ${b.blockPct}% blocked${b.cutPct ? `, Safe Crackers -${b.cutPct}%` : ''} → ${b.netPct}% blocked${loot.insured ? ' · insurance cut 80%' : ''})_`);
  }
  lines.push(`💀 *Attacker Losses:* ${lossesLine(lossesA, UNITS)}`);
  lines.push(`💀 *Defender Losses:* ${lossesLine(lossesD, UNITS)}`);
  lines.push(...extra);
  return lines.join('\n');
}
