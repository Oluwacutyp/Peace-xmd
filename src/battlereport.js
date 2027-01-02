// Battle reports (owner benchmark 2026-12-31, Septorch Offshore Vault
// Raid): attacker/defender power incl. weapons/vest bonus, rolls, both
// arsenals, loot math with bodyguard block %, unit losses both sides.
// Every number shown is the number applied: losses are deducted from
// real units, blocked % is deducted from real gross loot.
import { cultPower } from './wiring.js';
const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (v, cap) => [...String(v ?? '').replace(BAD, '')
  .replace(/\s+/g, ' ').trim()].slice(0, cap).join('');
const qty = v => { const x = Number(v);
  return Number.isFinite(x) && x > 0 ? Math.min(Math.floor(x), 1e9) : 0; };
const fin = v => { const x = Number(v);
  return Number.isFinite(x) ? Math.max(0, Math.min(x, 1e15)) : 0; };
const num = n => Math.round(fin(n)).toLocaleString('en-NG');
const obj = v => v && typeof v === 'object' ? v : {};
const entries = v => Object.entries(obj(v)).slice(0, 200);
export const UNIT_EMOJI = { bodyguard: '🕴️', militant: '🪖', pmc: '🎖️',
  safecracker: '🔓', mechpilot: '🤖', assassin: '🥷' };

// Power split so the report can say "incl. +X from 6W/5V" honestly:
// gear bonus is gear atk/def after the armoury/SF multiplier, same
// multiplier power() applies to the total.
export function powerBreakdown(uIn, UNITS, findItem) {
  const u = obj(uIn), units = obj(UNITS);
  const find = typeof findItem === 'function' ? findItem : () => null;
  let atk = 10, def = 10, gearAtk = 0, gearDef = 0, weapons = 0, vests = 0;
  for (const [id, qRaw] of entries(u.items)) {
    const q = qty(qRaw); if (!q) continue;
    const i = find(id); if (!i) continue;
    gearAtk += fin(i.atk) * q; gearDef += fin(i.def) * q;
    if (i.cat === 'weapons') weapons += q;
    if (i.cat === 'defence') vests += q;
  }
  for (const [id, qRaw] of entries(u.units)) {
    const q = qty(qRaw); if (!q) continue;
    const i = Object.hasOwn(units, id) ? units[id] : null; if (!i) continue;
    atk += fin(i.atk) * q; def += fin(i.def) * q;
  }
  const cultRaw = obj(cultPower(u));
  const cult = { ...cultRaw, mult: fin(cultRaw.mult) || 1, flat: fin(cultRaw.flat) };
  const mult = (1 + Math.min(qty(u.armouryLv), 100) * 0.1)
    * (1 + Math.min(qty(u.sfLv), 100) * 0.15) * cult.mult;
  return { atk: Math.ceil((atk + gearAtk) * mult) + cult.flat,
    def: Math.ceil((def + gearDef) * mult) + cult.flat, mult, cult,
    gearAtk: Math.round(gearAtk * mult), gearDef: Math.round(gearDef * mult),
    weapons, vests };
}

// Top-3 contributors by the side's stat, not a 30-item dump: the
// pieces that decided the exchange lead, the rest is a count.
export function arsenalLine(users, findItem, side = 'atk') {
  const counts = new Map();
  const find = typeof findItem === 'function' ? findItem : () => null;
  for (const u of (Array.isArray(users) ? users.slice(0, 20) : []))
    for (const [id, qRaw] of entries(obj(u).items)) {
      const q = qty(qRaw); if (q) counts.set(id, (counts.get(id) || 0) + q);
    }
  const stat = side === 'def' ? 'def' : 'atk';
  const rows = [...counts.entries()].map(([id, q]) => {
    const i = find(id);
    return { name: clean(i?.name || id, 40), q,
      weight: fin(i?.[stat]) * q + fin(i?.[stat === 'atk' ? 'def' : 'atk']) * q * 0.01 };
  }).sort((a, b) => b.weight - a.weight || b.q - a.q
    || a.name.localeCompare(b.name));
  if (!rows.length) return 'bare hands — .quicktrade';
  const parts = rows.slice(0, 3).map(r => `${r.name} x${r.q}`);
  if (rows.length > 3) {
    const pieces = rows.reduce((s, r) => s + r.q, 0);
    parts.push(`+${rows.length - 3} more kinds · ${pieces} pieces total`);
  }
  return parts.join(', ');
}

// Bodyguards block a share of loot; attacker's Safe Crackers cut the
// block. Shown % = applied %.
export function blockMath(attackers, defender) {
  const bg = qty(obj(defender).units?.bodyguard);
  const sc = (Array.isArray(attackers) ? attackers.slice(0, 20) : [])
    .reduce((s, u) => s + qty(obj(u).units?.safecracker), 0);
  const blockPct = Math.min(40, Math.round(bg * 1.25));
  const cutPct = Math.min(blockPct, 15, sc * 3);
  return { blockPct, cutPct, netPct: blockPct - cutPct, bg, sc };
}

// Deduct real unit losses at `rate` of deployed, jittered per type.
// A side that fielded units and lost the exchange always loses >=1.
export function applyLosses(u, rate, rng, UNITS, { minOne = false } = {}) {
  const lost = [];
  if (!u || typeof u !== 'object' || !u.units || typeof u.units !== 'object')
    return lost;
  const r = Number.isFinite(rate) ? Math.max(0, Math.min(rate, 1)) : 0;
  const roll = typeof rng === 'function' ? rng : () => 0.5;
  for (const [id, qRaw] of entries(u.units)) {
    const q = qty(qRaw); u.units[id] = q;
    if (!q) continue;
    const jitter = Number(roll());
    const j = Number.isFinite(jitter) ? Math.max(0, Math.min(jitter, 1)) : 0.5;
    let n = Math.min(q, Math.round(q * r * (0.5 + j)));
    if (n > 0) { u.units[id] = q - n; lost.push([id, n]); }
  }
  if (minOne && !lost.length) {
    const fielded = entries(u.units).filter(([, q]) => q > 0)
      .sort((a, b) => b[1] - a[1])[0];
    if (fielded) { u.units[fielded[0]]--; lost.push([fielded[0], 1]); }
  }
  return lost;
}

