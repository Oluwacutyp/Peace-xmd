import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, mentions) => await p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: mentions || [] });
const rich = async () => { const p = new Peace({ rng: () => 0.5 }); await say(p, '.wallet');
  const u = p.db.users['a@s.whatsapp.net']; u.wallet = 100000000; u.bank = 1000000;
  await p.handle({ from: 'b@s.whatsapp.net', name: 'Bob', chat: 'g@g.us', text: '.wallet', mentions: [] });
  const b = p.db.users['b@s.whatsapp.net']; b.wallet = 500000; b.bank = 500000;
  await p.handle({ from: 'c@s.whatsapp.net', name: 'Cid', chat: 'g@g.us', text: '.wallet', mentions: [] });
  return [p, u, b]; };

test('trailing token after a complete money command moves nothing', async () => {
  const [p, u] = await rich();
  for (const t of ['.deposit 500 banana', '.withdraw 500 banana', '.buy vest 2 banana',
    '.hire bodyguard 2 banana', '.buycar 1 banana', '.pass buy banana',
    '.armoury upgrade banana', '.sf upgrade banana', '.armoury banana', '.pass banana'])
    assert.match((await say(p, t)).text, /nothing (deposited|withdrawn|bought|hired|upgraded)/i, t);
  assert.equal(u.wallet, 100000000); assert.equal(u.bank, 1000000);
  assert.ok(!u.galaxyPass); assert.ok(!u.armouryLv); assert.ok(!u.sfLv);
  assert.match((await say(p, '.deposit 500')).text, /Deposited/);
  assert.equal(u.bank, 1000500);
});

test('trailing token after combat/game command plays nothing, no attackedFirst', async () => {
  const [p, u, b] = await rich();
  for (const t of ['.clash @b banana', '.shoot @b banana', '.slots 100 banana'])
    assert.match((await say(p, t, ['b@s.whatsapp.net'])).text, /nothing (fought|shot|played)/i, t);
  assert.match((await say(p, '.joint @b @c banana', ['b@s.whatsapp.net', 'c@s.whatsapp.net'])).text, /nothing|no invite/i);
  assert.equal(u.wallet, 100000000); assert.equal(b.wallet, 500000);
  assert.ok(!u.attackedFirst); assert.ok(!p.db.jointInvites?.['b@s.whatsapp.net']);
});

test('pass/shards claim with trailing token claims nothing, valid claim works', async () => {
  const [p, u] = await rich();
  assert.match((await say(p, '.pass claim banana')).text, /nothing claimed/i);
  assert.match((await say(p, '.shards claim banana')).text, /nothing claimed/i);
  assert.equal(u.wallet, 100000000);
  assert.match((await say(p, '.pass claim')).text, /Pass rewards claimed/);
  assert.equal(u.wallet, 100020000);
});
