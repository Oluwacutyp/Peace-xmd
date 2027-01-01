// Native card / products / poll coherence: no sliced tap ids,
// no identity in titles, no silent media/feature drops, channel
// actions named instead of relayed into void.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normButtons, nativeCardPayloads } from '../src/buttons.js';
import { nativeCardContent, channelPayload, bizNodesFor,
  sendNativeCard } from '../src/nativecard.js';
import { parsePollArgs, sendPollV6 } from '../src/pollv6.js';
import { buildProductList, productsCard, normalizeProducts,
  sendProductList } from '../src/products.js';

test('button ids over 256 rejected, never sliced into another command', () => {
  assert.deepEqual(normButtons([{ label: 'X', id: '.' + 'a'.repeat(300) }]), []);
  assert.equal(normButtons(['.ping'])[0].id, '.ping');
  assert.equal(nativeCardPayloads({ text: 'x', nativeCard: true, buttons: [] }), null);
});

test('native card title/mentions/media shape honest', () => {
  const c = nativeCardContent({ text: 'x', buttons: ['.ping'],
    cardTitle: 'Call +234 801 234 5678 ' + 'a'.repeat(70) + '😀b' },
    { imageMessage: { a: 1 }, videoMessage: { b: 2 } },
    ['@s.whatsapp.net', '@lid', 'a b@s.whatsapp.net', '2348012345678:5@s.whatsapp.net']);
  const h = c.interactiveMessage.header;
  assert.ok(!/234|@s\.whatsapp/.test(h.title));
  assert.ok(!/[\ud800-\udbff]$/.test(h.title));
  assert.deepEqual(Object.keys(h).filter(k => k.endsWith('Message')), ['imageMessage']);
  assert.deepEqual(c.interactiveMessage.contextInfo.mentionedJid,
    ['2348012345678@s.whatsapp.net']);
  assert.deepEqual(bizNodesFor('status@broadcast').map(n => n.tag), ['biz']);
  assert.match(channelPayload({ text: 'hi',
    media: { buffer: Buffer.alloc(0), mimetype: 'image/png' } }).text, /omitted/);
  assert.match(channelPayload({ text: 'hi',
    media: { filePath: '/tmp', mimetype: 'image/png' } }).text, /omitted/);
});

test('sendNativeCard: unsafe media throws to fallback, mime normalized', async () => {
  const deps = { prepare: async () => ({ imageMessage: {} }),
    generate: (c, content) => ({ message: content, key: { id: '1' } }),
    relay: async () => {}, userJid: '2348012345678@s.whatsapp.net' };
  const sock = { waUploadToServer: 1 };
  await assert.rejects(sendNativeCard(sock, '1@g.us',
    { text: 'x', buttons: ['.ping'],
      media: { filePath: '/tmp/x.png', mimetype: 'image/png' } }, deps),
    /not header-safe/);
  await assert.rejects(sendNativeCard(sock, '1@g.us',
    { text: 'x', buttons: ['.ping'],
      media: { buffer: Buffer.alloc(17e6), mimetype: 'image/png' } }, deps),
    /not header-safe/);
  const ok = await sendNativeCard(sock, '1@g.us',
    { text: 'x', buttons: ['.ping'],
      media: { buffer: Buffer.from('x'), mimetype: 'IMAGE/PNG; x=1' } }, deps);
  assert.equal(ok.message.interactiveMessage.header.hasMediaAttachment, true);
});

test('poll flags/options validated, question words kept', () => {
  assert.match(parsePollArgs('Q? | A | B --ends 0m').error, /between/);
  assert.match(parsePollArgs('Q? | A | B --multi 0').error, /--multi/);
  assert.match(parsePollArgs('Q? | A | B --multi 9').error, /--multi/);
  assert.match(parsePollArgs('Q? | A | A | B').error, /Duplicate/);
  assert.match(parsePollArgs('Q? | ' +
    Array.from({ length: 13 }, (_, i) => 'O' + i).join(' | ')).error, /max 12/);
  assert.match(parsePollArgs('Q? | A | B --bogus').error, /Unknown poll flag/);
  const q = parsePollArgs('Is --hide good? | Yes | No');
  assert.equal(q.question, 'Is --hide good?'); assert.equal(q.hide, false);
  assert.equal(parsePollArgs('Q? | A | B --hide --ends 24h').hide, true);
});

test('poll V6 fallback names dropped features; LID participant kept', async () => {
  const sent = [];
  const sock = { user: { id: '123456789012345:2@lid' },
    relayMessage: async () => { throw new Error('no v6'); },
    sendMessage: async (c, m) => { sent.push(m); return { key: { id: '9' } }; } };
  const r = await sendPollV6({ sock, chat: '120@g.us',
    poll: { question: 'Q', options: ['A', 'B'], hide: true,
      endsMs: 3600000, selectable: 1 } });
  assert.equal(r.fallback, true);
  assert.deepEqual(r.dropped, ['hidden names', 'end time']);
  assert.equal(sent[0].poll.name, 'Q');
});

test('products owner/thumb/price honesty', async () => {
  assert.throws(() => buildProductList({ products: [{ id: 'x' }],
    botJid: '012@s.whatsapp.net' }), /business owner/);
  const junk = buildProductList({ products: [{ id: 'x' }],
    botJid: '2348012345678@s.whatsapp.net', thumb: 'notbuffer' });
  assert.equal(junk.content.listMessage.productListInfo.headerImage, undefined);
  assert.match(productsCard([{ id: 'x', name: 'Free', price: 0, currency: 'NGN' }],
    'bot catalog'), /NGN 0/);
  assert.ok(!/[\ud800-\udbff]$/.test(
    normalizeProducts([{ id: 'x', name: 'a'.repeat(79) + '😀b' }])[0].name));
  // LID session cannot dress its id as a phone business owner:
  // relay never happens, honest text fallback instead.
  let relayed = false; const sent = [];
  const r = await sendProductList({
    sock: { user: { id: '123456789012345@lid' },
      getCatalog: async () => ({ products: [{ id: 'p1', name: 'P' }] }),
      relayMessage: async () => { relayed = true; },
      sendMessage: async (c, m) => { sent.push(m); return { key: { id: '1' } }; } },
    chat: '120@g.us',
    generate: (c, content) => ({ message: content, key: { id: '2' } }) });
  assert.equal(relayed, false); assert.equal(r.fallback, true);
  assert.match(sent[0].text, /Peace-xmd Products/);
});

test('whatsapp channel strips poll/products actions, poll fallback noted', () => {
  const wa = readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /\['poll', 'ghostpoll', 'products'\]/);
  assert.match(wa, /can't post in a channel/);
  assert.match(wa, /Poll sent as a normal poll/);
});
