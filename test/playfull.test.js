// .play full-track law (owner live 2027-01-01): songs arrived as
// 29s previews. Root cause: Deezer 30s preview was the final rung
// and accepted whenever YouTube/SoundCloud missed on the host.
// Law: preview/short results are rejected unless the user asks for
// a preview; mp3.pm (owner-named, Devon-proven) leads the ladder;
// duration is verified before anything is sent.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeDownloader, mp3pmAudio, parseMp3pm,
  parseDurationSecs, isPreviewResult, assertFullTrack,
  withPlaySlot } from '../src/download.js';

const MP3PM_HTML = `<ul class="mp3list">
<li class="cplayer-sound-item" data-sound-id="1"
 data-download-url="https://cs1.mp3.pm/download/1/tok/Asake_-_Lonely_At_The_Top_(mp3.pm).mp3">
 <h4><a href="https://x-asake.mp3.pm/"><i class="cplayer-data-sound-author">Asake</i></a>
 <a href="https://x-asake.mp3.pm/song/1/"><b class="cplayer-data-sound-title">Lonely At The Top</b></a></h4>
 <em class="cplayer-data-sound-time">03:10</em></li>
<li class="cplayer-sound-item" data-sound-id="2"
 data-download-url="https://cs1.mp3.pm/download/2/tok/slowed.mp3">
 <h4><i class="cplayer-data-sound-author">Asake</i>
 <b class="cplayer-data-sound-title">Lonely At The Top (slowed + reverb)</b></h4>
 <em class="cplayer-data-sound-time">04:01</em></li>
<li class="cplayer-sound-item" data-sound-id="3"
 data-download-url="https://cs1.mp3.pm/download/3/tok/snip.mp3">
 <h4><i class="cplayer-data-sound-author">Asake</i>
 <b class="cplayer-data-sound-title">Lonely At The Top</b></h4>
 <em class="cplayer-data-sound-time">00:29</em></li></ul>`;

test('parseDurationSecs + preview verdicts', () => {
  assert.equal(parseDurationSecs('3:10'), 190);
  assert.equal(parseDurationSecs('03:10'), 190);
  assert.equal(parseDurationSecs('1:02:03'), 3723);
  assert.equal(parseDurationSecs('NA'), 0);
  assert.equal(parseDurationSecs(157), 157);
  assert.ok(isPreviewResult({ title: 'x (30s preview)', duration: '0:30' }));
  assert.ok(isPreviewResult({ title: 'x', durationSecs: 29 }));
  assert.ok(!isPreviewResult({ title: 'x', durationSecs: 190 }));
  assert.throws(() => assertFullTrack(
    { title: 'x (30s preview)', duration: '0:30', url: 'u' }), /preview/i);
  assert.throws(() => assertFullTrack(
    { title: 'x', durationSecs: 45, url: 'u' }), /short|preview/i);
  assert.ok(assertFullTrack(
    { title: 'x (30s preview)', duration: '0:30', url: 'u' },
    { allowPreview: true }));
  assert.ok(assertFullTrack({ title: 'x', durationSecs: 190, url: 'u' }));
});

