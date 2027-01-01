import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PRODUCT_DOORS, PRODUCT_VARIANTS, parseProductArgs,
  productReply, variantArt, houseImageCacheSize } from '../src/house.js';
import { findCommand } from '../src/commands.js';

test('house variant doors: every product variant serves its shipped card', () => {
  const seen = new Set();
  for (const d of PRODUCT_DOORS) {
    for (const v of PRODUCT_VARIANTS.slice(1)) {
      const art = variantArt(d, v);
      assert.ok(existsSync(new URL('../' + art, import.meta.url)), art);
      const r = productReply(d, v);
      assert.equal(r.media.type, 'image', art);
      assert.equal(r.media.mimetype, 'image/png', art);
      // served bytes are exactly the shipped variant, never a substitute
      assert.ok(r.media.buffer.equals(
        readFileSync(new URL('../' + art, import.meta.url))), art);
      assert.ok(r.media.buffer.length > 100000, art);
      assert.ok(r.text.includes(d.repo), art);
      assert.ok(r.text.includes(`.house ${d.slug} banner`), art);
      assert.ok(r.media.caption.length <= 1024, `${art} caption ${r.media.caption.length}`);
      assert.deepEqual(r.buttons.map(b => b.id), ['.house 1', '.channel', '.menu']);
      assert.equal(r.exactButtons, true);
      seen.add(art);
    }
  }
  assert.equal(seen.size, 15, '5 products x 3 variants, distinct');
  // portrait door unchanged and still names the variant doors
  const p = productReply('devon');
  assert.ok(p.media.buffer.equals(readFileSync(
    new URL('../assets/house/products/devon-menu-1080x1350.png', import.meta.url))));
  assert.ok(p.text.includes('.house devon architecture'));
  assert.ok(p.media.caption.length <= 1024);
});

test('house variant doors: parse forms resolve, junk/canary stay refused', () => {
  const h = findCommand('house');
  const run = args => h.run({ args, arg: args.join(' ') });
  for (const [args, file] of [
    [['devon', 'banner'], 'devon-banner-1500x500.png'],
    [['devon-banner'], 'devon-banner-1500x500.png'],
    [['banner', 'devon'], 'devon-banner-1500x500.png'],
    [['peace', 'xmd', 'square'], 'peace-xmd-square-1080.png'],
    [['devon', 'arena', 'arch'], 'devon-arena-architecture-1600x1000.png'],
    [['golden', 'wide'], 'goldenswing-banner-1500x500.png'],
    [['jobs', 'architecture'], 'jobforge-architecture-1600x1000.png'],
  ]) {
    const r = run(args);
    assert.ok(r.media && r.media.buffer.equals(readFileSync(
      new URL('../assets/house/products/' + file, import.meta.url))), args.join(' '));
  }
  // no canary door under the hold, variant alone and junk refused, no media
  for (const args of [['canary'], ['devon', 'canary'], ['canary', 'banner'],
                      ['banner'], ['devon', 'boguszz'], ['devon', 'banner', 'extra', 'more']]) {
    const r = run(args);
    assert.ok(!r.media, args.join(' '));
  }
  assert.equal(parseProductArgs(['canary', 'banner']), null);
  assert.equal(parseProductArgs([]), null);
  assert.equal(productReply('devon', 'boguszz'), null);
  // pages and plain doors unchanged
  assert.ok(run(['devon']).media);
  assert.ok(run(['1']).text.includes('.house devon'));
  assert.ok(run(['2']).media);
});

test('house variant cache stays bounded on the 256MB host', () => {
  for (const d of PRODUCT_DOORS)
    for (const v of PRODUCT_VARIANTS) productReply(d, v);
  assert.ok(houseImageCacheSize() <= 4, `cache ${houseImageCacheSize()}`);
  const r = productReply('peace', 'architecture');
  assert.ok(r.media.buffer.equals(readFileSync(new URL(
    '../assets/house/products/peace-xmd-architecture-1600x1000.png', import.meta.url))));
});
