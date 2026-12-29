import test from 'node:test';
import assert from 'node:assert';
import { buildReactionAnnotation, buildStatusReaction, parseStatusReaction,
  parseStatusReactCommand } from '../src/statusreact.js';
import { ALL_COMMANDS } from '../src/registry.js';

test('annotation covers full status, sticker carries emoji', () => {
  const a = buildReactionAnnotation('😒');
  assert.deepEqual(a.polygonVertices,
    [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }]);
  assert.equal(a.sticker.emojis, '😒');
});

test('annotation encodes in Baileys proto and round-trips', async () => {
  const { proto } = await import('@whiskeysockets/baileys');
  const bytes = proto.InteractiveAnnotation.encode(
    proto.InteractiveAnnotation.create(buildReactionAnnotation('🌶️'))).finish();
  const back = proto.InteractiveAnnotation.decode(bytes);
  assert.equal(back.sticker.emojis, '🌶️');
  assert.equal(back.polygonVertices.length, 4);
  // sticker is annotation field 10, emojis is sticker field 25
  assert.ok(Buffer.from(bytes).includes(Buffer.from([0x52])));
});

test('status reaction interaction message shape', async () => {
  const { proto } = await import('@whiskeysockets/baileys');
  const key = { remoteJid: 'status@broadcast', id: 'ABC123',
    participant: '2348000000000@s.whatsapp.net' };
  const msg = buildStatusReaction(key, '😍');
  assert.equal(msg.statusStickerInteractionMessage.type, 1); // REACTION
  assert.equal(msg.statusStickerInteractionMessage.stickerKey, '😍');
  const bytes = proto.Message.encode(proto.Message.create(msg)).finish();
  const back = proto.Message.decode(bytes);
  assert.equal(back.statusStickerInteractionMessage.stickerKey, '😍');
  assert.equal(back.statusStickerInteractionMessage.key.id, 'ABC123');
});

test('parse incoming sticker reaction + plain reaction', () => {
  const r = parseStatusReaction({ key: { remoteJid: 'status@broadcast',
      participant: '2348@s.whatsapp.net', id: 'X1' },
    message: { statusStickerInteractionMessage: {
      key: { remoteJid: 'status@broadcast', id: 'S1' },
      stickerKey: '😒', type: 1 } } });
  assert.deepEqual(r, { from: '2348@s.whatsapp.net', emoji: '😒',
    statusId: 'S1', kind: 'sticker' });
  const p = parseStatusReaction({ key: { remoteJid: 'status@broadcast',
      participant: '2348@s.whatsapp.net' },
    message: { reactionMessage: { key: { id: 'S2' }, text: '💚' } } });
  assert.equal(p.kind, 'reaction'); assert.equal(p.emoji, '💚');
  assert.equal(parseStatusReaction({ key: { remoteJid: 'a@g.us' },
    message: { conversation: 'hi' } }), null);
});

test('command parse + registry', () => {
  assert.deepEqual(parseStatusReactCommand('😒 wetin me and you wan de talk?'),
    { emoji: '😒', caption: 'wetin me and you wan de talk?' });
  assert.equal(parseStatusReactCommand(''), null);
  assert.ok(ALL_COMMANDS.some(c => c.name === 'statusreact'));
});
