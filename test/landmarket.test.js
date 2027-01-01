import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace, priceOf, findItem } from '../src/engine.js';
const mk = () => new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
test('land market native card: image, plots/rent/yield, fallback note, actions', async () => {
  const p = mk(); const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const r = await say('.land');
  assert.equal(r.nativeCard, true); assert.match(r.cardTitle, /Land|Real Estate/);
  assert.equal(r.media.mimetype, 'image/jpeg'); assert.ok(r.media.buffer.length > 10000);
  assert.match(r.text, /Yaba Plot/); assert.match(r.text, /rent .*\/day/); assert.match(r.text, /yield/i);
  assert.match(r.text, /Auto Bank Vault Fallback/);
  assert.deepEqual(r.buttons.map(b => b.id ?? b), ['.buy yaba', '.rent', '.wallet']);
});
test('buy pulls bank fallback honestly when pocket low', async () => {
  const p = mk(); const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register'); p.user('a@s.whatsapp.net').wallet = 500000; await say('.deposit 450000'); // wallet 50k, bank 450k
  const r = await say('.buy yaba');
  const price = priceOf(findItem('yaba')); // season-priced, shown=applied
  assert.ok(r.text.includes(`Bank Vault Fallback pulled ₦${(price - 50000).toLocaleString()}`), r.text);
  const w = await say('.wallet'); assert.match(w.text, /Wallet ₦0/);
  assert.ok(w.text.includes(`Bank ₦${(450000 - (price - 50000)).toLocaleString()}`), w.text);
  const l = await say('.land'); assert.match(l.text, /owned 1|Yaba Plot ×1/);
});
test('buy refuses when pocket+bank insufficient, no partial pull', async () => {
  const p = mk(); const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const r = await say('.buy banana');
  assert.match(r.text, /Need/); const w = await say('.wallet'); assert.match(w.text, /Wallet ₦100,000/);
});
