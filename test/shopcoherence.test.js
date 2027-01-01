// Shop charge + UX/output coherence: realm-scoped wallet is named,
// buy charges shown price in that realm, first weapon buy does not
// double-count ammo charges, ghostpoll due-lease survives restart.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace, priceOf, findItem } from '../src/engine.js';
import { dueInvent, completeDue, store } from '../src/invent.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true });
const dm = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'a@s.whatsapp.net', text, isGroup: false });

test('buy charges shown price in group realm; ammo not double-counted', async () => {
  const p = make();
  const shop = await say(p, '.shop weapons');
  assert.match(shop.text, /Group realm/);
  const u = p.db.scopes['group:g@g.us'].users['a@s.whatsapp.net'];
  const before = u.wallet;
  const r1 = await say(p, '.buy pistol');
  assert.equal(before - u.wallet, priceOf(findItem('pistol')));
  assert.match(r1.text, /Total ammo: 12 charges/);
  const r2 = await say(p, '.buy pistol');
  assert.match(r2.text, /Total ammo: 24 charges/);
  await say(p, '.sellall');
  const r3 = await say(p, '.buy pistol');
  assert.match(r3.text, /Total ammo: 12 charges/);
});

test('wallet names its realm; group and DM wallets differ honestly', async () => {
  const p = make();
  await say(p, '.daily');
  const gw = await say(p, '.wallet');
  assert.match(gw.text, /Group realm/);
  assert.match(gw.text, /each realm its own wallet/i);
  const dw = await dm(p, '.wallet');
  assert.match(dw.text, /Arena \(DM \+ linked groups\)/);
  assert.notEqual(gw.text.match(/Wallet ₦([\d,]+)/)[1],
    dw.text.match(/Wallet ₦([\d,]+)/)[1]);
});

test('ghostpoll due lease: restart before delete refires, complete stops', () => {
  const db = {}; const st = store(db);
  st.ghosts.push({ id: 'g1', chat: 'c@g.us', question: 'Q', options: ['A', 'B'], at: 0, done: false, msgId: 'M1' });
  assert.equal(dueInvent(db, 1000).length, 1);
  assert.equal(st.ghosts[0].done, false); // not done before delete
  assert.equal(dueInvent(db, 2000).length, 0); // lease held, no double-fire
  assert.equal(dueInvent(db, 1000 + 121000).length, 1); // stale lease refires
  assert.equal(completeDue(db, 'ghost', 'g1'), true);
  assert.equal(dueInvent(db, 1000 + 999000).length, 0);
});
