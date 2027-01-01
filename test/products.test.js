import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProductList, sendProductList, PEACE_PRODUCTS, productsCard } from '../src/products.js';

test('build native product list: listType2, biz node shape, galaxy header', () => {
  const { content, additionalNodes } = buildProductList({
    products: [{ id: 'A1', name: 'Galaxy Pass' }], botJid: '234@s.whatsapp.net',
    thumb: Buffer.from('t'), source: 'bot catalog' });
  const lm = content.listMessage;
  assert.equal(lm.listType, 2);
  assert.equal(lm.buttonText, 'View products');
  assert.equal(lm.productListInfo.businessOwnerJid, '234@s.whatsapp.net');
  assert.equal(lm.productListInfo.productSections[0].products[0].productId, 'A1');
  assert.ok(lm.productListInfo.headerImage.jpegThumbnail);
  assert.deepEqual(additionalNodes, [{ tag: 'biz', attrs: {}, content: [{ tag: 'list', attrs: { v: '2', type: 'product_list' } }] }]);
});

test('catalog first, hidden filtered; no catalog = honest Peace products', async () => {
  const calls = [];
  const sock = { user: { id: '234:1@s.whatsapp.net' }, waUploadToServer: async () => ({}),
    getCatalog: async () => ({ products: [{ id: 'P1', name: 'Real' }, { id: 'P2', isHidden: true }] }),
    relayMessage: async (c, m, o) => calls.push([m, o]),
    sendMessage: async (c, m) => calls.push(['send', m]) };
  const prepare = async () => ({ imageMessage: { jpegThumbnail: Buffer.from('t') } });
  const generate = (chat, content) => ({ key: { id: 'ID1', remoteJid: chat }, message: content });
  const r = await sendProductList({ sock, chat: '1@g.us', headerImage: Buffer.from('i'), prepare, generate });
  assert.equal(r.source, 'bot catalog'); assert.equal(r.count, 1);
  assert.equal(calls[0][0].listMessage.productListInfo.productSections[0].products[0].productId, 'P1');

  const noCat = { ...sock, getCatalog: async () => { throw new Error('no biz'); } };
  calls.length = 0;
  const r2 = await sendProductList({ sock: noCat, chat: '1@g.us', headerImage: Buffer.from('i'), prepare, generate });
  assert.match(r2.source, /Peace/); assert.equal(r2.count, PEACE_PRODUCTS.length);
  // No real catalog: invented ids render as broken placeholder
  // tiles, so showcase is the honest text card, never a relay.
  assert.equal(calls[0][0], 'send');
  assert.match(calls[0][1].text, /catalog/i);
  assert.match(productsCard(PEACE_PRODUCTS, r2.source), /Galaxy Pass/);
});

test('relay failure falls back to text card, never silent', async () => {
  const calls = [];
  const sock = { user: { id: '234@s.whatsapp.net' }, waUploadToServer: async () => ({}),
    relayMessage: async () => { throw new Error('no'); },
    sendMessage: async (c, m) => calls.push(m) };
  const r = await sendProductList({ sock, chat: '1@g.us', headerImage: Buffer.from('i'),
    prepare: async () => ({ imageMessage: {} }),
    generate: (chat, content) => ({ key: { id: 'X' }, message: content }) });
  assert.equal(r.fallback, true);
  assert.match(calls[0].text, /Peace-xmd Products/);
});
