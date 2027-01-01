import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace, GOLD_PRICE } from '../src/engine.js';
test('buygold: price gate, grant, gold name on forbes/profile, owner self-label action', async () => {
  const p = new Peace({ file: `/tmp/peace-goldtier-test-${process.pid}-${Date.now()}.json`, owner: '111@s.whatsapp.net' });
  let r = await p.handle({ from: '222@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text: '.buygold', isGroup: true });
  assert.ok(r.text.includes('short'));
  p.withChatScope('g@g.us', true, () => { p.user('222@s.whatsapp.net').wallet = GOLD_PRICE + 1000; }); // group realm wallet
  r = await p.handle({ from: '222@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text: '.buygold', isGroup: true });
  assert.ok(r.text.includes('GOLD TIER UNLOCKED') && r.text.includes('👑 𝔄𝔇𝔄 ✨'));
  assert.equal(r.action, undefined); // bot cannot set another member's tag — honest
  p.withChatScope('g@g.us', true, () => { p.user('222@s.whatsapp.net').wallet = 500000000; }); // above Forbes $300k (₦465M) entry gate
  r = await p.handle({ from: '222@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text: '.forbes', isGroup: true });
  assert.ok(r.text.includes('👑 Ada ✨'));
  p.withChatScope('g@g.us', true, () => { p.user('111@s.whatsapp.net', 'Peace').wallet = GOLD_PRICE + 1000; });
  r = await p.handle({ from: '111@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text: '.buygold', isGroup: true });
  assert.equal(r.action.type, 'adminbadge');
  assert.equal(r.action.label, '👑 𝔓𝔈𝔄ℭ𝔈 ✨');
});
