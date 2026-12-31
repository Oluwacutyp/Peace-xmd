// Native interactive cards (Septorch flow): interactive message with
// media header + dense body + footer, then a separate Quick Actions
// button message. Direct image stays the adapter fallback.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { interactivePayload, nativeCardPayloads } from '../src/buttons.js';
import { Peace } from '../src/engine.js';

test('interactive header declares media attachment + title', () => {
  const p = interactivePayload({ text: 'body', buttons: ['.ping'],
    media: { buffer: Buffer.from('png'), mimetype: 'image/png' } });
  assert.equal(p.interactive.header.hasMediaAttachment, true);
  assert.ok(p.interactive.header.title.length > 0);
  assert.equal(p.interactive.header.image.toString(), 'png');
});

test('native card payloads: card message + separate quick actions', () => {
  const reply = { text: 'dense body', nativeCard: true, cardTitle: '🌌 Galaxy Wallet',
    media: { buffer: Buffer.from('png'), mimetype: 'image/png' },
    buttons: [{ label: '🏦 Deposit All', id: '.deposit all' },
      { label: '🌌 Galaxy', id: '.galaxy' }] };
  const [card, actions] = nativeCardPayloads(reply, ['b@s.whatsapp.net']);
  assert.equal(card.interactive.header.hasMediaAttachment, true);
  assert.equal(card.interactive.header.title, '🌌 Galaxy Wallet');
  assert.equal(card.interactive.body, 'dense body');
  assert.match(card.interactive.footer, /Think Creativity/);
  assert.match(actions.interactive.body, /Quick Actions/);
  assert.deepEqual(actions.interactive.nativeFlow.buttons.map(b => b.id),
    ['.deposit all', '.galaxy']);
  assert.deepEqual(actions.interactive.nativeFlow.buttons.map(b => b.text),
    ['🏦 Deposit All', '🌌 Galaxy']);
  assert.deepEqual(actions.mentions, ['b@s.whatsapp.net']);
  // Non-native replies do not split.
  assert.equal(nativeCardPayloads({ text: 'x', buttons: ['.ping'] }), null);
});

test('wallet/hq/forbes replies declare native card + labelled actions', async () => {
  const p = new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
    fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
  const say = text => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text });
  const w = await say('.wallet');
  assert.equal(w.nativeCard, true);
  assert.ok(w.media?.buffer);
  assert.ok(w.buttons.some(b => b.label && /Deposit/.test(b.label) && b.id === '.deposit all'));
  const hq = await say('.hq');
  assert.equal(hq.nativeCard, true);
  assert.ok(hq.buttons.some(b => b.label && /Hire All/.test(b.label)));
  const f = await say('.forbes');
  assert.equal(f.nativeCard, true);
});
