import { test } from 'node:test';
import assert from 'node:assert/strict';
import { powerVector, scalarPower, powerModifiers } from '../src/worldcontract.js';
import { ensureJ, jPower, bodyPower } from '../src/jianghu.js';
import { worldsimPower } from '../src/worldsim.js';

// Power-vector remainder: powerVector existed (engine/worldsim) but
// counted none of the Galaxy sources jPower displays everywhere
// (skills/aura/system/servants/gear/soulbound), so tournament seeding
// disagreed with shown Power; transform/sect multipliers untracked.
const mk = () => {
  const u = { level: 5, rep: 0, followers: 0, units: {} };
  const j = ensureJ(u);
  j.realm = 3; j.stage = 5; j.qi = 500; j.aura = 4; j.sysLevel = 7;
  j.skills = { flowing: 3 };
  j.servants = [{ name: 'A', power: 220 }, { name: 'B', power: 80 }];
  j.weapon = { name: 'Blade', power: 300 };
  j.armor = { name: 'Mail', power: 200 };
  j.soulbound = { name: 'Echo', power: 50 };
  return u;
};

test('vector counts galaxy body, retinue and gear from the one registry', () => {
  const u = mk();
  const v = powerVector(u);
  assert.equal(v.galaxy, bodyPower(u));
  assert.equal(v.retinue, 300);
  assert.equal(v.equipment, 300 + 200 * 0.6 + 50);
});

test('jPower is the galaxy scalar of the same vector, numbers preserved', () => {
  const u = mk();
  assert.equal(jPower(u), scalarPower(powerVector(u), 'galaxy'));
  assert.equal(jPower(u), bodyPower(u) + 300 + 50 + 300 + 120);
});

test('situational multipliers are named modifiers, applied once', () => {
  const u = mk(); const j = ensureJ(u);
  j.sect = 'azure'; j.transformUntil = Date.now() + 3600e3;
  const mods = powerModifiers(u);
  assert.deepEqual(mods.map(m => m.name).sort(), ['sect:azure', 'transform']);
  const base = scalarPower(powerVector(u), 'galaxy');
  assert.equal(jPower(u), Math.round(base * 1.5 * 1.15));
});

test('tournament power sees the same character the card shows', () => {
  const weak = { level: 5, units: {} }; ensureJ(weak);
  const strong = mk();
  assert.ok(worldsimPower(strong) > worldsimPower(weak) + 500,
    `${worldsimPower(strong)} vs ${worldsimPower(weak)}`);
});

test('junk galaxy record never mints vector power', () => {
  const u = { level: 'x', jianghu: { realm: 'x', servants: 'x',
    weapon: { power: Infinity }, aura: NaN } };
  const v = powerVector(u);
  for (const [k, n] of Object.entries(v))
    assert.ok(Number.isFinite(n) && n >= 0, `${k}=${n}`);
  assert.equal(v.retinue, 0);
});
