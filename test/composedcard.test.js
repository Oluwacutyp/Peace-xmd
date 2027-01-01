// Runtime-composed per-command cards: 3,049 novelsystems commands
// shared 39 family-hall JPEGs (~158 per image, same title);
// per-command bundled JPEGs would add ~190MB on the 256MB host.
// Composition is deterministic, own-name, inspected, bounded.
import test from 'node:test'; import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { composedCard, attachComposed, cardArt } from '../src/cardart.js';
import { inspectArt } from '../src/mediaguard.js';
const hash = b => crypto.createHash('sha256').update(b).digest('hex');

test('unique per command, deterministic, inspected, bounded', () => {
  const a = composedCard('forgery|forgerymark', '📖 forgerymark', 'Forgery Hall');
  const b = composedCard('forgery|forgeryseal', '📖 forgeryseal', 'Forgery Hall');
  const c = composedCard('sect|disciple', '📖 disciple', 'Sect Hall');
  assert.notEqual(hash(a), hash(b), 'same family, own card');
  assert.notEqual(hash(a), hash(c));
  assert.ok(composedCard('forgery|forgerymark', '📖 forgerymark',
    'Forgery Hall').equals(a), 'deterministic + cached');
  for (const buf of [a, b, c]) {
    const info = inspectArt(buf);
    assert.ok(info.ok, info.why);
    assert.equal(info.mime, 'image/png');
    assert.equal(info.width, 1024); assert.equal(info.height, 640);
    assert.ok(buf.length > 5000 && buf.length <= 90000,
      `bounded ${buf.length}`);
  }
});

test('junk titles/seeds stay safe; attach never displaces media', () => {
  for (const [seed, title] of [['', ''], ['../../etc/passwd', '<script>'],
      ['x'.repeat(500), 'y'.repeat(500)], [null, undefined],
      ['fam|a', '💎💎💎']]) {
    const buf = composedCard(seed, title, 'Hall');
    assert.ok(inspectArt(buf).ok, String(title).slice(0, 30));
    assert.ok(buf.length <= 120000);
  }
  const out = { text: 'hi', buttons: [] };
  // Unlisted family (all 39 real families photoreal since
  // batch35): composed PNG path still exercised.
  attachComposed(out, 'boguszz|bogusbreed', '📖 bogusbreed', 'Bogus Hall',
    'novelsystems/boguszz.jpg');
  assert.equal(out.media.mimetype, 'image/png');
  assert.equal(out.media.caption, 'hi');
  assert.equal(out.nativeCard, true);
  const kept = { text: 'hi', media: { type: 'image',
    buffer: cardArt('novelsystems/stable.jpg'), mimetype: 'image/jpeg' } };
  attachComposed(kept, 'stable|stablebreed', '📖 stablebreed', 'Stable Hall',
    'novelsystems/stable.jpg');
  assert.equal(kept.media.mimetype, 'image/jpeg', 'never displace');
  assert.equal(attachComposed(null, 'a', 'b', 'c', 'x.jpg'), null);
});
