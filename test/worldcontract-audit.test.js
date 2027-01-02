import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { modeDenies, powerVector, scalarPower, syncInstances,
  moveTicket, ticketCanMove, outcomeText, RESOURCES } from '../src/worldcontract.js';
import { STICKER_MANIFEST } from '../src/stickerpacks.js';
const mk = () => new Peace({ rng: () => 0.1, owner: 'o@s.whatsapp.net' });
const say = (p, text, chat = 'g@g.us') =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'P', chat, text, isGroup: true, isAdmin: true, botAdmin: true });

test('novel world is realm-scoped: group board never leaks to another group', async () => {
  const p = mk();
  p.db.novelWorld = { missions: [{ id: 1 }], lots: [], library: {}, seq: 2 };
  const q = new Peace({ rng: () => 0.1, owner: 'o@s.whatsapp.net' });
  q.db = p.db; // legacy root present at boot of a fresh engine below
  const p2 = mk(); p2.db.novelWorld = { missions: [{ id: 9 }], lots: [], library: {}, seq: 10 };
  // constructor migration runs on load; simulate by fresh Peace with file-less db swap is
  // covered by accessor test: scoped world objects differ per group
  await say(p, '.wallet', 'a@g.us'); await say(p, '.wallet', 'b@g.us');
  const wa = p.withChatScope('a@g.us', true, () => (p.db.world ??= {}));
  const wb = p.withChatScope('b@g.us', true, () => (p.db.world ??= {}));
  assert.notEqual(wa, wb);
  wa.novelWorld = { missions: [{ id: 1 }] };
  assert.equal(wb.novelWorld, undefined);
});

test('mode capabilities: real locks cultivation, galaxy locks crime incl shoot/joint, blend open', () => {
  assert.equal(modeDenies('real', 'cultivate', 'jianghu'), 'cultivation');
  assert.equal(modeDenies('real', 'rob', 'economy'), null);
  assert.equal(modeDenies('cultivation', 'shoot', 'economy'), 'crime');
  assert.equal(modeDenies('cultivation', 'joint', 'economy'), 'crime');
  assert.equal(modeDenies('cultivation', 'cultivate', 'jianghu'), null);
  assert.equal(modeDenies('blend', 'rob', 'economy'), null);
  assert.equal(modeDenies('blend', 'cultivate', 'jianghu'), null);
});

test('worldmode preview does not apply', async () => {
  const p = mk(); p.db.groups['g@g.us'] = { worldMode: 'blend' };
  p.db.sudo = ['u@s.whatsapp.net'];
  const r = await say(p, '.worldmode preview real');
  assert.match(r.text, /Preview/); assert.match(r.text, /not applied/);
  assert.equal(p.db.groups['g@g.us'].worldMode, 'blend');
});

test('power vector is canonical and scalar profiles differ by weighting', () => {
  const u = { level: 10, rep: 1000, units: { a: 5 },
    jianghu: { realm: 2, stage: 3, qi: 500, stats: { str: 20, vit: 15 },
      constitution: { bodyRealm: 1, bodyStage: 2 } } };
  const v = powerVector(u, { atk: 30, def: 20 });
  assert.ok(v.qi > 0 && v.body > 0 && v.equipment === 50);
  assert.notEqual(scalarPower(v, 'combat'), scalarPower(v, 'standing'));
  const p = mk(); const pw = p.power(p.user('u@s.whatsapp.net'));
  assert.ok(pw.vector && pw.scalar > 0);
});

test('asset instances sync idempotently with counts', () => {
  const u = {};
  syncInstances(u, 'car', { bugatti: 2 });
  assert.equal(u.carInstances.length, 2);
  const ids = u.carInstances.map(x => x.instanceId);
  syncInstances(u, 'car', { bugatti: 2 });
  assert.deepEqual(u.carInstances.map(x => x.instanceId), ids);
  syncInstances(u, 'car', { bugatti: 1 });
  assert.equal(u.carInstances.length, 1);
  syncInstances(u, 'car', {});
  assert.equal(u.carInstances.length, 0);
});

test('ticket state machine guards illegal jumps, keeps history', () => {
  const t = { status: 'open' };
  assert.equal(ticketCanMove('open', 'deployed'), false);
  assert.equal(moveTicket(t, 'deployed'), null);
  assert.ok(moveTicket(t, 'triaged'));
  assert.ok(moveTicket(t, 'reproducing'));
  assert.equal(t.history.length, 2);
});

test('outcome renderer + resources + sticker manifest shapes', () => {
  const t = outcomeText({ title: 'DELIVERY COMPLETED', summary: 'Done.',
    changes: ['Reward +₦12,000'], consequences: ['Stall open'], next: ['.market'] });
  assert.match(t, /DELIVERY COMPLETED/); assert.match(t, /Stall open/);
  assert.ok(RESOURCES.length >= 8);
  assert.ok(STICKER_MANIFEST.length >= 24);
  assert.ok(STICKER_MANIFEST.every(s => s.rights && s.packId && s.safeForGroups));
});

test('realm journal/resources doors answer; browse menu is list-alone', async () => {
  const p = mk();
  assert.match((await say(p, '.realm resources')).text, /Resource map/);
  assert.match((await say(p, '.realm journal')).text, /World journal/);
  const u = p.withChatScope('g@g.us', true, () => p.user('u@s.whatsapp.net')); u.menuStyle = 4;
  const menu = await say(p, '.menu');
  assert.ok(menu.list?.sections?.[0]?.rows?.length <= 10);
  assert.deepEqual(menu.buttons, []);
});

test('wallet survives null scopes store (audit startup regression)', async () => {
  const p = mk(); p.db.scopes = null;
  const r = await say(p, '.wallet');
  assert.match(r.text, /Wallet|wallet|₦/);
});
