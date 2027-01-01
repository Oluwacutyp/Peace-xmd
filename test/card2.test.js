import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sendNativeCard } from '../src/nativecard.js';
import { sniffMime, ensureMedia } from '../src/mediaguard.js';
import { zoomClipArgs, makeZoomClip } from '../src/livephoto.js';

// Live regression 2026-12-31 18:39-18:45 MST (5fda542): group
// .wallet/.menu silent, .play ack then nothing 4min, .livephoto
// ffmpeg fail with raw command in reply. Card prepare/relay were
// unbounded awaits: a hang = silence + queue poison, fallback in
// whatsapp.js never triggered.

const sock = { waUploadToServer: async () => {} };
const reply = { text: 'wallet body', buttons: [{ label: 'Deposit', id: '.deposit all' }],
  media: { buffer: Buffer.from('img'), mimetype: 'image/png' } };
const deps = over => ({
  prepare: async () => ({ imageMessage: { url: 'u' } }),
  generate: (chat, content, opts) => ({ key: { id: 'M1' }, message: content, opts }),
  relay: async () => {},
  userJid: '234@s.whatsapp.net', timeoutMs: 60, ...over });

// withTimeout timers are unref'd (prod socket holds the loop);
// hold it open here or node --test cancels the pending promise.
const holdLoop = () => { const i = setInterval(() => {}, 1000);
  return () => clearInterval(i); };

test('card relay hang rejects bounded (fallback can fire), never silent', async () => {
  const release = holdLoop();
  try { await assert.rejects(
    sendNativeCard(sock, 'c@g.us', reply,
      deps({ relay: () => new Promise(() => {}) })),
    /card relay timed out/); } finally { release(); }
});

test('card media prepare hang rejects bounded', async () => {
  const release = holdLoop();
  try { await assert.rejects(
    sendNativeCard(sock, 'c@g.us', reply,
      deps({ prepare: () => new Promise(() => {}) })),
    /card prepare timed out/); } finally { release(); }
});

test('card generate carries no quoted (5fda542 quoted broke arrival)', async () => {
  let genOpts = null;
  await sendNativeCard(sock, 'c@g.us', reply, deps({
    quoted: { key: { id: 'Q1' }, message: { conversation: '.wallet' } },
    generate: (chat, content, opts) => { genOpts = opts;
      return { key: { id: 'M1' }, message: content }; } }));
  assert.equal(genOpts.quoted, undefined);
});

test('m4a audio sniffs audio/mp4, not video/mp4 (.play bestaudio)', async () => {
  const m4a = Buffer.concat([Buffer.from([0, 0, 0, 24]),
    Buffer.from('ftypM4A '), Buffer.alloc(200)]);
  assert.equal(sniffMime(m4a), 'audio/mp4');
  const mp4 = Buffer.concat([Buffer.from([0, 0, 0, 24]),
    Buffer.from('ftypisom'), Buffer.alloc(200)]);
  assert.equal(sniffMime(mp4), 'video/mp4');
  // ensureMedia must accept the m4a .play actually downloads
  const r = { text: '🎵 song', media: { type: 'audio', url: 'https://x.test/a.m4a' } };
  await ensureMedia(r, async () => ({ ok: true, url: 'https://x.test/a.m4a',
    headers: { get: h => h === 'content-type' ? 'audio/mp4' : null },
    arrayBuffer: async () => m4a }));
  assert.equal(r.media?.mimetype, 'audio/mp4');
});

test('livephoto clip: 720 direct (no 1440 spike), encoder ladder args', () => {
  const s = zoomClipArgs('/tmp/in.jpg', '/tmp/out.mp4').join(' ');
  assert.doesNotMatch(s, /1440/);
  assert.match(s, /libx264/);
  const mpeg4 = zoomClipArgs('/tmp/in.jpg', '/tmp/out.mp4',
    { codec: 'mpeg4', audio: false }).join(' ');
  assert.match(mpeg4, /mpeg4/);
  assert.doesNotMatch(mpeg4, /sine/);
});

test('livephoto ffmpeg failure surfaces stderr tail, not raw command', async () => {
  await assert.rejects(
    makeZoomClip(Buffer.from('not an image at all, padding padding padding'),
      { ffmpegBin: 'ffmpeg' }),
    e => /ffmpeg/.test(e.message) && !/^-y -v error/.test(e.message)
      && e.message.length < 500);
});
