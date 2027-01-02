import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dualSplit, progressionTracks, ensureCultivation } from '../src/constitution.js';
import { powerVector, powerModifiers, scalarPower, RESOURCES, resourceLines } from '../src/worldcontract.js';
import { recordEvent } from '../src/smdpack.js';

test('dual split never exceeds single-track budget', () => {
  for (const t of [0, 1, 10, 37, 100, 999]) {
    const s = dualSplit(t);
    assert.equal(s.primary + s.secondary, t);
    assert.ok(s.primary >= s.secondary);
  }
});
test('progression tracks are independent and complete', () => {
  const j = { realm: 1, stage: 3, qi: 50, sysLevel: 2, sysXp: 10,
    contribution: 7, constitution: { bodyRealm: 0, bodyStage: 5, bodyExp: 20 } };
  ensureCultivation(j);
  const tracks = progressionTracks(j, () => 200);
  assert.deepEqual(tracks.map(t => t.trackId),
    ['qi', 'body', 'system', 'contribution']);
  assert.equal(tracks[0].xpRequired, 200);
  assert.match(tracks[3].bottleneck, /never converts/);
});
test('power vector complete + modifiers carry provenance', () => {
  const u = { level: 5, rep: 100, jianghu: { realm: 1, stage: 2, qi: 300,
    sysLevel: 3, sysXp: 50, sect: 'lotus',
    stats: { str: 10, vit: 8, int: 6, agi: 7 },
    weapon: { name: 'Blade', power: 12 },
    constitution: { bodyRealm: 0, bodyStage: 3, blessed: true,
      blessedSource: 'innate' } } };
  const v = powerVector(u, { atk: 12, def: 4 });
  for (const k of ['physical','qi','body','equipment','influence',
    'system','knowledge','mobility','resilience'])
    assert.ok(Number.isFinite(v[k]), k);
  assert.ok(scalarPower(v, 'combat') > 0);
  const mods = powerModifiers(u);
  assert.ok(mods.some(m => m.name === 'heaven-blessed' && m.source === 'innate'));
  assert.ok(mods.every(m => m.source && m.effect));
});
test('every resource declares cap/decay + conversion', () => {
  for (const r of RESOURCES) assert.equal(r.length, 7, r[0]);
  assert.match(resourceLines(), /cap\/decay:/);
  assert.match(resourceLines(), /conversion:/);
});
test('events carry schema/visibility/cause/costs/effects', () => {
  const db = { eventLog: [] };
  const r = recordEvent(db, { type: 'work.done', from: 'u@x', amount: 50,
    worldId: 'arena', visibility: 'private', causeEventId: 'c1',
    costs: ['energy 6'], effects: ['wallet +50'] });
  assert.equal(r.entry.schemaVersion, 1);
  assert.equal(r.entry.visibility, 'private');
  assert.equal(r.entry.causeEventId, 'c1');
  assert.deepEqual(r.entry.costs, ['energy 6']);
  const bad = recordEvent(db, { type: 'x', from: 'u@x', visibility: 'banana' });
  assert.equal(bad.entry.visibility, 'world');
});
