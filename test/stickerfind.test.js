import test from 'node:test';
import assert from 'node:assert/strict';
import { STICKER_MANIFEST, searchStickers, stickerForEvent,
  STICKER_EVENTS } from '../src/stickerpacks.js';
import { ALL_COMMANDS } from '../src/registry.js';

test('manifest declares language/tone/useCases, tags searchable', () => {
  assert.ok(STICKER_MANIFEST.length >= 32);
  for (const s of STICKER_MANIFEST) {
    assert.ok(s.language, s.stickerId);
    assert.ok(s.tone, s.stickerId);
    assert.ok(Array.isArray(s.useCases) && s.useCases.length, s.stickerId);
    assert.ok(s.tags.length >= 2, s.stickerId);
    assert.equal(s.rights, 'house-original');
  }
});

test('search by label word, tone and emoji; junk bounded', () => {
  const thunder = searchStickers('thunder');
  assert.ok(thunder.some(s => /shango/i.test(s.label)));
  assert.ok(searchStickers('savage').every(s => s.packId === 'savage'));
  assert.ok(searchStickers('⚡').length >= 1);
  assert.deepEqual(searchStickers(''), []);
  assert.deepEqual(searchStickers(null), []);
  assert.deepEqual(searchStickers('zzzqqq'), []);
  assert.ok(searchStickers('galaxy', { limit: 3 }).length <= 3);
  assert.ok(searchStickers('galaxy', { group: true })
    .every(s => s.safeForGroups && s.enabled));
});

test('event stickers are opt-in per category, safe only', () => {
  assert.ok(STICKER_EVENTS.welcome);
  assert.equal(stickerForEvent(null, 'welcome'), null);
  assert.equal(stickerForEvent({}, 'welcome'), null);
  assert.equal(stickerForEvent(
    { stickerEvents: { goodbye: true } }, 'welcome'), null);
  assert.equal(stickerForEvent(
    { stickerEvents: { welcome: true } }, 'welcome'),
    STICKER_EVENTS.welcome);
  assert.equal(stickerForEvent(
    { stickerEvents: { nope: true } }, 'nope'), null);
});

test('.stickerpack find door searches, no pack sent silently', async () => {
  const c = ALL_COMMANDS.find(x => x.name === 'stickerpack');
  const r = await c.run({ arg: 'find thunder', args: ['find', 'thunder'],
    peace: { db: { users: {} } }, from: '1@s.whatsapp.net' });
  assert.match(r.text, /[Ss]hango/);
  assert.equal(r.action, undefined);
  const r2 = await c.run({ arg: 'find zzzqqq', args: ['find', 'zzzqqq'],
    peace: { db: { users: {} } }, from: '1@s.whatsapp.net' });
  assert.match(r2.text, /[Nn]o sticker/);
});
