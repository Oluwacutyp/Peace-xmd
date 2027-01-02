// Next57 probe: top-level record junk crashed every command
// forever. db.users/db.groups/db.settings as a bare string, a
// user/group record as a bare string, and u.last as a bare
// string all threw "Cannot create property ... on string"
// (internal) on .ping/.wallet/.gcsettings/.daily — the one
// store shape the junk slices (list/queue/game/fed/settings)
// never cleaned. A finite-but-absurd future u.last stamp
// locked .daily for 87620h; cars:'banana' rendered Clout NaN.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text });
const G = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true,
  botAdmin: true });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);

test('recordjunk: user container/record junk never internal', async () => {
  let p = mk();
  p.db.users = { '2348065574087@s.whatsapp.net': 'banana' };
  let r = await H(p, '.ping'); noInternal(r);
  assert.match(r.text, /alive/);
  r = await H(p, '.wallet'); noInternal(r);
  // Corrupt record resets named, never a vouched fresh mint.
  assert.match(r.text, /State repaired: record/);
  assert.match(r.text, /Wallet ₦0/);
  p = mk(); p.db.users = 'banana';
  r = await H(p, '.ping'); noInternal(r);
  assert.match(r.text, /alive/);
  // Real record untouched.
  p = mk(); await H(p, '.wallet');
  const u = Object.values(p.db.users)[0]; u.wallet = 123456;
  r = await H(p, '.wallet');
  assert.match(r.text, /123,456/);
  assert.doesNotMatch(r.text, /State repaired/);
});

test('recordjunk: group/settings container junk never internal', async () => {
  let p = mk(); p.db.groups = { 'g@g.us': 'banana' };
  let r = await G(p, '.ping'); noInternal(r);
  assert.match(r.text, /alive/);
  r = await G(p, '.gcsettings'); noInternal(r);
  assert.match(r.text, /Group settings/);
  r = await G(p, '.gcsettings warnLimit 5'); noInternal(r);
  r = await G(p, '.gcsettings warnLimit');
  assert.match(r.text, /\*5\*/);
  p = mk(); p.db.groups = 'banana';
  r = await G(p, '.ping'); noInternal(r);
  assert.match(r.text, /alive/);
  p = mk(); p.db.settings = 'banana';
  r = await H(p, '.ping'); noInternal(r);
  assert.match(r.text, /alive/);
  r = await H(p, '.settings'); noInternal(r);
});

test('recordjunk: u.last/cars junk, absurd future stamp', async () => {
  let p = mk(); await H(p, '.wallet');
  let u = Object.values(p.db.users)[0];
  u.last = 'banana'; u.cars = 'banana'; u.items = 'banana';
  let r = await H(p, '.daily'); noInternal(r);
  assert.match(r.text, /Daily ₦/);
  r = await H(p, '.garage'); noInternal(r);
  assert.doesNotMatch(r.text, /Clout NaN/);
  // Absurd future stamp must not lock daily for years.
  p = mk(); await H(p, '.wallet');
  u = Object.values(p.db.users)[0];
  u.last = { daily: Date.now() + 10 * 365 * 864e5, work: 'banana' };
  r = await H(p, '.daily'); noInternal(r);
  assert.match(r.text, /Daily ₦/);
  assert.doesNotMatch(r.text, /87620h/);
  // Real recent stamp still cools down.
  p = mk(); await H(p, '.wallet');
  u = Object.values(p.db.users)[0];
  u.last = { daily: Date.now() };
  r = await H(p, '.daily');
  assert.match(r.text, /Daily in/);
});