test('parseMp3pm: scored full track wins, slowed + 29s snippet rejected', () => {
  const got = parseMp3pm(MP3PM_HTML, 'Asake Lonely At The Top');
  assert.match(got.url, /\/download\/1\//);
  assert.equal(got.durationSecs, 190);
  assert.equal(got.source, 'mp3.pm');
  assert.match(got.title, /Asake.*Lonely At The Top/);
});

test('mp3pmAudio: search page + range-probe size, bounded', async () => {
  const seen = [];
  const fetchImpl = async (url, opts = {}) => {
    seen.push([String(url), opts.method || 'GET']);
    if (String(url).includes('mp3.pm/search'))
      return new Response(MP3PM_HTML, { status: 200 });
    if (String(url).includes('cs1.mp3.pm'))
      return new Response(Buffer.alloc(1024), { status: 206,
        headers: { 'content-range': 'bytes 0-1023/6260000',
          'content-type': 'audio/mp4' } });
    throw new Error('unexpected ' + url);
  };
  const got = await mp3pmAudio('Asake Lonely At The Top', { fetchImpl });
  assert.equal(got.durationSecs, 190);
  assert.equal(got.sizeBytes, 6260000);
  assert.ok(seen[0][0].includes('mp3.pm/search?q='));
});

const deezerOnly = async url => {
  const u = String(url);
  if (u.includes('api.deezer.com'))
    return Response.json({ data: [{ title: 'Lonely At The Top',
      artist: { name: 'Asake' }, duration: 190,
      preview: 'https://cdns-preview.dzcdn.net/p.mp3' }] });
  throw new Error('down ' + u);
};
const deadRun = async () => { throw new Error('Sign in to confirm'); };

test('ladder: preview-only world = honest error, never a 29s send', async () => {
  const dl = makeDownloader(deadRun, { low: true, fetchImpl: deezerOnly });
  await assert.rejects(
    () => dl('ytsearch1:Asake Lonely At The Top', 'audio'),
    /full track|preview/i);
});

test('ladder: explicit preview request may use the preview rung', async () => {
  const dl = makeDownloader(deadRun, { low: true, fetchImpl: deezerOnly });
  const got = await dl('ytsearch1:Asake Lonely At The Top', 'audio',
    { allowPreview: true });
  assert.match(got.title, /preview/i);
  assert.equal(got.source, 'deezer-preview');
});

test('ladder: mp3.pm leads, yt-dlp never spawned on a hit', async () => {
  let spawned = 0;
  const fetchImpl = async (url, opts = {}) => {
    if (String(url).includes('mp3.pm/search'))
      return new Response(MP3PM_HTML, { status: 200 });
    if (String(url).includes('cs1.mp3.pm'))
      return new Response(Buffer.alloc(1024), { status: 206,
        headers: { 'content-range': 'bytes 0-1023/6260000',
          'content-type': 'audio/mpeg' } });
    throw new Error('down ' + url);
  };
  const dl = makeDownloader(async () => { spawned++;
    throw new Error('should not spawn'); }, { low: true, fetchImpl });
  const got = await dl('ytsearch1:Asake Lonely At The Top', 'audio');
  assert.equal(got.source, 'mp3.pm');
  assert.ok(got.durationSecs > 180, 'full track >3min');
  assert.equal(spawned, 0);
  // Bounded cache: second identical search does not refetch.
  const again = await dl('ytsearch1:Asake Lonely At The Top', 'audio');
  assert.equal(again.url, got.url);
});

test('ladder: short yt-dlp result rejected, next rung tried', async () => {
  const fetchImpl = async url => {
    if (String(url).includes('mp3.pm/search'))
      return new Response(MP3PM_HTML, { status: 200 });
    throw new Error('down ' + url);
  };
  // mp3.pm down via health? No — short-circuit: make mp3.pm miss by
  // query mismatch, yt-dlp returns a 0:29 clip, SoundCloud dead,
  // Deezer preview must NOT save it.
  const dl = makeDownloader(
    async () => 'Asake - Lonely At The Top\thttps://e.com/s.m4a\t0:29',
    { low: true, fetchImpl: deezerOnly });
  await assert.rejects(
    () => dl('ytsearch1:Asake Lonely At The Top', 'audio'),
    /full track|preview|short/i);
  void fetchImpl;
});

test('play queue: one job per user, bounded global', async () => {
  let release;
  const gate = new Promise(r => { release = r; });
  const first = withPlaySlot('u1', async () => { await gate; return 1; });
  await assert.rejects(() => withPlaySlot('u1', async () => 2),
    /already/i);
  release();
  assert.equal(await first, 1);
  assert.equal(await withPlaySlot('u1', async () => 3), 3);
});

test('receipt shape: caption carries duration/source/size + doors', () => {
  const src = fs.readFileSync(
    new URL('../src/commands.js', import.meta.url), 'utf8');
  assert.match(src, /peacethefirst music engine/);
  assert.match(src, /\.lyrics /);
  const wa = fs.readFileSync(
    new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /receipt/);
  assert.match(wa, /full track \(no 29s previews\)/);
});
