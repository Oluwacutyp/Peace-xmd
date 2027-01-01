import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCatalogRoute, classifyRouteError, safeImageUrl, sendProductList } from '../src/products.js';

// Adversarial catalog route (Merlin hardest): retry storm, total
// lies, foreign-business field variants, id truncation, private
// image hosts, classify substrings.
test('serverroute3: retries bounded even when caller asks Infinity', async () => {
  let calls = 0;
  const sock = { user: { id: '234:1@s.whatsapp.net' },
    getCatalog: async () => { calls++; throw new Error('HTTP 429 rate-limit'); },
    sendMessage: async () => ({ key: { id: 'm' } }) };
  const r = await sendProductList({ sock, chat: 'c', retries: Infinity, sleep: async () => {} });
  assert.ok(calls <= 3, `calls ${calls}`);
  assert.equal(r.routeError, 'catalog_rate');
});
test('serverroute3: truncation and total lies named honestly', () => {
  const list = Array.from({ length: 40 }, (_, i) => ({ id: 'P' + i, name: 'n' + i }));
  let r = normalizeCatalogRoute({ products: list });
  assert.equal(r.truncated, true);
  assert.match(r.cardText, /capped|more/i);
  r = normalizeCatalogRoute({ products: list, total: 30 }); // total < received = lie
  assert.equal(r.total, null);
  assert.equal(r.truncated, true);
  r = normalizeCatalogRoute({ products: list.slice(0, 5), total: 1000000000000000 });
  assert.equal(r.total, null);
  r = normalizeCatalogRoute({ products: list.slice(0, 5), total: 12 });
  assert.equal(r.total, 12); assert.equal(r.truncated, true);
  assert.match(r.cardText, /Showing 5 of 12/);
});
test('serverroute3: foreign business under any field name dropped, own jid kept', () => {
  for (const e of [{ id: 'A', business_id: '999' }, { id: 'B', ownerJid: '999@s.whatsapp.net' },
                   { id: 'C', businessJid: '999:2@s.whatsapp.net' }]) {
    const r = normalizeCatalogRoute({ products: [e] }, { businessId: '234' });
    assert.equal(r.ok, false, JSON.stringify(e));
    assert.equal(r.dropped.foreign_business, 1);
  }
  const own = normalizeCatalogRoute(
    { products: [{ id: 'D', businessId: '234:1@s.whatsapp.net', name: 'd' }] }, { businessId: '234' });
  assert.equal(own.ok, true);
});
test('serverroute3: long ids rejected not truncated, id-as-name sanitized', () => {
  const long = 'A'.repeat(64);
  const r = normalizeCatalogRoute({ products: [
    { id: long + '1', name: 'one' }, { id: long + '2', name: 'two' }] });
  assert.equal(r.products.length, 2); // distinct, neither truncated into the other
  assert.ok(r.products.every(p => p.id.length === 65));
  const evil = normalizeCatalogRoute({ products: [{ id: '@2348012345678\u202Eevil\nfake' }] });
  assert.doesNotMatch(evil.products[0].name, /@2348|\u202E|\n/);
});
test('serverroute3: private image hosts refused, classify word-boundaried', () => {
  for (const u of ['https://127.0.0.1/x.png', 'https://[::1]/x', 'https://169.254.169.254/l',
                   'https://2130706433/x', 'https://localhost/x', 'https://10.0.0.5/x',
                   'https://192.168.1.1/x', 'https://[fe80::1]/x', 'https://box.local/x'])
    assert.equal(safeImageUrl(u), null, u);
  assert.ok(safeImageUrl('https://cdn.example.com/x.png'));
  assert.equal(classifyRouteError(new Error('generated failure')), 'catalog_malformed');
  assert.equal(classifyRouteError(new Error('4030 items')), 'catalog_malformed');
  assert.equal(classifyRouteError(new Error('HTTP 429')), 'catalog_rate');
  assert.equal(classifyRouteError(new Error('rate-limit exceeded')), 'catalog_rate');
});
