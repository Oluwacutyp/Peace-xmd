import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, mentions, from) => await p.handle({ from: from || 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: mentions || [] });
const rich = async () => { const p = new Peace({ rng: () => 0.5 }); await say(p, '.wallet');
  const u = p.db.users['a@s.whatsapp.net']; u.wallet = 100000000;
  await say(p, '.wallet', [], 'b@s.whatsapp.net'); p.db.users['b@s.whatsapp.net'].wallet = 500000;
  return [p, u]; };

test('trailing token after arcade/market/orders command moves nothing', async () => {
  const [p, u] = await rich();
  for (const t of ['.mines 1000 3 banana', '.wheel 1000 banana', '.blackjack 1000 banana',
    '.market buy ore 2 banana', '.orders post buy ore 2 100 banana',
    '.auction bid manual 9000000 banana'])
    assert.match((await say(p, t)).text, /nothing (bet|played|traded|posted|bid)/i, t);
  assert.match((await say(p, '.duel @b banana', ['b@s.whatsapp.net'])).text, /nothing fought/i);
  assert.equal(u.wallet, 100000000);
  assert.ok(!p.db.workOrders?.length);
  assert.match((await say(p, '.wheel 1000')).text, /Wheel spins/);
});

test('trailing token on live game/order doors plays/fills/cancels nothing', async () => {
  const [p, u] = await rich();
  await say(p, '.blackjack 1000'); const w1 = u.wallet;
  assert.match((await say(p, '.hit banana')).text, /nothing played/i);
  assert.match((await say(p, '.stand banana')).text, /nothing played/i);
  assert.equal(u.wallet, w1);
  await say(p, '.mines 1000 3');
  assert.match((await say(p, '.mines pick 1 banana')).text, /nothing played/i);
  assert.match((await say(p, '.mines cashout banana')).text, /nothing cashed/i);
  await say(p, '.orders post buy ore 2 100'); const w2 = u.wallet;
  assert.match((await say(p, '.orders cancel 1 banana')).text, /nothing cancelled/i);
  assert.equal(u.wallet, w2); assert.equal(p.db.workOrders.length, 1);
  assert.match((await say(p, '.orders cancel 1')).text, /cancelled/);
});

test('trailing token after rps/quiz command plays/starts nothing', async () => {
  const [p, u] = await rich();
  assert.match((await say(p, '.rps rock banana')).text, /nothing played/i);
  assert.match((await say(p, '.rps @b rock 100 banana', ['b@s.whatsapp.net'])).text, /nothing played/i);
  assert.match((await say(p, '.scramble easy banana')).text, /nothing started/i);
  assert.match((await say(p, '.maths easy banana')).text, /nothing started/i);
  assert.equal(u.wallet, 100000000);
  assert.match((await say(p, '.rps rock')).text, /You: rock/);
});
