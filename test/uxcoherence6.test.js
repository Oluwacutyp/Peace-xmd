import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text });
const rich = () => { const p = new Peace({ rng: () => 0.5 }); say(p, '.wallet');
  const u = p.db.users['a@s.whatsapp.net']; u.wallet = 10000000; return [p, u]; };

test('buy/hire qty garbage buys/hires nothing, named', () => {
  const [p, u] = rich();
  for (const t of ['.buy vest banana', '.buy vest -5', '.buy vest 2abc', '.buy vest 0'])
    assert.match(say(p, t).text, /nothing bought/i, t);
  assert.equal(u.wallet, 10000000); assert.deepEqual(u.items, {});
  for (const t of ['.hire bodyguard banana', '.hire bodyguard -5', '.hire bodyguard 2abc'])
    assert.match(say(p, t).text, /nothing hired/i, t);
  assert.equal(u.wallet, 10000000);
  assert.match(say(p, '.buy vest 2').text, /2× Kevlar Vest/);
  assert.match(say(p, '.hire bodyguard').text, /Hired 1×/);
});

test('buycar/sellcar partial number buys/sells nothing', () => {
  const [p, u] = rich();
  assert.match(say(p, '.buycar 1abc').text, /Which car/);
  assert.deepEqual(u.cars, {}); assert.equal(u.wallet, 10000000);
  assert.match(say(p, '.buycar 1').text, /Toyota Camry.*is yours/);
  assert.match(say(p, '.sellcar 1abc').text, /No such car/);
  assert.deepEqual(u.cars, { camry: 1 });
  assert.match(say(p, '.sellcar 1').text, /Sold Toyota Camry/);
});

test('sellall/trainall arg sells/trains nothing, named', () => {
  const [p, u] = rich();
  say(p, '.buy vest 2'); const w = u.wallet;
  assert.match(say(p, '.sellall banana').text, /nothing sold/i);
  assert.equal(u.items.vest, 2); assert.equal(u.wallet, w);
  assert.match(say(p, '.trainall banana').text, /nothing trained/i);
  assert.equal(u.wallet, w);
  assert.match(say(p, '.sellall').text, /Sold 2× Kevlar Vest/);
});
