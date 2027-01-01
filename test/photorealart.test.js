import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ensureMedia, imageInfo, inspectArt } from '../src/mediaguard.js';

const png = (w, h) => Buffer.concat([
  Buffer.from([137,80,78,71,13,10,26,10,0,0,0,13]), Buffer.from('IHDR'),
  Buffer.from([(w>>>24)&255,(w>>>16)&255,(w>>>8)&255,w&255,
               (h>>>24)&255,(h>>>16)&255,(h>>>8)&255,h&255,8,6,0,0,0]),
  Buffer.alloc(200)]);
const jpeg = (w, h) => Buffer.concat([
  Buffer.from([255,216,255,224,0,16]), Buffer.alloc(14),
  Buffer.from([255,192,0,17,8,(h>>8)&255,h&255,(w>>8)&255,w&255,3]), Buffer.alloc(200)]);

test('art inspected before sending: junk/placeholder/bomb refused in words', async () => {
  for (const buf of [Buffer.alloc(500, 7), png(1, 1), png(9000, 9000), jpeg(16, 16)]) {
    const r = await ensureMedia({ media: { type: 'image', buffer: buf, mimetype: 'image/jpeg' }, text: 'x' });
    assert.equal(r.media, null);
    assert.match(r.text, /didn't arrive/);
  }
});
test('real art passes with true mime + dimensions; svg exempt', async () => {
  const r = await ensureMedia({ media: { type: 'image', buffer: png(1024, 768), mimetype: 'image/jpeg' }, text: 'x' });
  assert.equal(r.media.mimetype, 'image/png');
  assert.equal(r.media.width, 1024); assert.equal(r.media.height, 768);
  assert.deepEqual(imageInfo(jpeg(800, 600)), { mime: 'image/jpeg', width: 800, height: 600 });
  assert.equal(inspectArt(png(512, 512)).ok, true);
  const svg = await ensureMedia({ media: { type: 'image', buffer: Buffer.from('<svg/>'), mimetype: 'image/svg+xml' }, text: 'x' });
  assert.ok(svg.media);
});
test('animated sticker creation bounded + output inspected', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /'-t', '10'/); assert.match(src, /fps=12/);
  assert.match(src, /'-frames:v', '120'/); assert.match(src, /inspectArt\(out\)/);
});
