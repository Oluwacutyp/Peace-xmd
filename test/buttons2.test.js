import test from 'node:test'; import assert from 'node:assert/strict';
import { interactivePayload, interactiveContent, nativeCardPayloads, normButtons, replyButtons, buttonTapId } from '../src/buttons.js';
const BIDI = '\u202e', CTL = '\u0001';
test('normButtons refuses garbage, dedupes, cleans label/id', () => {
  assert.deepEqual(normButtons([null, '.menu', '.menu']), [{ label: '🥷 Menu', id: '.menu' }]);
  assert.deepEqual(normButtons('.menu'), []);
  assert.deepEqual(normButtons([{ label: 'X', id: { evil: 1 } }]), []);
  assert.deepEqual(normButtons([{ label: 'X', id: '.x ' + 'a'.repeat(500) }]), []); // oversize id rejected, never sliced into a different command
  const b = normButtons([{ label: 'Pay' + BIDI + 'evil' + CTL, id: '.pay' }])[0];
  assert.ok(!b.label.includes(BIDI) && !b.label.includes(CTL));
  assert.deepEqual(replyButtons({ choices: [null] }), []);
});
test('mentions DM-only deduped capped, body/title bounded', () => {
  const p = interactivePayload({ text: 'a'.repeat(20000), buttons: ['.menu'] },
    ['1@g.us', '2@newsletter', '3@s.whatsapp.net', '3@s.whatsapp.net']);
  assert.deepEqual(p.mentions, ['3@s.whatsapp.net']);
  assert.ok(p.interactive.body.length <= 4096 && p.interactive.body.includes('truncated'));
  assert.equal(interactivePayload({ text: 'hi', buttons: ['.menu'] }, '3@s.whatsapp.net').mentions, undefined);
  const c = interactiveContent('hi', ['.menu'], ['1@g.us']);
  assert.equal(c.interactiveMessage.contextInfo, undefined);
  const [card] = nativeCardPayloads({ nativeCard: 1, text: 'hi', buttons: ['.menu'], cardTitle: 'T' + BIDI + 'x'.repeat(500) });
  assert.ok(card.interactive.header.title.length <= 80 && !card.interactive.header.title.includes(BIDI));
});
test('header media law: svg/string/huge refused, upper mime rides', () => {
  const base = { text: 'hi', buttons: ['.menu'] };
  assert.equal(interactivePayload({ ...base, media: { buffer: Buffer.from('<svg/>'), mimetype: 'image/svg+xml' } }), null);
  assert.equal(interactivePayload({ ...base, media: { buffer: 'nope', mimetype: 'image/png' } }), null);
  assert.equal(interactivePayload({ ...base, media: { buffer: Buffer.alloc(17e6), mimetype: 'image/png' } }), null);
  assert.ok(interactivePayload({ ...base, media: { buffer: Buffer.from('x'), mimetype: 'IMAGE/PNG' } }).interactive.header.image);
});
test('tap id string-only bounded, label surrogate-safe', () => {
  const tap = { interactiveResponseMessage: { nativeFlowResponseMessage: { paramsJson: JSON.stringify({ id: { evil: 1 } }) } } };
  assert.equal(buttonTapId(tap), '');
  assert.equal(buttonTapId({ buttonsResponseMessage: { selectedButtonId: 'a'.repeat(5000) } }), '');
  assert.equal(buttonTapId({ buttonsResponseMessage: { selectedButtonId: '.menu games' } }), '.menu games');
  const t = interactivePayload({ text: 'hi', buttons: [{ label: 'a'.repeat(39) + '🥷x', id: '.x' }] })
    .interactive.nativeFlow.buttons[0].text;
  assert.ok(!/[\ud800-\udbff]$/.test(t));
});
