import test from 'node:test';
import assert from 'node:assert/strict';
import { innertubeSearch, deezerPreview, soundcloudAudio } from '../src/download.js';
import { aiComplete } from '../src/aiintent.js';
import { checkForUpdate } from '../src/update.js';

// Provider JSON/text with no content-length: res.json()/text() buffered
// the whole body before any verdict, so a broken/hostile endpoint could
// blow the 96MB heap. Every read must stop AT its cap mid-stream.
// Flood mock: 100 x 256KB chunks; json()/text() would consume all 100.
function floodRes(counter, jsonVal = {}) {
  const chunk = Buffer.alloc(256 * 1024, 120);
  return { ok: true, status: 200, headers: { get: () => null },
    body: (async function* () {
      for (let i = 0; i < 100; i++) { counter.n++; yield chunk; }
    })(),
    json: async () => { counter.n = 100; return jsonVal; },
    text: async () => { counter.n = 100; return 'x'.repeat(1024); } };
}
const smallRes = obj => ({ ok: true, status: 200,
  headers: { get: () => null },
  body: (async function* () { yield Buffer.from(JSON.stringify(obj)); })(),
  json: async () => obj, text: async () => JSON.stringify(obj) });

test('innertube + deezer json floods stop at cap, normal still parses', async () => {
  const c1 = { n: 0 };
  await assert.rejects(
    innertubeSearch('song', { fetchImpl: async () => floodRes(c1) }),
    /too-large/);
  assert.ok(c1.n <= 20, `innertube consumed ${c1.n} chunks past cap`);
  const c2 = { n: 0 };
  await assert.rejects(
    deezerPreview('song', { fetchImpl: async () => floodRes(c2) }),
    /too-large/);
  assert.ok(c2.n <= 8, `deezer consumed ${c2.n} chunks past cap`);
  const hit = await deezerPreview('Asake Lonely', { fetchImpl: async () =>
    smallRes({ data: [{ title: 'Lonely', artist: { name: 'Asake' },
      duration: 180, preview: 'https://example.com/p.mp3' }] }) });
  assert.match(hit.title, /30s preview/);
});

test('soundcloud home text flood stops at cap', async () => {
  const c = { n: 0 };
  await assert.rejects(
    soundcloudAudio('song', { fetchImpl: async () => floodRes(c) }),
    /too-large/);
  assert.ok(c.n <= 12, `soundcloud home consumed ${c.n} chunks past cap`);
});

test('aiintent + update json floods fall back honestly, never buffer', async () => {
  const c1 = { n: 0 };
  const out = await aiComplete('hi', { env: { GROQ_API_KEY: 'x' },
    fetchImpl: async () => floodRes(c1) });
  assert.equal(out, null);
  assert.ok(c1.n <= 8, `aiintent consumed ${c1.n} chunks past cap`);
  const c2 = { n: 0 };
  const info = await checkForUpdate('1.0.0', async () => floodRes(c2));
  assert.equal(info.latest, null);
  assert.equal(info.updateAvailable, false);
  assert.ok(c2.n <= 16, `update consumed ${c2.n} chunks past caps`);
  const ok = await aiComplete('hi', { env: { GROQ_API_KEY: 'x' },
    fetchImpl: async () => smallRes(
      { choices: [{ message: { content: 'hello' } }] }) });
  assert.equal(ok.text, 'hello');
});
