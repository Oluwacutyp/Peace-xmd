import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderDisplayNames, cleanDisplayName } from '../src/nametag.js';
const users = {
  '2348000000002@s.whatsapp.net': { name: 'Stephanie Devon' },
  '2348000000006@s.whatsapp.net': { name: 'Evil\u202eName\u200bX' },
};
test('namenotjid: bidi/ZW display names cleaned', () => {
  assert.equal(cleanDisplayName('Evil\u202eName\u200bX'), 'Evil Name X');
  const r = renderDisplayNames({ text: 'hi @2348000000006', mentions: [] }, users);
  assert.equal(r.text, 'hi @Evil Name X');
});
test('namenotjid: card/poll/native/list surfaces render names, ids untouched', () => {
  const r = renderDisplayNames({
    text: 'hi @2348000000002', cardTitle: 'Pay @2348000000002',
    poll: { question: 'Best @2348000000002?', options: ['@2348000000002', 'No'] },
    nativeCard: { title: '@2348000000002', body: 'for @2348000000002' },
    sections: [{ title: '@2348000000002', rows: [{ id: '.x @2348000000002', title: '@2348000000002', description: 'by @2348000000002' }] }],
    buttons: [{ label: 'Pay @2348000000002', id: '.give @2348000000002' }],
    mentions: [] }, users);
  assert.equal(r.cardTitle, 'Pay @Stephanie Devon');
  assert.equal(r.poll.question, 'Best @Stephanie Devon?');
  assert.deepEqual(r.poll.options, ['@Stephanie Devon', 'No']);
  assert.equal(r.nativeCard.title, '@Stephanie Devon');
  assert.equal(r.nativeCard.body, 'for @Stephanie Devon');
  assert.equal(r.sections[0].rows[0].title, '@Stephanie Devon');
  assert.equal(r.sections[0].rows[0].description, 'by @Stephanie Devon');
  assert.equal(r.sections[0].rows[0].id, '.x @2348000000002');
  assert.equal(r.buttons[0].id, '.give @2348000000002');
  assert.ok(r.mentions.includes('2348000000002@s.whatsapp.net'));
});
test('namenotjid: known raw JID renders name, unknown kept honest', () => {
  const r = renderDisplayNames(
    { text: 'user 2348000000002@s.whatsapp.net vs 2348999999999@s.whatsapp.net', mentions: [] }, users);
  assert.equal(r.text, 'user @Stephanie Devon vs 2348999999999@s.whatsapp.net');
  assert.ok(r.mentions.includes('2348000000002@s.whatsapp.net'));
});
