import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveFact, registerFactRegistry } from '../src/auditnext.js';
import { searchStickers, stickerForEvent, stickerById }
  from '../src/stickerpacks.js';
import { syncAllInstances } from '../src/worldcontract.js';

test('fact tier2 scores live registry, top doors, zero tokens', () => {
  registerFactRegistry(() => [
    { name: 'wallet', desc: 'Show money', usage: '.wallet', aliases: ['bal'] },
    { name: 'cultivate', desc: 'Meditate for qi', usage: '.cultivate' },
    { name: 'shop', desc: 'Buy gear with wallet cash', usage: '.shop' }]);
  const db = { eventLog: [] };
  const f = resolveFact(db, 'how do I see my wallet');
  assert.equal(f.tier, 2); assert.equal(f.key, 'wallet');
  assert.match(f.text, /\.wallet — Show money/);
  assert.equal(resolveFact(db, 'bal').key, 'wallet');
  assert.equal(resolveFact(db, 'zzzzqq').tier, 3);
  assert.equal(resolveFact(db, 'cultivation rules').tier, 1);
});

test('sticker manifest searchable, event opt-in only', () => {
  const hits = searchStickers('thunder');
  assert.ok(hits.length >= 1);
  assert.match(hits[0].label, /Shango|thunder/i);
  assert.equal(searchStickers('').length, 0);
  assert.equal(stickerForEvent({}, 'welcome'), null);
  const id = stickerForEvent({ stickerEvents: { welcome: true } }, 'welcome');
  assert.ok(stickerById(id)?.file);
});

test('syncAllInstances persists instances for all scopes', () => {
  const db = { scopes: {
    arena: { users: { a: { cars: { gt: 2 }, land: { lekki: 1 } } } },
    'group:x@g.us': { users: { b: { buildings: { tower: 1 } },
      c: { wallet: 5 } } } } };
  const r = syncAllInstances(db);
  assert.equal(r.synced, 2);
  assert.equal(db.scopes.arena.users.a.carInstances.length, 2);
  assert.equal(db.scopes.arena.users.a.landInstances.length, 1);
  assert.equal(db.scopes['group:x@g.us'].users.b.buildingInstances.length, 1);
  const ids = db.scopes.arena.users.a.carInstances.map(x => x.instanceId);
  syncAllInstances(db); // idempotent: same identities persist
  assert.deepEqual(
    db.scopes.arena.users.a.carInstances.map(x => x.instanceId), ids);
});
