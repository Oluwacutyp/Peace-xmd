import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = (p, text, mentions) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: mentions || [] });
const rich = () => { const p = new Peace({ rng: () => 0.5 }); say(p, '.wallet');
  const u = p.db.users['a@s.whatsapp.net']; u.wallet = 10000000; u.bank = 1000000; return [p, u]; };

test('no-arg money actions with garbage arg move nothing, burn no cooldown', () => {
  const [p, u] = rich();
  u.items = { pickaxe: 1, rod: 1, drill: 1 };
  u.land = { yaba: 1 };
  for (const t of ['.daily banana', '.weekly banana', '.work banana', '.rent banana',
    '.mine banana', '.fish banana', '.drill banana', '.buygold banana', '.gold banana'])
    assert.match(say(p, t).text, /nothing (claimed|earned|collected|bought)/i, t);
  assert.equal(u.wallet, 10000000); assert.equal(u.bank, 1000000);
  assert.ok(!u.gold);
  assert.match(say(p, '.daily').text, /Daily/);
  assert.match(say(p, '.buygold').text, /GOLD TIER UNLOCKED/);
});

test('rob unknown arg robs nothing, vault typo is not street rob', () => {
  const [p, u] = rich();
  p.handle({ from: 'b@s.whatsapp.net', name: 'Bob', chat: 'g@g.us', text: '.wallet', mentions: [] });
  const b = p.db.users['b@s.whatsapp.net']; b.wallet = 500000; b.bank = 500000;
  for (const t of ['.rob @b banana', '.rob @b vaultx', '.rob @b vault extra'])
    assert.match(say(p, t, ['b@s.whatsapp.net']).text, /nothing robbed/i, t);
  assert.equal(u.wallet, 10000000); assert.equal(b.wallet, 500000); assert.equal(b.bank, 500000);
  assert.ok(!u.attackedFirst);
});

test('give extra/garbage tokens send nothing', () => {
  const [p, u] = rich();
  p.handle({ from: 'b@s.whatsapp.net', name: 'Bob', chat: 'g@g.us', text: '.wallet', mentions: [] });
  const b = p.db.users['b@s.whatsapp.net']; b.wallet = 500000;
  for (const t of ['.give @b 500 banana', '.give @b banana 500', '.give @b 500 600'])
    assert.match(say(p, t, ['b@s.whatsapp.net']).text, /nothing sent/i, t);
  assert.equal(u.wallet, 10000000); assert.equal(b.wallet, 500000);
  assert.match(say(p, '.give @b 500', ['b@s.whatsapp.net']).text, /Ada → Bob/);
  assert.equal(b.wallet, 500500);
});
