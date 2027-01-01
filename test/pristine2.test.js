import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace, GOLD_PRICE , priceOf, findCar } from '../src/engine.js';
// Pristine fails root cause: starter is ₦100k (not ₦500k) so a Camry
// (₦350k) is honestly unaffordable unfunded; group wallets are realm-
// scoped, so funding via bare p.user() (Arena) never reaches a group.
test('cars: unfunded buycar short honestly, funded buy + daily upkeep', async () => {
  const p = new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5 });
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const short = await say('.buycar camry');
  assert.ok(short.text.includes(`Need ₦${priceOf(findCar('camry')).toLocaleString()}`), short.text); // season-priced
  assert.equal(p.user('a@s.whatsapp.net').wallet, 100000);
  p.user('a@s.whatsapp.net').wallet = 1000000;
  const b = await say('.buycar camry');
  assert.equal(b.nativeCard, true); assert.match(b.text, /Camry/);
  const d = await say('.daily');
  assert.match(d.text, /upkeep/i);
});
test('buygold: group realm wallet funds unlock, Arena untouched', async () => {
  const p = new Peace({ owner: '111@s.whatsapp.net' });
  p.withChatScope('g@g.us', true, () => { p.user('222@s.whatsapp.net', 'Ada').wallet = GOLD_PRICE + 1000; });
  const r = await p.handle({ from: '222@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text: '.buygold', isGroup: true });
  assert.ok(r.text.includes('GOLD TIER UNLOCKED'));
  assert.equal(r.action, undefined);
});
