import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { renderDisplayNames, cleanDisplayName } from '../src/nametag.js';

const users = {
  '2348000000002@s.whatsapp.net': { name: 'Stephanie Devon' },
  '12345678901234@lid': { name: 'Lid Person' },
  '2348000000003@s.whatsapp.net': { name: 'Player' },
  '2348000000004@s.whatsapp.net': { name: '' },
  '2348000000005@s.whatsapp.net': { name: '*Bold* @Evil\nName' },
};

test('displaynames: known @digits renders @Name, mention JID intact', () => {
  const r = renderDisplayNames(
    { text: '💸 → @2348000000002 paid', mentions: ['2348000000002@s.whatsapp.net'] },
    users);
  assert.equal(r.text, '💸 → @Stephanie Devon paid');
  assert.deepEqual(r.mentions, ['2348000000002@s.whatsapp.net']);
});

test('displaynames: LID digits render name and tag the LID', () => {
  const r = renderDisplayNames({ text: '⚠️ @12345678901234 warned', mentions: [] }, users);
  assert.equal(r.text, '⚠️ @Lid Person warned');
  assert.deepEqual(r.mentions, ['12345678901234@lid']);
});

test('displaynames: unknown / Player / nameless keep honest @digits', () => {
  const r = renderDisplayNames(
    { text: '@2348999999999 @2348000000003 @2348000000004', mentions: [] }, users);
  assert.equal(r.text, '@2348999999999 @2348000000003 @2348000000004');
  assert.deepEqual(r.mentions, []);
});

test('displaynames: hostile names sanitized, email-like text untouched', () => {
  const r = renderDisplayNames(
    { text: 'hi @2348000000005 mail x@2348000000002', mentions: [] }, users);
  assert.equal(r.text, 'hi @Bold Evil Name mail x@2348000000002');
  assert.equal(cleanDisplayName('1234567'), '');
  assert.equal(cleanDisplayName('🔥🔥'), '');
});

test('displaynames: caption and button labels render, ids untouched', () => {
  const r = renderDisplayNames({
    text: 'card @2348000000002',
    media: { caption: 'card @2348000000002' },
    buttons: [{ label: 'Pay @2348000000002', id: '.give Stephanie 100' }],
    mentions: [],
  }, users);
  assert.equal(r.media.caption, 'card @Stephanie Devon');
  assert.equal(r.buttons[0].label, 'Pay @Stephanie Devon');
  assert.equal(r.buttons[0].id, '.give Stephanie 100');
});

test('displaynames: engine reply names the person (.addmoney surface)', async () => {
  const p = new Peace({ rng: () => 0.5, owner: '2348000000001' });
  const say = (text, extra = {}) => p.handle({
    from: '2348000000001@s.whatsapp.net', name: 'Ada',
    chat: '2348000000001@s.whatsapp.net', isGroup: false, text, ...extra });
  await say('.wallet');
  p.user('2348000000002@s.whatsapp.net', 'Stephanie');
  const r = await say('.addmoney Stephanie 100');
  assert.match(r.text, /@Stephanie \(wallet/);
  assert.doesNotMatch(r.text, /@2348000000002/);
  assert.ok(r.mentions.includes('2348000000002@s.whatsapp.net'));
});

test('displaynames: no-tag reply returned untouched', () => {
  const r = { text: 'plain reply', mentions: [] };
  assert.equal(renderDisplayNames(r, users), r);
  assert.equal(renderDisplayNames(null, users), null);
});
