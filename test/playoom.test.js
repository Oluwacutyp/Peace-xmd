// Play OOM (live 2026-12-31 19:22): node rss=158MB, .play spawned
// PyInstaller yt-dlp, cgroup Killed the whole bot mid-download.
// Low-mem law: API rung first (no child), smaller format, child RSS
// capped (child dies, bot lives), media streamed to file not buffer.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ytdlpArgs, makeDownloader, pickAudioFormat,
  CHILD_RSS_LIMIT_MB } from '../src/download.js';
import { ensureMedia } from '../src/mediaguard.js';
import { mediaPayload } from '../src/menucard.js';

test('low-mem format is small audio / small video', () => {
  const a = ytdlpArgs('ytsearch1:asake', 'audio', true).join(' ');
  assert.match(a, /abr<=64/);
  const v = ytdlpArgs('https://youtu.be/x', 'video', true).join(' ');
  assert.match(v, /height<=360/);
  assert.ok(CHILD_RSS_LIMIT_MB > 0 && CHILD_RSS_LIMIT_MB <= 96);
});

test('pickAudioFormat chooses smallest adequate stream with url', () => {
  const formats = [
    { mimeType: 'audio/mp4; codecs="mp4a.40.2"', bitrate: 130000, url: 'https://g/big' },
    { mimeType: 'audio/mp4; codecs="mp4a.40.2"', bitrate: 48000, url: 'https://g/small' },
    { mimeType: 'video/mp4', bitrate: 500000, url: 'https://g/vid' },
    { mimeType: 'audio/webm', bitrate: 160000, signatureCipher: 's=x' },
  ];
  assert.equal(pickAudioFormat(formats, true).url, 'https://g/small');
  assert.equal(pickAudioFormat(formats, false).url, 'https://g/big');
});

test('low-mem .play uses API rung, never spawns yt-dlp', async () => {
  let spawned = false;
  const fetchImpl = async (url, opts) => {
    const u = String(url);
    if (u.includes('/search')) return Response.json({ contents: [
      { videoRenderer: { videoId: 'abc12345678',
        title: { runs: [{ text: 'Asake - Lonely At The Top' }] } } }] });
    if (u.includes('/player')) return Response.json({
      playabilityStatus: { status: 'OK' },
      videoDetails: { title: 'Asake - Lonely At The Top', lengthSeconds: '200' },
      streamingData: { adaptiveFormats: [
        { mimeType: 'audio/mp4', bitrate: 48000, url: 'https://g/audio' }] } });
    throw new Error('unexpected ' + u);
  };
  const dl = makeDownloader(async () => { spawned = true; throw new Error('spawned'); },
    { fetchImpl, low: true });
  const got = await dl('ytsearch1:Asake Lonely At The Top', 'audio');
  assert.equal(got.url, 'https://g/audio');
  assert.equal(spawned, false);
});

test('audio url media streams to file, no whole-file buffer', async () => {
  const MP3 = Buffer.concat([Buffer.from('ID3'), Buffer.alloc(200000, 7)]);
  const r = { text: '', buttons: [],
    media: { type: 'audio', url: 'https://example.com/song.mp3' } };
  await ensureMedia(r, async () => new Response(MP3,
    { status: 200, headers: { 'content-type': 'audio/mpeg' } }));
  assert.equal(r.media.mimetype, 'audio/mpeg');
  assert.ok(!r.media.buffer, 'audio must not be buffered whole');
  assert.ok(r.media.filePath && fs.existsSync(r.media.filePath));
  assert.equal(fs.statSync(r.media.filePath).size, MP3.length);
  const p = mediaPayload(r);
  assert.ok(p.audio.stream, 'payload carries a file stream');
  await new Promise(res => { p.audio.stream.on('close', res);
    p.audio.stream.destroy(); });
  fs.rmSync(r.media.filePath, { force: true });
});
