import test from 'node:test';
import assert from 'node:assert/strict';
import { interactivePayload, nativeCardPayloads } from '../src/buttons.js';
import { ensureMedia, sniffMime } from '../src/mediaguard.js';

const JPEG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(2000, 7)]);
const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(2000, 7)]);
const MP3 = Buffer.concat([Buffer.from('ID3'), Buffer.alloc(2000, 7)]);

test('url media is never dropped by interactive buttons (.imagine shape)', () => {
  for (const type of ['image', 'video', 'audio', 'document']) {
    const r = { text: '🎨 cat', buttons: ['.menu'],
      media: { type, url: 'https://example.com/x', caption: '🎨 cat' } };
    const p = interactivePayload(r);
    // Either no interactive payload (direct media path sends it) or a
    // header actually carrying the media. Caption+buttons alone = bug.
    assert.ok(p === null || p.interactive.header, `${type} media dropped`);
  }
});

test('buffer media without mimetype is not dropped', async () => {
  const r = { text: '🎨 logo', buttons: ['.menu'],
    media: { type: 'image', buffer: PNG, caption: '🎨 logo' } };
  await ensureMedia(r, async () => { throw new Error('no fetch'); });
  assert.equal(r.media.mimetype, 'image/png');
  const p = interactivePayload(r);
  assert.ok(p.interactive.header.image);
});

test('ensureMedia downloads url media and validates it', async () => {
  const r = { text: '🎨 cat', buttons: ['.menu'],
    media: { type: 'image', url: 'https://image.pollinations.ai/prompt/cat', caption: '🎨 cat' } };
  await ensureMedia(r, async () => new Response(JPEG,
    { status: 200, headers: { 'content-type': 'image/jpeg' } }));
  assert.equal(r.media.mimetype, 'image/jpeg');
  assert.ok(Buffer.isBuffer(r.media.buffer) && r.media.buffer.length > 1000);
  assert.ok(interactivePayload(r).interactive.header.image);
});

test('provider failure is honest, never caption-as-success', async () => {
  for (const [status, body, ct] of [
    [500, 'err', 'text/plain'],
    [200, '<html>queue</html>', 'text/html'],
    [200, '{"error":"busy"}', 'application/json'],
  ]) {
    const r = { text: '🎨 cat', buttons: ['.menu'],
      media: { type: 'image', url: 'https://image.pollinations.ai/prompt/cat', caption: '🎨 cat' } };
    await ensureMedia(r, async () => new Response(body,
      { status, headers: { 'content-type': ct } }));
    assert.equal(r.media, null);
    assert.match(r.text, /didn't arrive|failed/i);
    assert.doesNotMatch(r.text, /^🎨 cat/);
  }
});

test('audio/document media goes direct, not interactive-dropped (tts/download)', async () => {
  const r = { text: '', buttons: ['.menu'],
    media: { type: 'audio', url: 'https://translate.google.com/tts', ptt: true } };
  await ensureMedia(r, async () => new Response(MP3,
    { status: 200, headers: { 'content-type': 'audio/mpeg' } }));
  assert.equal(r.media.mimetype, 'audio/mpeg');
  const r2 = { text: '🎵 song', buttons: ['.menu'], media: r.media };
  assert.equal(interactivePayload(r2), null); // direct audio path
});

test('private-host media urls are refused server-side', async () => {
  const r = { text: '📄', buttons: [],
    media: { type: 'document', url: 'http://127.0.0.1:8080/secret', caption: '📄' } };
  let fetched = false;
  await ensureMedia(r, async () => { fetched = true; return new Response('x'); });
  assert.equal(fetched, false);
  assert.equal(r.media, null);
  assert.match(r.text, /didn't arrive|failed|refused/i);
});

test('native card with url media falls back instead of dropping it', () => {
  const r = { text: 'card', nativeCard: true, buttons: ['.wallet'],
    media: { type: 'image', url: 'https://example.com/x.jpg', caption: 'card' } };
  assert.equal(nativeCardPayloads(r), null);
});

test('sniffMime recognises real media, rejects html', () => {
  assert.equal(sniffMime(JPEG), 'image/jpeg');
  assert.equal(sniffMime(PNG), 'image/png');
  assert.equal(sniffMime(MP3), 'audio/mpeg');
  assert.equal(sniffMime(Buffer.from('<html>hi</html>')), null);
});
