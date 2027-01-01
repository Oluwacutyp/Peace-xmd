import test from 'node:test';
import assert from 'node:assert/strict';
import { channelPayload } from '../src/nativecard.js';
import { boundPayload } from '../src/lowmem.js';
import { sendProductList } from '../src/products.js';

test('wiring2: channel payload bounded, oversize media honest text', () => {
  const big = channelPayload({ text: 'x'.repeat(3000),
    media: { buffer: Buffer.alloc(2000), mimetype: 'image/png' } }, { maxMediaBytes: 1000 });
  assert.equal(big.image, undefined);
  assert.match(big.text, /media omitted/);
  assert.ok(big.text.length <= 4096);
  const cap = channelPayload({ text: 'y'.repeat(3000),
    media: { buffer: Buffer.from('x'), mimetype: 'image/png' } });
  assert.ok(cap.caption.length <= 1024);
  assert.match(cap.caption, /truncated/);
  // boundPayload counts buffers by length, not JSON expansion
  assert.equal(boundPayload({ image: Buffer.alloc(1000), caption: 'hi' },
    { maxBytes: 2000 }).ok, true);
  assert.equal(boundPayload({ image: Buffer.alloc(5000) },
    { maxBytes: 2000 }).error, 'payload_too_large');
});

test('wiring2: catalog route live caller drops foreign/bad, honest fallback', async () => {
  let relayed;
  const sock = { user: { id: '234@s.whatsapp.net' },
    getCatalog: async () => ({ total: 99, products: [
      { id: 'A1', name: 'Real @1234567', price: 0, currency: 'ngn' },
      { id: 'F1', name: 'Foreign', businessId: '999', price: 5 },
      { id: 'B1', name: 'Bad', price: -1 },
      { id: 'H1', name: 'Hidden', isHidden: true }] }),
    relayMessage: async (c, m) => { relayed = m; },
    sendMessage: async () => ({ key: { id: 'S' } }) };
  const r = await sendProductList({ sock, chat: '1@g.us', timeoutMs: 100,
    generate: (chat, content) => ({ key: { id: 'X' }, message: content }) });
  assert.equal(r.source, 'bot catalog');
  assert.deepEqual(relayed.listMessage.productListInfo.productSections[0]
    .products.map(p => p.productId), ['A1']);
  assert.equal(r.dropped.foreign_business, 1);
  // catalog throws 429 -> labelled showcase, route error named
  let sentText;
  const sock2 = { user: { id: '234@s.whatsapp.net' },
    getCatalog: async () => { throw new Error('429 rate'); },
    sendMessage: async (c, m) => { sentText = m.text; return { key: { id: 'S' } }; } };
  const r2 = await sendProductList({ sock: sock2, chat: '1@g.us', timeoutMs: 100,
    generate: (chat, content) => ({ key: { id: 'X' }, message: content }) });
  assert.equal(r2.routeError, 'catalog_rate');
  assert.match(sentText, /not this business's live products|Showcase/);
});
