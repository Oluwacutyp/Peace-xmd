import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { syncInstances } from '../src/worldcontract.js';

// Audit remainder: instances existed as identity rows, but the
// state that matters (vehicle fuel/condition/insurance, property
// zone/tenants/condition) lived in one shared record per type, so
// two identical purchases could not diverge; duplicate/junk
// instance rows were never healed in storage; sellcar retired an
// arbitrary (last) instance unnamed.
const mk = () => new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}),
    text: async () => '' }) });

test('sync heals duplicate ids and junk fields in storage', () => {
  const u = { carInstances: [
    { instanceId: 'car-camry-1-1', catalogId: 'camry', condition: 'banana',
      acquiredAt: 9e15, visualSeed: 'x', state: 'junk', upgrades: [1] },
    { instanceId: 'car-camry-1-1', catalogId: 'camry', condition: 99999,
      acquiredAt: -5, visualSeed: 1.9 },
  ] };
  const list = syncInstances(u, 'car', { camry: 2 });
  assert.equal(list.length, 2);
  assert.notEqual(list[0].instanceId, list[1].instanceId);
  for (const x of list) {
    assert.equal(typeof x.instanceId, 'string');
    assert.ok(x.condition >= 0 && x.condition <= 100);
    assert.ok(Number.isFinite(x.acquiredAt) && x.acquiredAt <= Date.now() + 864e5);
    assert.ok(Number.isInteger(x.visualSeed));
    assert.equal(typeof x.state, 'object');
    assert.equal(typeof x.upgrades, 'object');
  }
});

test('vehicle state lives on the best car instance and diverges', async () => {
  const p = mk();
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 100_000_000;
  await say('.buycar camry'); await say('.buycar camry');
  const [first, second] = u.carInstances;
  await say('.vehicle business');
  // Wear/fuel landed on one instance only; the twin is untouched.
  const worn = u.carInstances.filter(x => x.state && x.state.fuel === 40);
  assert.equal(worn.length, 1, 'exactly one instance carries vehicle state');
  assert.equal(worn[0].state.condition, 96);
  const other = u.carInstances.find(x => x !== worn[0]);
  assert.equal(other.condition, 100);
  assert.ok(!other.state || other.state.fuel === undefined);
  const g = await say('.garage');
  assert.match(g.text, /condition 96%/);
  assert.equal(worn[0].condition, 96, 'garage heal mirrors state condition');
  assert.ok(first && second);
});

test('property state lives on a parcel instance; legacy record adopted', async () => {
  const p = mk();
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 100_000_000;
  await say('.buy yaba'); await say('.buy yaba');
  assert.equal(u.landInstances.length, 2);
  u.property = { yaba: { zone: 'commercial', tenants: 3, condition: 55,
    hood: 60, lastRentAt: 0, evictAt: 0, noticeAt: 0 } };
  const r = await say('.property');
  assert.match(r.text, /commercial/);
  const carrier = u.landInstances.filter(x => x.state && x.state.zone === 'commercial');
  assert.equal(carrier.length, 1, 'legacy property state adopted by one parcel');
  assert.equal(carrier[0].condition, 55);
  assert.equal(carrier[0].state.tenants, 3);
  const other = u.landInstances.find(x => x !== carrier[0]);
  assert.equal(other.condition, 100);
  await say('.property renovate yaba');
  assert.equal(carrier[0].state.condition, 90);
  await say('.land');
  assert.equal(carrier[0].condition, 90, 'renovation updates the parcel instance');
  assert.equal(other.condition, 100);
});

test('sellcar retires the worst-condition instance, named', async () => {
  const p = mk();
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 100_000_000;
  await say('.buycar camry'); await say('.buycar camry');
  u.carInstances[0].condition = 20;
  const badId = u.carInstances[0].instanceId;
  const goodId = u.carInstances[1].instanceId;
  const s = await say('.sellcar camry');
  assert.ok(s.text.includes(badId), 'receipt names sold instance');
  assert.match(s.text, /condition 20%/);
  assert.equal(u.carInstances.length, 1);
  assert.equal(u.carInstances[0].instanceId, goodId);
  assert.equal(u.carInstances[0].condition, 100);
});
