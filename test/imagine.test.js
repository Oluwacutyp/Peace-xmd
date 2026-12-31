import { test } from 'node:test';
import assert from 'node:assert';
import { imagineReply, generateImage, imageMime } from '../src/imagine.js';
import { interactivePayload } from '../src/buttons.js';

const jpg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff]), Buffer.alloc(6000)]);
const okFetch = async () => ({ ok: true, arrayBuffer: async () => jpg });
const ctx = (arg, fetch) => ({ arg, peace: { fetch } });

test('imagine attaches real image buffer + caption + variation button', async () => {
  const r = await imagineReply(ctx('cat', okFetch));
  assert.equal(r.media.type, 'image');
  assert.ok(Buffer.isBuffer(r.media.buffer) && r.media.buffer.length > 5000);
  assert.equal(r.media.mimetype, 'image/jpeg');
  assert.match(r.media.caption, /🎨 cat/);
  assert.ok(r.buttons.some(b => b.id === '.imagine cat'));
  const p = interactivePayload(r);
  assert.ok(p.interactive.header.image, 'image rides interactive header');
});

test('ladder falls through failures, honest error + retry, never text success', async () => {
  let n = 0;
  const flaky = async () => (++n < 3 ? { ok: false, status: 500 } : { ok: true, arrayBuffer: async () => jpg });
  assert.ok((await generateImage('x', flaky)).buffer);
  const dead = async () => { throw new Error('down'); };
  const r = await imagineReply(ctx('cyberpunk city', dead));
  assert.equal(r.media, undefined);
  assert.match(r.text, /failed.*No image was made/s);
  assert.ok(r.buttons.some(b => /Try again/.test(b.label) && b.id === '.imagine cyberpunk city'));
});

test('non-image bytes rejected; url media keeps header (class fix)', async () => {
  assert.equal(imageMime(Buffer.from('<html>error</html>'.padEnd(6000))), null);
  // mediaguard class fix: url media is never claimed by buttons
  assert.equal(interactivePayload({ text: '🎨 cat', buttons: [{ label: 'Menu', id: '.menu' }],
    media: { type: 'image', url: 'https://x/y.jpg', caption: '🎨 cat' } }), null);
});
