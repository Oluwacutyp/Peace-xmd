import test from 'node:test';
import assert from 'node:assert/strict';
import { trackJoins, defenceReply } from '../src/defence.js';
import { userPackAdd, userPackRemove } from '../src/stickerpacks.js';

test('join flood detected, cooldown, bounded, name-not-JID', () => {
  const g = {};
  let hit;
  for (let i = 0; i < 8; i++)
    hit = trackJoins(g, [`23481111111${i}${i}@s.whatsapp.net`], 1000 + i * 100);
  assert.equal(hit.kind, 'joinflood');
  assert.equal(hit.count, 8);
  // cooldown: immediate next joins do not re-alert
  assert.equal(trackJoins(g, ['2348999999999@s.whatsapp.net'], 2000).kind, null);
  // slow joins never trip
  const g2 = {};
  for (let i = 0; i < 8; i++)
    assert.equal(trackJoins(g2, [`u${i}@s.whatsapp.net`], i * 20000).kind, null);
  // one batch add of many counts too
  const g3 = {};
  assert.equal(trackJoins(g3,
    Array.from({ length: 9 }, (_, i) => `b${i}@s.whatsapp.net`), 5000).kind,
    'joinflood');
  // garbage participants ignored, state bounded
  const g4 = {};
  for (let i = 0; i < 500; i++) trackJoins(g4, [null, '', 42], i);
  assert.ok((g4.defence?.joins?.length ?? 0) <= 100);
  const r = defenceReply('joinflood', { count: 12 });
  assert.match(r.text, /12/);
  assert.doesNotMatch(r.text, /2348|@s\.whatsapp/);
  assert.ok(r.buttons.some(b => b.id === '.stickerpack'));
});

test('sticker user pack bounds', () => {
  const u = {};
  assert.equal(userPackAdd(u, 'A'.repeat(800000)).ok, false);
  assert.equal(userPackAdd(u, 'not base64!!').ok, false);
  const wb = Buffer.alloc(30); wb.write('RIFF', 0); wb.write('WEBP', 8);
  assert.equal(userPackAdd(u, wb.toString('base64')).ok, true);
  assert.equal(userPackRemove(u, 1.5).ok, false);
  assert.equal(u.stickerPack.length, 1);
  assert.equal(userPackRemove(u, 1).ok, true);
});
