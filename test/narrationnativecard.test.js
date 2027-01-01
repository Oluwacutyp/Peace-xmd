// Stephanie directives: native card wallets valid in bubble (not
// tappable image), quick list-menus shop/economy/help.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { nativeCardPayloads, interactivePayload, normList, buttonTapId } from '../src/buttons.js';
import { nativeCardContent, sendNativeCard } from '../src/nativecard.js';
import { menuReply } from '../src/menucard.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });
const svg = { type: 'image', buffer: Buffer.from('<svg/>'), mimetype: 'image/svg+xml', caption: 'x' };

test('native SVG card claims in bubble; non-native SVG stays direct', () => {
  const card = nativeCardPayloads({ nativeCard: true, cardTitle: '🌌 Galaxy Wallet',
    text: 'dense wallet body', media: svg,
    buttons: [{ label: '🏦 Deposit All', id: '.deposit all' }] });
  assert.ok(card, 'wallet card payload');
  assert.equal(card[0].interactive.header.hasMediaAttachment, false);
  assert.match(card[0].interactive.body, /dense wallet/);
  assert.equal(card[0].interactive.nativeFlow.buttons[0].id, '.deposit all');
  assert.equal(interactivePayload({ text: 'slot', media: svg, buttons: ['.menu'] }), null);
  assert.ok(interactivePayload({ nativeCard: true, text: 'profile', media: svg, buttons: ['.wallet'] }));
});

test('wallet/balance/profile/help/shop/menu carry card + list doors', async () => {
  const p = mk();
  for (const c of ['.wallet', '.balance', '.profile']) {
    const r = await H(p, c);
    assert.equal(r.nativeCard, true, c);
    assert.ok(nativeCardPayloads(r), c + ' native payload');
  }
  // tapfix2 anti-mix law: single_select + quick_reply in one
  // message couldn't-load on WhatsApp Web (.menu live). Quick
  // doors win; a list rides alone only.
  const help = await H(p, '.help');
  const hp = interactivePayload(help);
  assert.ok(hp.interactive.nativeFlow.buttons
    .every(b => b.type === 'quick_reply'), 'help no mixed flow');
  for (const c of ['.shop', '.shop weapons', '.quicktrade']) {
    const r = await H(p, c);
    const pl = interactivePayload(r);
    assert.ok(pl, c + ' payload');
    assert.ok(!(pl.interactive.nativeFlow.buttons
      .some(b => b.type === 'single_select') &&
      pl.interactive.nativeFlow.buttons
        .some(b => b.type === 'quick_reply')), c + ' no mixed flow');
  }
  const menu = menuReply({ name: 'Peace' });
  const mp = interactivePayload(menu);
  assert.ok(mp.interactive.nativeFlow.buttons.length >= 4,
    'menu doors');
  assert.ok(mp.interactive.nativeFlow.buttons
    .every(b => b.type === 'quick_reply'), 'menu no mixed flow');
});

test('list law: junk/oversize/dup dropped, cap 10, tap resolves', () => {
  const list = normList({ title: 'T'.repeat(99), sections: [{ title: 'S', rows: [
    { id: '.wallet', title: 'Wallet' }, { id: '.wallet', title: 'dup' },
    { id: 'x'.repeat(300), title: 'oversize' }, { id: 42, title: 'junk' },
    ...Array.from({ length: 20 }, (_, i) => ({ id: `.c${i}`, title: `C${i}` })) ] }] });
  const rows = list.sections.flatMap(s => s.rows);
  assert.equal(rows.length, 10);
  assert.equal(rows[0].id, '.wallet');
  assert.ok(list.text.length <= 40);
  assert.equal(normList({ sections: [{ rows: [{ id: '' }] }] }), null);
  assert.equal(normList(null), null);
  assert.equal(buttonTapId({ listResponseMessage: { singleSelectReply: { selectedRowId: '.shop weapons' } } }), '.shop weapons');
  // List alone rides; mixed with quick doors the list drops
  // (anti-mix law, tapfix2).
  const alone = nativeCardContent({ text: 'hi', cardTitle: 'T',
    list: { title: '📋 Doors', sections: [{ title: 'S', rows: [{ id: '.wallet', title: 'Wallet' }] }] } });
  const ab = alone.interactiveMessage.nativeFlowMessage.buttons;
  assert.equal(ab[0].name, 'single_select');
  assert.match(ab[0].buttonParamsJson, /\.wallet/);
  const content = nativeCardContent({ text: 'hi', cardTitle: 'T', buttons: ['.menu'],
    list: { title: '📋 Doors', sections: [{ title: 'S', rows: [{ id: '.wallet', title: 'Wallet' }] }] } });
  const btns = content.interactiveMessage.nativeFlowMessage.buttons;
  assert.deepEqual(btns.map(b => b.name), ['quick_reply']);
});

test('relay fallback: SVG native card relays without prepare', async () => {
  let prepared = false, relayed = null;
  const msg = await sendNativeCard({}, '234@s.whatsapp.net',
    { nativeCard: true, text: 'wallet body', cardTitle: 'Wallet', media: svg, buttons: ['.menu'] },
    { prepare: async () => { prepared = true; return {}; },
      generate: (chat, content) => ({ key: { id: 'M1' }, message: content }),
      relay: async (chat, message) => { relayed = message; },
      userJid: '234@s.whatsapp.net' });
  assert.equal(prepared, false);
  assert.equal(msg.key.id, 'M1');
  assert.equal(relayed.interactiveMessage.header.hasMediaAttachment, false);
  await assert.rejects(sendNativeCard({}, '234@s.whatsapp.net',
    { text: 'x', media: svg, buttons: ['.menu'] },
    { prepare: async () => ({}), generate: () => ({ key: {}, message: {} }),
      relay: async () => {}, userJid: '234@s.whatsapp.net' }), /not header-safe/);
});
