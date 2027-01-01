import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';

const g = { from: '2@s.whatsapp.net', name: 'A', chat: 'g@g.us',
  isGroup: true, isAdmin: true, botAdmin: true, mentions: [] };
const mk = () => { const p = new Peace({ owner: '1@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };

test('servercap13: workOrders bounded per poster/global, escrow intact', async () => {
  const p = mk(); const u = p.user(g.from, 'A'); u.wallet = 1000000;
  let last;
  for (let i = 0; i < 60; i++)
    last = await p.handle({ ...g, text: '.orders post buy ore 1 1' });
  assert.ok(p.db.workOrders.length <= 10,
    `orders=${p.db.workOrders.length}`);
  assert.match(last.text, /limit|full|max/i);
  assert.equal(u.wallet, 1000000 - p.db.workOrders.length);
  const board = await p.handle({ ...g, text: '.orders' });
  assert.ok(board.text.length < 4000, `board=${board.text.length}`);
  // Cancel at cap frees a slot; valid post works again.
  const id = p.db.workOrders[0].id;
  const cancel = await p.handle({ ...g, text: `.orders cancel ${id}` });
  assert.match(cancel.text, /cancelled/i);
  const again = await p.handle({ ...g, text: '.orders post buy ore 1 1' });
  assert.match(again.text, /POSTED/);
});

test('servercap13: corrupt workOrders never crash or NaN-poison', async () => {
  const p = mk(); const u = p.user(g.from, 'A'); u.wallet = 5000;
  p.db.workOrders = 'junk';
  const board = await p.handle({ ...g, text: '.orders' });
  assert.match(board.text, /PLAYER ORDERS/);
  p.db.workOrders = [null, 42, { id: 7, side: 'buy', good: 'ore',
    qty: 'x', price: NaN, by: g.from, name: 'A' },
    { id: 8, side: 'sell', good: 'nope', qty: -3, price: 5,
      by: g.from, name: 'A' }];
  const cancel = await p.handle({ ...g, text: '.orders cancel 7' });
  assert.ok(Number.isFinite(u.wallet), `wallet=${u.wallet}`);
  assert.doesNotMatch(cancel.text, /NaN/);
  const post = await p.handle({ ...g, text: '.orders post buy ore 1 1' });
  assert.match(post.text, /POSTED/);
  assert.ok(p.db.workOrders.every(o => o && Number.isFinite(o.qty)
    && Number.isFinite(o.price) && o.qty > 0 && o.price > 0));
});

test('servercap13: charsaveNonces/tempmail pruned and bounded', async () => {
  const p = mk(); const u = p.user(g.from, 'A'); u.wallet = 5000;
  ensureJ(u);
  const exp = await p.handle({ ...g, text: '.charsave export' });
  const code = exp.text.match(/PEACE1\.[A-Za-z0-9_-]+\.[0-9a-f]{16}/)?.[0];
  assert.ok(code, exp.text);
  // Legacy flood: 5000 stale nonces + corrupt shapes.
  p.db.charsaveNonces = {};
  for (let i = 0; i < 5000; i++) p.db.charsaveNonces['old' + i] = 1;
  p.db.charsaveNonces.junk = 'x';
  const imp = await p.handle({ ...g, text: `.charsave import ${code}` });
  assert.match(imp.text, /imported/i);
  assert.ok(Object.keys(p.db.charsaveNonces).length <= 1000,
    `nonces=${Object.keys(p.db.charsaveNonces).length}`);
  const replay = await p.handle({ ...g, text: `.charsave import ${code}` });
  assert.match(replay.text, /already redeemed/i);
  // Tempmail legacy flood prunes on touch; corrupt box resets.
  p.db.tempmail = {};
  for (let i = 0; i < 5000; i++)
    p.db.tempmail[i + '@s.whatsapp.net'] =
      { address: 'a@b.c', sid: 's', at: 1 };
  p.db.tempmail[g.from] = 'junk';
  const box = await p.handle({ ...g, text: '.tempmail inbox' });
  assert.doesNotMatch(box.text, /undefined|NaN|\[object/);
  assert.ok(Object.keys(p.db.tempmail).length <= 1000,
    `tempmail=${Object.keys(p.db.tempmail).length}`);
});
