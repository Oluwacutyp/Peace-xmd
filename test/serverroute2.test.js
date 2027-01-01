import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sendProductList, normalizeCatalogRoute } from '../src/products.js';

const base = () => {
  const sent = [];
  return { sent, sock: {
    user: { id: '2348000000000:1@s.whatsapp.net' },
    sendMessage: async (chat, msg) => { sent.push(msg); return { key: { id: 'm1' } }; },
  } };
};
const noSleep = async () => {};

test('retryable catalog error retries once then succeeds', async () => {
  const { sock, sent } = base(); let calls = 0;
  sock.getCatalog = async () => { calls++;
    if (calls === 1) throw new Error('429 rate limited');
    return { products: [{ id: 'P1', name: 'Real' }] }; };
  const r = await sendProductList({ sock, chat: 'c', sleep: noSleep });
  assert.equal(calls, 2);
  assert.equal(r.attempts, 2);
  assert.match(sent[0].text, /Real/);
});

test('non-retryable catalog error never retries', async () => {
  const { sock } = base(); let calls = 0;
  sock.getCatalog = async () => { calls++; throw new Error('403 auth'); };
  const r = await sendProductList({ sock, chat: 'c', sleep: noSleep });
  assert.equal(calls, 1);
  assert.equal(r.routeError, 'catalog_auth');
});

test('pagination total surfaced, never silently truncated', async () => {
  const { sock, sent } = base();
  sock.getCatalog = async () => ({ total: 99, products: [{ id: 'P1', name: 'Real' }] });
  const r = await sendProductList({ sock, chat: 'c', sleep: noSleep });
  assert.equal(r.total, 99);
  assert.equal(r.truncated, true);
  assert.match(sent[0].text, /Showing 1 of 99/);
  const bad = normalizeCatalogRoute({ total: 99.5, products: [{ id: 'P1' }] }, {});
  assert.equal(bad.total, null);
});
