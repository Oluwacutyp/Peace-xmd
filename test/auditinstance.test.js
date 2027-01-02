import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

// Architecture audit residue: car/land instances are minted with
// id/condition/acquiredAt but never displayed or inspected, and
// legacy owners (counts, no instances) never mint on read.
const mk = () => new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}),
    text: async () => '' }) });

test('garage and land display owned instances; legacy counts heal on read', async () => {
  const p = mk();
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 100_000_000;
  await say('.buycar camry'); await say('.buycar camry');
  assert.equal(u.carInstances.length, 2);
  const g = await say('.garage');
  for (const inst of u.carInstances)
    assert.ok(g.text.includes(inst.instanceId), `garage lists ${inst.instanceId}`);
  assert.match(g.text, /condition 100%/);
  assert.match(g.text, /Toyota Camry ×2/);

  await say('.buy yaba');
  assert.equal(u.landInstances.length, 1);
  const l = await say('.land');
  assert.ok(l.text.includes(u.landInstances[0].instanceId), 'land lists parcel instance');
  assert.match(l.text, /condition 100%/);
  assert.match(l.text, /plots owned 1/);

  // Legacy owner: quantity maps only, instances never minted.
  delete u.carInstances; delete u.landInstances;
  const g2 = await say('.garage');
  assert.equal(u.carInstances.length, 2, 'garage read mints legacy car instances');
  assert.ok(g2.text.includes(u.carInstances[0].instanceId));
  const l2 = await say('.land');
  assert.equal(u.landInstances.length, 1, 'land read mints legacy parcel instances');
  assert.ok(l2.text.includes(u.landInstances[0].instanceId));

  // Junk instance fields never render internal/absurd values.
  u.carInstances[0].condition = 'banana';
  u.carInstances[1].condition = 99999;
  u.carInstances[0].acquiredAt = 9e15;
  u.carInstances[1].instanceId = { evil: true };
  const g3 = await say('.garage');
  assert.doesNotMatch(g3.text, /banana|99999|object Object|undefined|NaN/);
  assert.match(g3.text, /condition (100|0)%/);

  // Empty garage/land stay honest, no phantom instances.
  const p2 = mk();
  const say2 = t => p2.handle({ from: 'b@s.whatsapp.net', name: 'Bo', chat: '', text: t });
  await say2('.register');
  assert.match((await say2('.garage')).text, /empty/);
  assert.match((await say2('.land')).text, /plots owned 0/);
});
