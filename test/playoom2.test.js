// Play OOM round 2 (live 2026-12-31 19:55): rss=145MB, API rung
// LOGIN_REQUIRED, yt-dlp rung spawned the PyInstaller binary and the
// cgroup Killed the whole bot — the 200ms RSS poller never got a
// chance, the child spikes past the cap between polls.
// Law: low-mem NEVER spawns the PyInstaller binary or pip. Rungs are
// InnerTube (pure JS) -> yt-dlp zipapp under system python3 (3MB,
// measured peak RSS ~72MB, node 145+72 < 256) -> honest error.
// Bot must never die for a song.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ensureYtdlp, makeDownloader, makeSearcher,
  CHILD_RSS_LIMIT_MB } from '../src/download.js';

test('low-mem provision: zipapp via python3, never PyInstaller/pip', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-zipapp-'));
  const calls = []; const urls = [];
  const exec = async (file, args) => {
    calls.push([file, args.join(' ')]);
    if (file.endsWith('yt-dlp') || file === 'yt-dlp')
      throw new Error('PyInstaller binary must never spawn low-mem');
    if (args.join(' ').includes('pip'))
      throw new Error('pip must never run low-mem');
    if (args.includes('-m')) throw new Error('No module named yt_dlp');
    if (args.includes('--version')) return '2026.01.01';
    return 'Song\thttps://example.com/s.m4a\t2:00';
  };
  const fetchImpl = async url => { urls.push(String(url));
    return { ok: true, status: 200,
      arrayBuffer: async () => new Uint8Array(3_000_000).buffer }; };
  const spec = await ensureYtdlp({ exec, fetchImpl, dir, low: true,
    platform: 'linux', arch: 'x64', env: {} });
  assert.equal(spec.file, 'python3');
  assert.match(spec.prefix.join(' '), /yt-dlp\.zipapp/);
  assert.ok(urls.every(u => u.endsWith('/yt-dlp')),
    'only the 3MB zipapp asset, never yt-dlp_linux: ' + urls);
  assert.ok(fs.existsSync(path.join(dir, 'yt-dlp.zipapp')));
  assert.ok(!calls.some(([f]) => f.endsWith('/yt-dlp')));
  fs.rmSync(dir, { recursive: true, force: true });
});

test('low-mem provision: no python3 -> honest error, no binary spawn', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-zipapp-'));
  const exec = async file => { throw new Error('spawn ' + file + ' ENOENT'); };
  await assert.rejects(
    ensureYtdlp({ exec, dir, low: true, env: {},
      fetchImpl: async () => { throw new Error('must not download binary'); } }),
    /python/i);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('low-mem .play: API miss falls to zipapp rung, song delivered', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-zipapp-'));
  const exec = async (file, args) => {
    if (file !== 'python3') throw new Error('spawned ' + file);
    if (args.includes('-m')) throw new Error('No module named yt_dlp');
    if (args.includes('--version')) return '2026.01.01';
    return 'Asake - Lonely At The Top\thttps://example.com/a.m4a\t3:20';
  };
  const fetchImpl = async url => {
    const u = String(url);
    if (u.includes('youtubei')) {
      if (u.includes('/search')) return Response.json({ contents: [
        { videoRenderer: { videoId: 'bbVZo4Yw7pI',
          title: { runs: [{ text: 'Asake' }] } } }] });
      return Response.json({ playabilityStatus: { status: 'LOGIN_REQUIRED' } });
    }
    return { ok: true, status: 200,
      arrayBuffer: async () => new Uint8Array(3_000_000).buffer };
  };
  const dl = makeDownloader(null, { exec, fetchImpl, low: true,
    ensure: () => ensureYtdlp({ exec, fetchImpl, dir, low: true, env: {} }) });
  const got = await dl('ytsearch1:Asake Lonely At The Top', 'audio');
  assert.equal(got.url, 'https://example.com/a.m4a');
  fs.rmSync(dir, { recursive: true, force: true });
});

test('low-mem search is pure JS InnerTube, never spawns', async () => {
  let spawned = false;
  const fetchImpl = async () => Response.json({ contents: [
    { videoRenderer: { videoId: 'bbVZo4Yw7pI',
      title: { runs: [{ text: 'Asake - Lonely At The Top' }] },
      lengthText: { simpleText: '3:20' } } }] });
  const sr = makeSearcher(async () => { spawned = true; throw new Error('spawned'); },
    { fetchImpl, low: true });
  const got = await sr('asake lonely', 5);
  assert.equal(got[0].id, 'bbVZo4Yw7pI');
  assert.equal(spawned, false);
});

test('child RSS cap leaves headroom under node rss=145 on 256MB', () => {
  assert.ok(145 + CHILD_RSS_LIMIT_MB <= 240,
    'cap ' + CHILD_RSS_LIMIT_MB + ' too high');
});
