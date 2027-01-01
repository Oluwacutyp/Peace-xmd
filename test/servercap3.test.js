import test from 'node:test';
import assert from 'node:assert/strict';
import { ensureMedia, readBoundedBody, readBoundedJson } from '../src/mediaguard.js';
import { generateImage } from '../src/imagine.js';

// A body with no content-length that would keep yielding forever-ish:
// the reader must stop at the cap, not buffer it all then check size.
function endlessRes(chunk, counter) {
  return { ok: true, status: 200, url: 'https://example.com/x',
    headers: { get: () => null },
    body: (async function* () {
      for (let i = 0; i < 1000; i++) { counter.n++; yield chunk; }
    })() };
}

test('readBoundedBody stops at cap instead of buffering whole body', async () => {
  const counter = { n: 0 };
  await assert.rejects(
    readBoundedBody(endlessRes(Buffer.alloc(1024, 7), counter), 4096),
    /too-large/);
  assert.ok(counter.n <= 6, `consumed ${counter.n} chunks past cap`);
  const ok = await readBoundedBody(
    { body: (async function* () { yield Buffer.from('ab'); yield Buffer.from('cd'); })() }, 10);
  assert.equal(ok.toString(), 'abcd');
});

test('ensureMedia image with no content-length is capped mid-stream', async () => {
  const counter = { n: 0 };
  const head = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(1024 * 1024, 7)]);
  const r = { text: 'x', media: { type: 'sticker', url: 'https://example.com/x.webp' } };
  await ensureMedia(r, async () => endlessRes(head, counter));
  assert.equal(r.media, null);
  assert.match(r.text, /too large/);
  assert.ok(counter.n <= 6, `consumed ${counter.n} MB chunks past 4MB cap`);
});

test('imagine rung rejects oversize stream, bounded json refuses flood', async () => {
  const counter = { n: 0 };
  const big = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff]), Buffer.alloc(4 * 1024 * 1024, 7)]);
  const out = await generateImage('cat', async () => endlessRes(big, counter));
  assert.match(out.error, /too large/);
  assert.ok(counter.n <= 15, `consumed ${counter.n} chunks across rungs`);
  await assert.rejects(
    readBoundedJson(endlessRes(Buffer.from('{"a":"'), { n: 0 }), 1024), /too-large/);
  assert.deepEqual(await readBoundedJson(
    { body: (async function* () { yield Buffer.from('{"a":1}'); })() }, 1024), { a: 1 });
});