export const lossesLine = (lost, UNITS) => {
  const units = obj(UNITS);
  const rows = (Array.isArray(lost) ? lost : []).slice(0, 30)
    .map(row => Array.isArray(row) ? [clean(row[0], 40), qty(row[1])] : ['', 0])
    .filter(([id, n]) => id && n > 0);
  return rows.length
    ? rows.map(([id, n]) => `${n} ${Object.hasOwn(UNIT_EMOJI, id) ? UNIT_EMOJI[id] : '⚔️'} ${clean(Object.hasOwn(units, id) ? units[id]?.name || id : id, 40)}`).join(', ')
    : 'none';
};

// Full report. loot: {label, gross, net, block, insured} or null.
// extra: trailing lines (fine, split, record...).
export function battleReport(args) {
  const { title, attackerName, defenderName, rollA, rollD,
    arsenalA, arsenalD, loot = null, lossesA, lossesD,
    UNITS, fmt, extra = [] } = obj(args);
  const atk = obj(args?.atk), def = obj(args?.def);
  const money = typeof fmt === 'function'
    ? v => clean(fmt(fin(v)), 40) : v => num(v);
  // Scene headline: scale asymmetry in one line — who broke whom,
  // by what margin — before the stat rows explain why.
  const rA = fin(rollA), rD = fin(rollD);
  const aName = clean(attackerName, 40) || 'Attacker';
  const dName = clean(defenderName, 40) || 'Defender';
  const ratio = Math.max(rA, rD) / Math.max(1, Math.min(rA, rD));
  const scale = ratio >= 2 ? `a ${ratio.toFixed(1)}× overmatch`
    : ratio >= 1.5 ? `decisive, ${ratio.toFixed(1)}× the roll`
    : ratio >= 1.15 ? `clear by ${num(Math.abs(rA - rD))}`
    : `by a hair — ${num(Math.abs(rA - rD))} in it`;
  const scene = rA > rD
    ? `🎙️ ${aName} broke ${dName}'s line, ${num(rA)} to ${num(rD)} — ${scale}.`
    : `🎙️ ${dName} held the line against ${aName}, ${num(rD)} to ${num(rA)} — ${scale}.`;
  const lines = [
    clean(title, 120), scene, '',
    `🪖 *Attacker:* ${clean(attackerName, 40)} (ATK Power: *${num(atk.atk)}* _(incl. +${num(atk.gearAtk)} from ${qty(atk.weapons)}W/${qty(atk.vests)}V)_ | Roll: *${num(rollA)}*)`,
    `🛡️ *Defender:* ${clean(defenderName, 40)} (DEF Power: *${num(def.def)}* _(incl. +${num(def.gearDef)} from ${qty(def.weapons)}W/${qty(def.vests)}V)_ | Roll: *${num(rollD)}*)`,
    '',
    `🚀 *Attacker Arsenal:* ${clean(arsenalA, 500)}`,
    `🛡️ *Defender Arsenal:* ${clean(arsenalD, 500)}`,
    '',
  ];
  if (loot && typeof loot === 'object') {
    const b = obj(loot.block);
    const pct = v => Math.max(0, Math.min(100, Math.round(fin(v))));
    // Closed math in one line: gross -> every exact cut -> taken
    // -> tithe -> kept. Legs carry applied amounts from the caller;
    // without legs the old block summary stands alone.
    const legs = (Array.isArray(loot.legs) ? loot.legs : []).slice(0, 8)
      .map(l => ({ label: clean(obj(l).label, 40), amount: fin(obj(l).amount) }))
      .filter(l => l.label && l.amount > 0);
    const chain = legs.length
      ? ` · ${legs.map(l => `${l.label} -${money(l.amount)}`).join(' · ')}`
        + ` → taken ${money(loot.net)}`
        + (fin(loot.tithe) > 0 ? ` · tithe -${money(loot.tithe)}` : '')
        + ` → kept ${money(loot.kept ?? loot.net)}`
      : '';
    // No block object = no bodyguard block in this fight (shoot):
    // omit the summary rather than print a fake 0% blocked.
    const blockNote = loot.block && typeof loot.block === 'object'
      ? ` · Bodyguards ${pct(b.blockPct)}% blocked${pct(b.cutPct) ? `, Safe Crackers -${pct(b.cutPct)}%` : ''} → ${pct(b.netPct)}% blocked` : '';
    lines.push(`🏝️ *${clean(loot.label, 60)}:* *+${money(loot.net)}* _(gross ${money(loot.gross)}${blockNote}${loot.insured && !legs.length ? ' · insurance cut 80%' : ''}${chain})_`);
  }
  lines.push(`💀 *Attacker Losses:* ${lossesLine(lossesA, UNITS)}`);
  lines.push(`💀 *Defender Losses:* ${lossesLine(lossesD, UNITS)}`);
  lines.push(...(Array.isArray(extra) ? extra.slice(0, 10) : [])
    .map(x => clean(x, 300)).filter(Boolean));
  return [...lines.join('\n')].slice(0, 4096).join('');
}
