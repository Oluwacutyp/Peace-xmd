import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ensureYtdlp, makeDownloader, ytdlpAsset } from '../src/download.js';
import { revealViewOnce, pickReveal } from '../src/viewonce.js';
import { AlbumStore } from '../src/voalbum.js';

test('play: yt-dlp self-provisions binary when host lacks it', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-ytdlp-'));
  const calls = [];
  const exec = async (file, args) => {
    calls.push([file, args]);
    if (file === 'yt-dlp') throw new Error('spawn yt-dlp ENOENT');
    if (args.includes('--version')) return '2026.01.01';
    return 'Title\thttps://example.com/a.m4a\t3:00';
  };
  const fetchImpl = async url => {
    assert.match(url, /github\.com\/yt-dlp\/yt-dlp\/releases/);
    return { ok: true, status: 200,
      arrayBuffer: async () => new Uint8Array(2_000_000).buffer };
  };
  const spec = await ensureYtdlp({ exec, fetchImpl, dir,
    platform: 'linux', arch: 'x64', env: {} });
  assert.equal(spec.file, path.join(dir, 'yt-dlp'));
  assert.ok(fs.existsSync(spec.file));
  assert.ok(fs.statSync(spec.file).mode & 0o111, 'executable');
  // cached second time: no re-download
  let fetched = 0;
  const spec2 = await ensureYtdlp({ exec, dir, platform: 'linux',
    arch: 'x64', env: {}, fetchImpl: async () => { fetched++; throw new Error('no'); } });
  assert.equal(spec2.file, spec.file);
  assert.equal(fetched, 0);
  assert.equal(ytdlpAsset('linux', 'arm64'), 'yt-dlp_linux_aarch64');
  fs.rmSync(dir, { recursive: true, force: true });
});

test('play: downloader runs through provisioned spec, pip rung fallback', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-ytdlp-'));
  let pipDone = false;
  const exec = async (file, args) => {
    if (file === 'yt-dlp') throw new Error('spawn yt-dlp ENOENT');
    if (args.join(' ').includes('pip')) { pipDone = true; return 'installed'; }
    if (pipDone && args.includes('--version')) return '2026.01.01';
    if (args.includes('--version') && args.includes('yt_dlp'))
      throw new Error('No module named yt_dlp');
    if (args.includes('yt_dlp')) return 'Song\thttps://example.com/s.m4a\t2:00';
    throw new Error('unexpected ' + file + ' ' + args.join(' '));
  };
  const fetchImpl = async () => ({ ok: false, status: 503,
    arrayBuffer: async () => new ArrayBuffer(0) });
  const dl = makeDownloader(null, { ensure: () =>
    ensureYtdlp({ exec, fetchImpl, dir, platform: 'linux', arch: 'x64', env: {} }),
    exec });
  const got = await dl('ytsearch1:Asake Lonely At The Top', 'audio');
  assert.equal(got.title, 'Song');
  fs.rmSync(dir, { recursive: true, force: true });
});

const voMsg = (id, kind = 'imageMessage') => ({ key: { id, remoteJid: 'c@g.us' },
  message: { viewOnceMessageV2: { message: { [kind]: { mediaKey: 'k', url: 'u' } } } } });

test('vv: stored original preferred, quoted fallback, never silent', async () => {
  const store = new AlbumStore(10);
  store.record({ id: 'A1', chat: 'c@g.us', participant: 'p@s.whatsapp.net',
    fromMe: false, message: voMsg('A1').message });
  const quoted = { key: { id: 'A1', remoteJid: 'c@g.us', participant: 'p@s.whatsapp.net' },
    message: { viewOnceMessageV2: { message: { imageMessage: {} } } } };
  const picked = pickReveal({ quoted, store, chat: 'c@g.us' });
  assert.equal(picked.source, 'stored');
  assert.equal(picked.kind, 'image');

  const sent = [];
  const r = await revealViewOnce({ quoted, store, chat: 'c@g.us',
    download: async env => { assert.equal(env.message.viewOnceMessageV2.message.imageMessage.mediaKey, 'k');
      return Buffer.from('img'); },
    send: async payload => sent.push(payload) });
  assert.equal(r.ok, true);
  assert.equal(sent[0].image.toString(), 'img');
  assert.match(sent[0].caption, /View-once revealed/);

  // no media quoted -> rich instructions, not silence
  const sent2 = [];
  const r2 = await revealViewOnce({ quoted: null, store, chat: 'c@g.us',
    download: async () => Buffer.alloc(0), send: async p => sent2.push(p) });
  assert.equal(r2.ok, false);
  assert.match(sent2[0].text, /\.vv/);

  // download failure -> honest error reply
  const sent3 = [];
  const r3 = await revealViewOnce({ quoted: voMsg('B2', 'videoMessage'), store: null,
    chat: 'c@g.us', download: async () => { throw new Error('media expired'); },
    send: async p => sent3.push(p) });
  assert.equal(r3.ok, false);
  assert.match(sent3[0].text, /could not reveal/i);
});

test('play: cert-verify failure retries once without check', async () => {
  let n = 0;
  const exec = async (file, args) => {
    n++;
    if (!args.includes('--no-check-certificates'))
      throw new Error('[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed');
    assert.ok(args.indexOf('--no-check-certificates') < args.indexOf('--'));
    return 'Song\thttps://example.com/s.m4a\t2:00';
  };
  const dl = makeDownloader(null, { exec,
    ensure: async () => ({ file: 'yt-dlp', prefix: [] }) });
  assert.equal((await dl('ytsearch1:x', 'audio')).title, 'Song');
  assert.equal(n, 2);
});
