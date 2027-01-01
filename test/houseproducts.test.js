import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PRODUCT_DOORS, productDoor, productReply, houseReply,
  houseImageCacheSize } from '../src/house.js';
import { findCommand } from '../src/commands.js';

test('house product doors: every door serves its shipped portrait card', () => {
  assert.equal(PRODUCT_DOORS.length, 5);
  const seen = new Set();
  for (const d of PRODUCT_DOORS) {
    assert.ok(existsSync(new URL('../' + d.art, import.meta.url)), d.art);
    const r = productReply(d.slug);
    assert.equal(r.media.type, 'image', d.slug);
    assert.equal(r.media.mimetype, 'image/png', d.slug);
    // served bytes are exactly the shipped card, never a substitute
    assert.ok(r.media.buffer.equals(
      readFileSync(new URL('../' + d.art, import.meta.url))), d.slug);
    assert.ok(r.media.buffer.length > 100000, d.slug);
    assert.ok(r.text.includes(d.repo), d.slug);
    assert.ok(r.media.caption.length <= 1024, d.slug);
    assert.deepEqual(r.buttons.map(b => b.id), ['.house 1', '.channel', '.menu']);
    assert.equal(r.exactButtons, true);
    seen.add(d.art);
  }
  assert.equal(seen.size, 5, 'distinct cards');
});

test('house product doors: aliases resolve, junk and pages stay honest', () => {
  assert.equal(productDoor('Devon-Arena').slug, 'arena');
  assert.equal(productDoor('peace xmd').slug, 'peace');
  assert.equal(productDoor('golden').slug, 'goldenswing');
  assert.equal(productDoor('nomorals').slug, 'devon');
  assert.equal(productDoor('boguszz'), null);
  assert.equal(productDoor(''), null);
  assert.equal(productReply('boguszz'), null);
  const h = findCommand('house');
  for (const slug of ['devon', 'peace', 'goldenswing', 'arena', 'jobforge']) {
    const r = h.run({ args: [slug], arg: slug });
    assert.ok(r.media && r.media.buffer.length > 100000, slug);
  }
  const two = h.run({ args: ['devon', 'arena'], arg: 'devon arena' });
  assert.ok(two.media && two.text.includes('Devon_arena'));
  const unknown = h.run({ args: ['boguszz'], arg: 'boguszz' });
  assert.ok(!unknown.media && unknown.text.includes('.house devon'));
  const extra = h.run({ args: ['1', 'junk'], arg: '1 junk' });
  assert.ok(!extra.media && extra.text.includes('nothing shown'));
  for (const page of [[], ['1'], ['2']]) {
    const r = h.run({ args: page, arg: page.join(' ') });
    assert.ok(r.media && r.text.includes('THE HOUSE') || r.text.includes('𝗧𝗛𝗘'), page);
  }
  // page 1 names the doors so they are discoverable, caption still fits
  const p1 = houseReply('house', 1);
  assert.ok(p1.text.includes('.house devon') && p1.text.includes('.house jobforge'));
  assert.ok(p1.media.caption.length <= 1024);
});

test('house image cache stays bounded on the 256MB host', () => {
  for (const d of PRODUCT_DOORS) productReply(d.slug);
  houseReply('house', 1); houseReply('channel'); houseReply('menu');
  assert.ok(houseImageCacheSize() <= 4, `cache ${houseImageCacheSize()}`);
  // evicted card still serves correctly on re-read
  const r = productReply('devon');
  assert.ok(r.media.buffer.equals(readFileSync(
    new URL('../assets/house/products/devon-menu-1080x1350.png', import.meta.url))));
});
