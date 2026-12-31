import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HOUSE, houseReply, linkLines } from '../src/house.js';
import { findCommand, COMMANDS } from '../src/commands.js';
import { menu } from '../src/registry.js';
import { boldSans } from '../src/unicode.js';

test('house links: telegram + whatsapp real', () => {
  assert.equal(HOUSE.links.telegram, 'https://t.me/mjhmtgrg');
  assert.ok(linkLines().join('\n').includes('t.me/mjhmtgrg'));
  assert.equal(HOUSE.links.whatsapp, process.env.PEACE_WHATSAPP_CHANNEL || 'https://whatsapp.com/channel/0029Vb98gZO1noz9cuVDbo47');
});

test('house/channel/links commands registered once, image cards ship', () => {
  for (const n of ['house', 'channel', 'links']) assert.ok(findCommand(n), n);
  const names = COMMANDS.flatMap(c => [c.name, ...c.aliases]);
  assert.equal(new Set(names).size, names.length, 'zero collisions');
  const r = houseReply('house');
  assert.equal(r.media.type, 'image');
  assert.ok(r.media.buffer.length > 10000);
  assert.ok(r.text.includes(boldSans('GoldenSwing')) && r.text.includes('t.me/mjhmtgrg'));
});

test('menu footer carries house links', () => {
  assert.ok(menu().text.includes('t.me/mjhmtgrg'));
});
