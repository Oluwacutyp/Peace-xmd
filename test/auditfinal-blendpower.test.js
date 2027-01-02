import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coefficientFor, applyCoefficient, modePreview,
  regaliaPowerOf, petPowerOf, REGALIA_POWER, powerVector }
  from '../src/worldcontract.js';
import { ensureJ, jPower } from '../src/jianghu.js';
import { REGALIA, regaliaPower } from '../src/novelsystems.js';

// Audit residue: Blend had no balancing ruleset ("balanced
// rewards" pointed at nothing) and pet/regalia power lived only
// on novel surfaces, absent from the one PowerVector.
test('blend coefficients: both roads 85%, pure roads 100%, economy always 100%', () => {
  assert.equal(coefficientFor('blend', 'cultivation'), 0.85);
  assert.equal(coefficientFor('blend', 'crime'), 0.85);
  assert.equal(coefficientFor('blend', 'economy'), 1);
  assert.equal(coefficientFor('cultivation', 'cultivation'), 1);
  assert.equal(coefficientFor('galaxy', 'cultivation'), 1);
  assert.equal(coefficientFor('real', 'crime'), 1);
  assert.equal(coefficientFor('junk', 'crime'), 0.85); // junk reads blend
  assert.equal(applyCoefficient(1000, 'blend', 'crime'), 850);
  assert.equal(applyCoefficient(1000, 'real', 'crime'), 1000);
  assert.match(modePreview('blend'), /cultivation ×0\.85 · crime ×0\.85/);
  assert.match(modePreview('real'), /crime ×1/);
});

test('regalia: one arithmetic, table pinned, set+provenance counted', () => {
  for (const [id, row] of Object.entries(REGALIA))
    assert.equal(REGALIA_POWER[id], row[3], id);
  const n = { regalia: ['crown', 'robe'], provenanceVerified: ['crown'] };
  assert.equal(regaliaPowerOf(n), 60 + 40 + 20 + 10);
  assert.equal(regaliaPower(n), regaliaPowerOf(n));
  assert.equal(regaliaPowerOf({ regalia: ['crown', 'junk', 'crown'] }),
    60 + 60 + 20); // as stored (old length-based set bonus), junk ignored
  assert.equal(regaliaPowerOf(null), 0);
  assert.equal(regaliaPowerOf({ regalia: 'crown' }), 0);
});

test('pet power counted once: novel pet or pet servant, never both', () => {
  const j = { novel: { pet: { name: 'Shadow', power: 110 } }, servants: [] };
  assert.equal(petPowerOf(j), 110);
  j.servants = [{ name: 'Shadow (Spirit Cub)', power: 110, pet: true }];
  assert.equal(petPowerOf(j), 0);
  assert.equal(petPowerOf({}), 0);
  assert.equal(petPowerOf({ novel: { pet: { power: 'x' } } }), 0);
});

test('vector + jPower include pet (retinue) and regalia (equipment)', () => {
  const u = { level: 5, rep: 0, followers: 0, units: {} };
  const j = ensureJ(u);
  const before = jPower(u);
  j.novel = { ...(j.novel || {}), pet: { name: 'Shadow', power: 110 },
    regalia: ['crown', 'scepter'], provenanceVerified: [] };
  const v = powerVector(u);
  assert.equal(v.retinue, 110);
  assert.equal(v.equipment, 60 + 80 + 20); // pieces + 2-set bonus
  assert.equal(jPower(u), before + 110 + 160);
});
