import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProductList, sendProductList, productsCard } from '../src/products.js';
import { buildBizCard } from '../src/vcard.js';
import { walletCardSvg, profileCardSvg, forbesCardSvg } from '../src/walletcard.js';

test('business fields: catalog ids sanitised, deduped, never [object Object]', async () => {
  let relayed;
  const sock = { user: { id: '234@s.whatsapp.net' },
    getCatalog: async () => ({ products: [
      { id: ' A1 ', name: 'Real' }, { id: 'A1' }, { id: { x: 1 } },
      { id: 123 }, null, { id: '' }, { id: 'H1', isHidden: true }] }),
    relayMessage: async (c, m) => { relayed = m; },
    sendMessage: async () => ({ key: { id: 'S' } }) };
  const r = await sendProductList({ sock, chat: '1@g.us', timeoutMs: 100,
    generate: (chat, content) => ({ key: { id: 'X' }, message: content }) });
  assert.equal(r.source, 'bot catalog');
  assert.deepEqual(
    relayed.listMessage.productListInfo.productSections[0].products.map(p => p.productId),
    ['A1', '123']);
  assert.throws(() => buildProductList({ products: [null], botJid: '234@s.whatsapp.net' }),
    /valid product/);
  assert.throws(() => buildProductList({ products: [{ id: 'A' }], botJid: '@s.whatsapp.net' }),
    /business owner/);
  assert.match(productsCard([null], 'bot catalog'), /Galaxy Pass/);
});

test('business fields: relay and fallback failure named, not thrown silent', async () => {
  const sock = { user: { id: '234@s.whatsapp.net' },
    getCatalog: async () => ({ products: [{ id: 'A1', name: 'Real' }] }),
    relayMessage: async () => { throw new Error('relay down'); },
    sendMessage: async () => { throw new Error('send down'); } };
  const r = await sendProductList({ sock, chat: '1@g.us', timeoutMs: 100,
    generate: (chat, content) => ({ key: { id: 'X' }, message: content }) });
  assert.equal(r.ok, false);
  assert.match(r.error, /relay down/);
  assert.match(r.fallbackError, /send down/);
});

test('business fields: showcase send failure named in error, not silent', async () => {
  const sock = { user: { id: '234@s.whatsapp.net' },
    sendMessage: async () => { throw new Error('send down'); } };
  const r = await sendProductList({ sock, chat: '1@g.us', timeoutMs: 100,
    generate: (chat, content) => ({ key: { id: 'X' }, message: content }) });
  assert.equal(r.ok, false);
  assert.equal(r.source, 'Peace showcase');
  assert.match(r.error, /send down/);
  assert.match(r.fallbackError, /send down/);
  assert.equal(r.msgId, null);
});

test('business fields: bizcard pills named error, deduped, description bounded', () => {
  assert.throws(() => buildBizCard({ number: '2348012345678', pills: 'chat' }),
    /pills must be an array/);
  const card = buildBizCard({ number: '2348012345678', pills: [2, 'chat', 3],
    description: 'x\nFN:evil;' + 'y'.repeat(5000) });
  assert.deepEqual(
    card.contextInfo.businessInteractionPills.pills.map(p => p.pillType), [2, 3]);
  assert.ok(card.vcard.length < 600);
  assert.equal(card.vcard.split('\n').filter(l => l.startsWith('FN:')).length, 1);
});

test('wallet card: forged fields clamped and escaped, never crash', () => {
  const svg = walletCardSvg({ name: 'A', netWorth: NaN, wallet: Infinity,
    bank: -1, assets: '9', stones: null, qi: undefined, cores: 1e21,
    bounty: -5, chaos: -2, level: '<script>', realm: '<b>' });
  assert.doesNotMatch(svg, /NaN|Infinity|<script>|<b>/);
  assert.match(svg, /BOUNTY HEAT 0%/);
  assert.doesNotMatch(profileCardSvg({ name: 'A', level: '<x>', xp: NaN,
    netWorth: Infinity, wins: '<', losses: 0, atk: '<', def: 0,
    wallet: 0, bank: 0 }), /<x>|NaN|Infinity/);
  assert.match(forbesCardSvg('nope'), /No players yet/);
});
