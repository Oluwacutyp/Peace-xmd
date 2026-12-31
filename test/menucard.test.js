import { test } from 'node:test';
import assert from 'node:assert/strict';
import { menuReply, menuCaption, mediaPayload, variantForDay, MENU_VARIANTS, MENU_ROTATION } from '../src/menucard.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { boldSans, monoNum, smallCaps } from '../src/unicode.js';

test('menu: clean galaxy art + live caption, no forwarded tag', () => {
  const r = menuReply({ name: 'Peace', uptimeSec: 3661, mode: 'public' });
  assert.equal(r.media.type, 'image');
  assert.equal(r.media.mimetype, 'image/jpeg');
  assert.ok(r.media.buffer.length > 50000, 'real art shipped');
  assert.equal(r.media.buffer[0], 0xff); assert.equal(r.media.buffer[1], 0xd8); // JPEG
  assert.ok(!('contextInfo' in r.media), 'no fake forwarding context');
  assert.ok(r.text.includes('Peace'));
  assert.ok(r.text.includes(`${monoNum(ALL_COMMANDS.length)} commands`), 'real registry count');
  assert.ok(r.text.includes('prefix .') && r.text.includes('up 1h 1m'));
  assert.ok(r.text.includes(smallCaps('jianghu')) && r.text.includes('t.me/mjhmtgrg'));
  assert.ok(r.text.length + 90 < 1024, 'caption + buttons footer fits WhatsApp cap');
  assert.ok(r.buttons.some(b => b.id === '.menu jianghu' && b.label.includes('Jianghu')));
  const p = mediaPayload(r, '\n\n.btn');
  assert.ok(p.image && p.caption.endsWith('.btn') && !('contextInfo' in p));
});

test('menu art rotates by day, pin env wins', () => {
  assert.deepEqual(MENU_ROTATION, ['ridge', 'planet'], 'owner pick B+C rotates');
  const days = [0, 1, 2, 3].map(d => variantForDay(new Date(Date.UTC(2026, 0, 1 + d))));
  assert.ok(days.every(v => MENU_ROTATION.includes(v)), 'portrait never in default rotation');
  assert.equal(new Set(days.slice(0, 2)).size, 2, 'ridge+planet across two days');
  assert.equal(days[2], days[0], 'cycle repeats');
  process.env.PEACE_MENU_VARIANT = 'planet';
  try { assert.equal(variantForDay(new Date()), 'planet'); }
  finally { delete process.env.PEACE_MENU_VARIANT; }
  for (const v of MENU_VARIANTS) {
    process.env.PEACE_MENU_VARIANT = v;
    assert.equal(menuReply({}).variant, v);
  }
  delete process.env.PEACE_MENU_VARIANT;
});

test('menu fallbacks: text env, category doors, all, video opt-in', () => {
  process.env.PEACE_MENU_IMAGE = 'off';
  try { const r = menuReply({}); assert.ok(!r.media && r.text.includes(boldSans('PEACE-XMD'))); }
  finally { delete process.env.PEACE_MENU_IMAGE; }
  const cat = menuReply({ category: 'economy' });
  assert.ok(cat.text.includes('ECONOMY') && cat.text.includes('.wallet'));
  const all = menuReply({ category: 'all' });
  assert.ok(all.text.includes(`${ALL_COMMANDS.length} commands`));
  process.env.PEACE_MENU_VIDEO = 'on';
  try {
    const r = menuReply({});
    assert.equal(r.media.type, 'video'); assert.equal(r.media.gifPlayback, true);
    assert.ok(mediaPayload(r).gifPlayback);
  } finally { delete process.env.PEACE_MENU_VIDEO; }
  assert.ok(menuCaption({ name: '' }).includes('traveller'));
});
