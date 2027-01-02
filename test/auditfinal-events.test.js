import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scheduleConsequence, processConsequences, pendingFor,
  marketHeatMult, isolateCommunityGroup, createCommunityWorld,
  linkCommunityGroup, emitEvent } from '../src/auditnext.js';
import { wireEventConsequences } from '../src/auditrest.js';
import { validateCommands } from '../src/contract.js';
import { modeDenies, RULES_VERSION } from '../src/worldcontract.js';

const db0 = () => ({ scopes: { arena: { users: {}, world: {} },
  'group:a@g.us': { users: {}, world: {} } }, eventLog: [] });

test('delayed consequences: due, world-scoped, idempotent', () => {
  const db = db0();
  scheduleConsequence(db, { worldId: 'group:a@g.us', kind: 'districtSupply',
    amount: 16, detail: 'delivery lands', dueAt: 1000,
    causeEventId: 'c1', idempotencyKey: 'k1' });
  scheduleConsequence(db, { worldId: 'group:a@g.us', kind: 'districtSupply',
    amount: 16, dueAt: 1000, idempotencyKey: 'k1' }); // duplicate refused
  assert.equal(pendingFor(db, 'group:a@g.us').length, 1);
  assert.equal(processConsequences(db, 999).length, 0);
  assert.equal(processConsequences(db, 1000).length, 1);
  assert.equal(db.scopes['group:a@g.us'].world.fx.districtSupply, 16);
  assert.equal(db.scopes.arena.world.fx, undefined); // other world untouched
  assert.equal(processConsequences(db, 2000).length, 0); // replay-safe
  assert.equal(scheduleConsequence(db, { kind: 'banana' }).ok, false);
});
test('market.trade heats only its world, decay scheduled', () => {
  wireEventConsequences();
  const db = db0();
  const r = emitEvent(db, { type: 'market.trade', worldId: 'arena',
    actor: 'u@x', amount: -100000, detail: 'sword',
    correlationId: 'trade-1' });
  assert.ok(r.consequences.some(c => /market heat/.test(c)));
  assert.ok(db.scopes.arena.world.fx.marketHeat > 0);
  assert.ok(marketHeatMult(db, 'arena') > 1);
  assert.equal(marketHeatMult(db, 'group:a@g.us'), 1);
  assert.equal(pendingFor(db, 'arena').length, 1); // decay pending
});
test('community isolate keeps records, unlinks group', () => {
  const db = { scopes: {}, realmLinks: {}, communityWorlds: {} };
  createCommunityWorld(db, 'galaxy', 'Galaxy');
  linkCommunityGroup(db, 'galaxy', 'a@g.us');
  db.scopes['community:galaxy'].users['u@x'] = { wallet: 5 };
  const r = isolateCommunityGroup(db, 'galaxy', 'a@g.us');
  assert.equal(r.ok, true);
  assert.equal(db.realmLinks['a@g.us'], undefined);
  assert.equal(db.scopes['community:galaxy'].users['u@x'].wallet, 5);
});
test('declared capability validated + wins over inference', () => {
  const bad = validateCommands([{ name: 'x', category: 'fun', desc: 'd',
    run: () => {}, capability: 'banana' }]);
  assert.equal(bad.quarantined.length, 1);
  const good = validateCommands([{ name: 'y', category: 'fun', desc: 'd',
    run: () => {}, capability: 'crime' }]);
  assert.equal(good.ok.length, 1);
  assert.equal(modeDenies('cultivation', 'y', 'fun', '', 'crime'), 'crime');
  assert.equal(modeDenies('cultivation', 'y', 'fun'), null);
  assert.equal(RULES_VERSION, 1);
});
