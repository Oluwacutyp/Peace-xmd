import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ensureYtdlp } from '../src/download.js';

// yt-dlp provisioning streamed the binary/zipapp to disk with NO
// mid-stream cap: size was checked only after the whole body had
// landed (zipapp) or never above the minimum (binary). A hostile /
// broken release response could fill the disk before any verdict.
function endlessRes(chunk, counter, headers = {}) {
  return { ok: true, status: 200,
    headers: { get: k => headers[k.toLowerCase()] ?? null },
    body: (async function* () {
      for (let i = 0; i < 1000; i++) { counter.n++; yield chunk; }
    })() };
}
const tmpDir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'peace-cap4-'));

test('zipapp flood stops at cap, no .part left behind', async () => {
  const dir = tmpDir(); const counter = { n: 0 };
  const exec = async (file, args) => {
    if (args.includes('--version') && args.length === 1) return 'Python 3';
    throw new Error('no module');
  };
  await assert.rejects(ensureYtdlp({ exec, dir, low: true, env: {},
    fetchImpl: async () => endlessRes(Buffer.alloc(1024 * 1024, 7), counter) }),
    /zipapp: .*too large/);
  assert.ok(counter.n <= 13, `consumed ${counter.n}MB past 12MB zipapp cap`);
  assert.equal(fs.existsSync(path.join(dir, 'yt-dlp.zipapp.part')), false);
  assert.equal(fs.existsSync(path.join(dir, 'yt-dlp.zipapp')), false);
});

test('binary flood stops at cap; declared oversize never writes', async () => {
  const dir = tmpDir(); const counter = { n: 0 };
  const exec = async () => { throw new Error('not found'); };
  await assert.rejects(ensureYtdlp({ exec, dir, low: false, env: {},
    fetchImpl: async () => endlessRes(Buffer.alloc(8 * 1024 * 1024, 7), counter) }),
    /download: .*too large/);
  assert.ok(counter.n <= 9, `consumed ${counter.n} 8MB chunks past binary cap`);
  assert.deepEqual(fs.readdirSync(dir).filter(f => f.endsWith('.part')), []);

  const dir2 = tmpDir(); const c2 = { n: 0 };
  const execPy = async (file, args) => {
    if (args.length === 1 && args[0] === '--version') return 'Python 3';
    throw new Error('no module'); };
  await assert.rejects(ensureYtdlp({ exec: execPy, dir: dir2, low: true, env: {},
    fetchImpl: async () => endlessRes(Buffer.alloc(1024, 7), c2,
      { 'content-length': String(500 * 1024 * 1024) }) }),
    /zipapp: .*too large/);
  assert.equal(c2.n, 0, 'declared oversize consumed body chunks');
  assert.deepEqual(fs.readdirSync(dir2), []);
});

test('normal zipapp still provisions', async () => {
  const dir = tmpDir();
  const exec = async (file, args) => {
    if (args.length === 1 && args[0] === '--version') return 'Python 3';
    if (String(args[0]).endsWith('yt-dlp.zipapp')) return '2026.01.01';
    throw new Error('no module');
  };
  const body = Buffer.alloc(1100 * 1024, 7);
  const spec = await ensureYtdlp({ exec, dir, low: true, env: {},
    fetchImpl: async () => ({ ok: true, status: 200,
      headers: { get: () => String(body.length) },
      body: (async function* () { yield body; })() }) });
  assert.equal(spec.source, 'zipapp');
  assert.equal(fs.statSync(path.join(dir, 'yt-dlp.zipapp')).size, body.length);
});
