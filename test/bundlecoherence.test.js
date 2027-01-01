import test from 'node:test';
import assert from 'node:assert/strict';
import { checkOutputCoherence } from '../src/coherence.js';
import { normalizeCatalogRoute, classifyRouteError, productsCard } from '../src/products.js';
import { memLevel, nextDegrade, conversionDecision, boundPayload, vvRevealDecision } from '../src/lowmem.js';

test('bundle: coherence lint flags leaks, honest cards clear', () => {
  assert.ok(checkOutputCoherence('Wallet [object Object] NaN', { kind: 'wallet' }).includes('object_object_leak'));
  assert.deepEqual(checkOutputCoherence('👛 Wallet — Group realm\n🪙 1,000 coins', { kind: 'wallet' }), []);
  assert.ok(checkOutputCoherence('deleted itself (60%) Winner: A', { kind: 'ghost_close', deleted: false, tally: null })
    .includes('deletion_claimed_not_deleted'));
  // legit user content guard
  assert.deepEqual(checkOutputCoherence('note: null and free are words', { kind: 'generic', userContent: true }), []);
});

test('bundle: catalog route untrusted server fields', () => {
  const r = normalizeCatalogRoute({ total: 0, products: [
    { id: 'A', name: 'Hi @1234567 ‮x', price: 0, currency: 'ngn', imageUrl: 'javascript:alert(1)' },
    { id: 'B', name: 'Foreign', businessId: '999', price: 5 },
    { id: 'C', name: 'Bad', price: -1 },
  ] }, { businessId: '234', showcase: [{ id: 'S', name: 'Show' }] });
  assert.equal(r.ok, true); assert.equal(r.products.length, 1);
  assert.equal(r.products[0].imageUrl, null); assert.equal(r.products[0].priceIsZero, true);
  assert.ok(!r.products[0].name.includes('@1234567'));
  assert.equal(r.dropped.foreign_business, 1); assert.equal(r.dropped.bad_price, 1);
  assert.equal(r.total, null);
  const f = normalizeCatalogRoute(null, { showcase: [{ id: 'S', name: 'Show' }] });
  assert.match(f.cardText, /not this business's live products/);
  assert.equal(classifyRouteError(new Error('429 rate')), 'catalog_rate');
  assert.ok(!/free/i.test(productsCard([{ id: 'A', name: 'A', price: 0 }], 'bot catalog')));
});

test('bundle: lowmem + mediaconv decisions honest', () => {
  assert.equal(memLevel(null).level, 'unknown');
  assert.equal(nextDegrade(true, 400), true); assert.equal(nextDegrade(true, 100), false);
  assert.equal(conversionDecision('sticker', { bytes: 1e6 }, { rssMb: 750 }).action, 'defer');
  assert.equal(conversionDecision('waveform', { bytes: 1e6, seconds: 60 }, { rssMb: 550 }).action, 'degrade');
  assert.equal(conversionDecision('document', { bytes: 1e6, pages: 10 }, { rssMb: 100 }).action, 'allow');
  assert.equal(boundPayload({ items: Array(60).fill(1) }).payload.truncated, true);
  assert.equal(vvRevealDecision({ mem: { level: 'hard' } }).reveal, false);
});
