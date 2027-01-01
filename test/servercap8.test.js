// Lying/absent fileLength must not buffer whole media: stream
// collect stops AT cap and destroys source (96MB heap).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Readable } from 'node:stream';
import { boundedMediaDownload } from '../src/mediaguard.js';
const msg = inner => ({ key: { id: 'x' }, message: inner });

test('stream collect stops at cap, destroys source early', async () => {
  let pulled = 0;
  const src = new Readable({ read() {
    pulled++; this.push(Buffer.alloc(1024, 1)); } });
  await assert.rejects(boundedMediaDownload(
    msg({ videoMessage: { fileLength: 10 } }),
    async () => src, 4096), /media-too-large/);
  assert.ok(src.destroyed, 'source destroyed');
  assert.ok(pulled <= 8, `pulled ${pulled} chunks, must stop near cap`);
});

test('normal stream concatenates; buffer path unchanged', async () => {
  const buf = await boundedMediaDownload(
    msg({ imageMessage: {} }),
    async () => Readable.from([Buffer.from('ab'), Buffer.from('cd')]), 100);
  assert.equal(buf.toString(), 'abcd');
  const small = Buffer.alloc(8, 3);
  assert.equal(await boundedMediaDownload(msg({ imageMessage: {} }),
    async () => small, 100), small);
});

test('whatsapp downloads via stream, never buffer mode', () => {
  const src = fs.readFileSync(
    new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.equal((src.match(/downloadMediaMessage\([^)]*'buffer'/g) || []).length, 0);
  assert.match(src, /downloadMediaMessage\(m, 'stream'/);
});
