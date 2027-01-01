import test from 'node:test';
import assert from 'node:assert/strict';
import { maxEnergy, regenEnergy, etaMinutes, feastPrice,
  recoveryDoors, energyGate, burnForEnergy, tiredScale } from '../src/energy.js';

const J = (o = {}) => ({ realm: 0, stage: 1, stats: { vit: 5 },
  energy: 50, energyAt: 1000000, cores: 1, qi: 30, stones: 5,
  pills: 1, mats: { herbs: 2 }, food: 0, ...o });

test('servercap20: corrupt realm/stage/vit cannot shrink or inflate the cap, feast never mints', () => {
  assert.equal(maxEnergy(J()), 100);
  assert.ok(maxEnergy(J({ realm: -100 })) >= 100);
  assert.ok(maxEnergy(J({ realm: 1e9 })) <= 100 + 16 * 20 + 8 * 5 + 1000);
  assert.ok(Number.isFinite(maxEnergy(J({ realm: '9', stage: 'x', stats: { vit: 'x' } }))));
  assert.ok(maxEnergy(J({ stats: { vit: 1e9 } })) <= 100 + 1000);
  assert.ok(feastPrice(J({ realm: -2 })) >= 25000);
  const u = { wallet: 0 }, j = J({ realm: -2 });
  assert.equal(burnForEnergy(u, j, 'feast'), null);
  assert.equal(u.wallet, 0); assert.equal(j.food, 0); assert.equal(j.energy, 50);
});

test('servercap20: regen/eta/gate/tired heal corrupt energy instead of persisting NaN', () => {
  const j = J({ energy: NaN });
  assert.ok(Number.isFinite(regenEnergy(j, 1600000)));
  assert.ok(j.energy >= 0 && j.energy <= maxEnergy(j));
  const k = J({ energy: -1e9, energyAt: Infinity });
  regenEnergy(k, 2000000);
  assert.ok(k.energy >= 0); assert.ok(Number.isFinite(k.energyAt));
  assert.ok(Number.isFinite(etaMinutes(J({ energy: NaN }), NaN)));
  assert.ok(etaMinutes(J(), 1e12) <= 20000);
  assert.doesNotMatch(energyGate({ wallet: 0 }, J({ energy: NaN }), 20).text, /NaN|Infinity/);
  assert.equal(tiredScale(NaN, 15), 0.4);
  assert.ok(tiredScale(5, 0) >= 0.4 && tiredScale(5, 0) <= 1);
});

test('servercap20: burn never consumes a resource or wallet for zero gain', () => {
  for (const kind of ['core', 'qi', 'stones', 'pill', 'feast']) {
    const u = { wallet: 100000 }, j = J({ energy: 100 });
    assert.equal(burnForEnergy(u, j, kind), null, kind);
    assert.deepEqual([j.cores, j.qi, j.stones, j.pills, j.food, u.wallet],
      [1, 30, 5, 1, 0, 100000], kind);
  }
  // partial room still burns and gains exactly the room
  const u = { wallet: 100000 }, j = J({ energy: 95 });
  const r = burnForEnergy(u, j, 'core');
  assert.equal(r.gained, 5); assert.equal(j.cores, 0); assert.equal(j.energy, 100);
});

test('servercap20: burn/doors refuse corrupt resource shapes, clean doors unchanged', () => {
  const u = { wallet: '100000' }, j = J({ cores: '1', energy: NaN });
  assert.equal(burnForEnergy(u, j, 'core'), null);
  assert.equal(j.cores, '1');
  assert.equal(burnForEnergy(u, J(), 'feast'), null);
  assert.equal(u.wallet, '100000');
  const doors = recoveryDoors({ wallet: '999999' },
    J({ cores: Infinity, qi: '30', mats: { herbs: '9' } }), 20);
  assert.doesNotMatch(doors.map(d => d.note).join(' '), /Infinity/);
  assert.equal(doors.length, 3); // rest + stones + pill only
  const clean = recoveryDoors({ wallet: 100000 }, J(), 20);
  assert.equal(clean.length, 7);
  const u2 = { wallet: 100000 }, j2 = J();
  assert.equal(burnForEnergy(u2, j2, 'feast').gained, 50);
  assert.equal(u2.wallet, 75000);
});
