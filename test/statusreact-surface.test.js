import test from 'node:test';
import assert from 'node:assert';
import { buildReactionAnnotation, parseStatusReaction,
  parseStatusReactCommand, statusCardSvg, recordStatusReaction }
  from '../src/statusreact.js';

test('surface: non-emoji first token refused, emoji+caption kept', () => {
  assert.equal(parseStatusReactCommand('hello world'), null);
  assert.equal(parseStatusReactCommand('123 hi'), null);
  assert.deepEqual(parseStatusReactCommand('😒 hi there'),
    { emoji: '😒', caption: 'hi there' });
  assert.deepEqual(parseStatusReactCommand('🌶️ hot'),
    { emoji: '🌶️', caption: 'hot' });
});

test('surface: annotation refuses blank emoji, NaN coverage sane', () => {
  assert.equal(buildReactionAnnotation(''), null);
  assert.equal(buildReactionAnnotation(null), null);
  const a = buildReactionAnnotation('😒', NaN);
  assert.ok(a.polygonVertices.every(v => Number.isFinite(v.x) && Number.isFinite(v.y)));
});

test('surface: blank stickerKey / missing participant not a reaction', () => {
  assert.equal(parseStatusReaction({ key: { remoteJid: 'status@broadcast',
      participant: '2348@s.whatsapp.net' },
    message: { statusStickerInteractionMessage: { key: { id: 'S1' },
      stickerKey: '', type: 1 } } }), null);
  assert.equal(parseStatusReaction({ key: { remoteJid: 'status@broadcast' },
    message: { reactionMessage: { key: { id: 'S2' }, text: '💚' } } }), null);
});

test('surface: reaction log capped', () => {
  const db = { statusReactions: Array.from({ length: 500 },
    (_, i) => ({ from: 'a@s.whatsapp.net', emoji: 'x', at: i })) };
  recordStatusReaction(db, { from: 'b@s.whatsapp.net', emoji: '😒',
    statusId: 'S', kind: 'sticker' }, 10015);
  assert.equal(db.statusReactions.length, 500);
  assert.equal(db.statusReactions.at(-1).at, 10015);
  assert.equal(db.statusReactions[0].at, 1);
});

test('surface: long word wrapped in card svg', () => {
  const svg = statusCardSvg('a'.repeat(60));
  assert.ok((svg.match(/<text/g) || []).length >= 3);
});
