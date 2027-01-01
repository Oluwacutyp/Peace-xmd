// OOM guard (owner live 2026-12-31: exit 137 on 256MB host after
// 3112 commands connected + initial sync; 3002 build ran 141MB).
// Pins: heap caps on every launch surface, no full-history sync,
// yt-dlp prewarm delayed + streamed (never a 30MB buffer at boot),
// bounded caches, no per-tick registry Map rebuild.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('launch surfaces cap the heap for a 256MB host', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.start, /--max-old-space-size=96/);
  assert.match(pkg.scripts.start, /--max-semi-space-size=4/);
  assert.match(read('Dockerfile'), /--max-old-space-size=96/);
});

test('socket refuses full-history sync (initial-sync spike)', () => {
  const src = read('src/whatsapp.js');
  assert.match(src, /syncFullHistory:\s*false/);
  assert.match(src, /INITIAL_BOOTSTRAP/);
});

test('yt-dlp prewarm is delayed past connect, download is streamed', () => {
  const wa = read('src/whatsapp.js');
  assert.doesNotMatch(wa, /async function start\(\) \{\s*\n\s*prewarmYtdlp/);
  assert.match(wa, /prewarmYtdlp/); // still warmed, just later
  const dl = read('src/download.js');
  // Streamed + bounded primary path (servercap4): provisioning
  // downloads go through streamBoundedToFile, never a whole buffer.
  assert.match(dl, /streamBoundedToFile/);
  const mg = read('src/mediaguard.js');
  assert.match(mg, /for await \(const chunk of res\.body\)/);
  assert.match(mg, /createWriteStream/);
});

test('caches are bounded for 256MB and append backlog is not stored', () => {
  const wa = read('src/whatsapp.js');
  assert.match(wa, /waMsgStore\.size > 400/);
  assert.match(wa, /new AlbumStore\(120\)/);
  assert.match(wa, /presenceCache\.size > 1000/);
  assert.match(wa, /type !== 'append'\) rememberWaMsg|type === 'notify'\) rememberWaMsg/);
});

test('pulse tick does not rebuild the registry map every 15s', () => {
  const wa = read('src/whatsapp.js');
  const tick = wa.slice(wa.indexOf('setInterval(async () => {\n  pulseTick'));
  assert.doesNotMatch(tick.slice(0, 600), /new Map\(COMMANDS/);
});
