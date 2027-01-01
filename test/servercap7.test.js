// Quoted-media downloads buffered the whole file before any size
// gate ran: downloadMediaMessage(q,'buffer') on a huge quoted
// video/document held it entire on the 96MB heap, and the
// conversion gate only saw bytes after the download. Declared
// fileLength must refuse BEFORE downloading; a lying/absent
// declaration must still refuse the oversize buffer after.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { mediaDeclaredBytes, boundedMediaDownload }
  from '../src/mediaguard.js';

const CAP = 16 * 1024 * 1024;
const msg = inner => ({ key: { id: 'x' }, message: inner });

test('declared oversize refuses before any download', async () => {
  for (const fileLength of [CAP + 1, String(CAP + 1),
      { low: (CAP + 1) | 0, high: 0 }, 9007199254740993n]) {
    let called = 0;
    await assert.rejects(
      boundedMediaDownload(msg({ videoMessage: { fileLength } }),
        async () => { called++; return Buffer.alloc(8); }, CAP),
      /media-too-large/);
    assert.equal(called, 0, 'download must not start');
  }
  // view-once / ephemeral wrappers unwrap to the media declaration
  let called = 0;
  await assert.rejects(boundedMediaDownload(
    msg({ viewOnceMessageV2: { message:
      { documentMessage: { fileLength: CAP * 4 } } } }),
    async () => { called++; return Buffer.alloc(8); }, CAP),
    /media-too-large/);
  assert.equal(called, 0);
});

test('normal media downloads; lying/absent declaration still bounded', async () => {
  const small = Buffer.alloc(1024, 7);
  assert.equal(await boundedMediaDownload(
    msg({ imageMessage: { fileLength: 1024 } }),
    async () => small, CAP), small);
  assert.equal(mediaDeclaredBytes(msg({ imageMessage: {} })), null);
  assert.equal(mediaDeclaredBytes(msg({ conversation: 'hi' })), null);
  assert.equal(mediaDeclaredBytes(null), null);
  // declared small, delivered huge: refused, never handed on
  await assert.rejects(boundedMediaDownload(
    msg({ imageMessage: { fileLength: 10 } }),
    async () => Buffer.alloc(CAP + 1), CAP), /media-too-large/);
  await assert.rejects(boundedMediaDownload(
    msg({ audioMessage: {} }),
    async () => Buffer.alloc(CAP + 1), CAP), /media-too-large/);
});

test('whatsapp routes every buffer download through the bound', () => {
  const src = fs.readFileSync(
    new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  // servercap8: stream mode only — buffer mode held whole file.
  const raw = src.match(/downloadMediaMessage\([^)]*'buffer'/g) || [];
  assert.equal(raw.length, 0,
    `no downloadMediaMessage buffer mode, saw ${raw.length}`);
  assert.equal((src.match(/downloadMediaMessage\([^)]*'stream'/g) || []).length, 1);
  assert.match(src, /boundedMediaDownload/);
});
