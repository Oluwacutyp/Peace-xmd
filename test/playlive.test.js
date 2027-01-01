// .play live generic break (2027-01-01, Asake): hunting ack, then
// "Something broke on my side" — the ladder's named final error was
// >120 chars, so friendlyError dropped it to the generic line, and
// a dead mp3.pm download (HEAD 403 on the host IP) was accepted as
// a hit so no later rung ever ran. Host shapes reproduced here:
// mp3.pm 403 / variant HTML, InnerTube LOGIN_REQUIRED, yt-dlp
// sign-in wall, SoundCloud no client_id.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeDownloader, mp3pmAudio, parseMp3pm } from '../src/download.js';
import { friendlyError } from '../src/replyquality.js';
import { classifyFailure, errorReply } from '../src/errors.js';
import { ensureMedia, cleanupMediaFile } from '../src/mediaguard.js';

const Q = 'Asake Lonely At The Top';
const GENERIC = /Something broke on my side/;

test('named ladder errors survive friendlyError (never generic)', () => {
  const finals = [
    'no full track found on any source right now (mp3.pm, YouTube, SoundCloud all missed) — I will not send a 29s preview as the song. Try again, or `.play preview Asake` if a preview is really what you want.',
    'preview/short result rejected (0:29) — full track only',
    'already fetching a song for you — one at a time',
    'music queue is full — try again in a moment',
    'yt-dlp provisioning failed (low-mem zipapp) — no python3 on this host',
    "the downloader hit this host's memory limit and was stopped to keep the bot alive — try again, or a shorter song",
    'this media (youtube.com) is private or requires login',
    'this media (youtube.com) is DRM-protected and cannot be downloaded',
  ];
  for (const m of finals) {
    const out = friendlyError(new Error(m));
    assert.doesNotMatch(out, GENERIC, m);
    assert.match(out, /full track|preview|already|queue|provision|memory|login|DRM/i, m);
  }
});

test('errorReply names music failures, not internal', () => {
  const e = new Error('no full track found for "Asake" — mp3.pm: HTTP 403 · YouTube: LOGIN_REQUIRED');
  assert.equal(classifyFailure(e).name, 'no-full-track');
  const r = errorReply({ cmdText: '.play Asake', error: e, from: '1@s.whatsapp.net', chat: '2@g.us' });
  assert.doesNotMatch(r.text, /internal|something broke/i);
  assert.match(r.text, /no-full-track/);
});

test('parseMp3pm: host HTML variants (attr order, extra class, nested tags, http)', () => {
  const html = `<ul>
  <li data-download-url='http://cs1.mp3.pm/download/9/tok/asake.mp3' class="item cplayer-sound-item featured">
    <i class="x cplayer-data-sound-author"><span>Asake</span></i>
    <b class="cplayer-data-sound-title y">Lonely <span>At The Top</span></b>
    <em class="cplayer-data-sound-time">03:10</em></li></ul>`;
  const got = parseMp3pm(html, Q);
  assert.equal(got.durationSecs, 190);
  assert.match(got.url, /^https:\/\/cs1\.mp3\.pm\/download\/9\//);
  assert.match(got.title, /Asake.*Lonely At The Top/);
});

const MP3_HTML = `<li class="cplayer-sound-item" data-download-url="https://cs1.mp3.pm/download/1/tok/a.mp3">
<i class="cplayer-data-sound-author">Asake</i><b class="cplayer-data-sound-title">Lonely At The Top</b>
<em class="cplayer-data-sound-time">03:10</em></li>`;

test('mp3pmAudio: dead download (HEAD 403) is a named rung miss', async () => {
  const fetchImpl = async (url, opts = {}) => {
    if (String(url).includes('mp3.pm/search'))
      return new Response(MP3_HTML, { status: 200 });
    if (opts.method === 'HEAD')
      return new Response('blocked', { status: 403 });
    throw new Error('unexpected ' + url);
  };
  await assert.rejects(() => mp3pmAudio(Q, { fetchImpl }),
    /mp3\.pm download HTTP 403/);
});

// Host shape: every rung misses the way the 256MB host IP misses.
const hostFetch = async (url, opts = {}) => {
  const u = String(url);
  if (u.includes('mp3.pm/search'))
    return new Response('Just a moment...', { status: 403 });
  if (u.includes('youtubei/v1/search'))
    return Response.json({ contents: [{ videoRenderer: {
      videoId: 'abc12345678',
      title: { runs: [{ text: 'Asake - Lonely At The Top' }] },
      lengthText: { simpleText: '3:10' } } }] });
  if (u.includes('youtubei/v1/player'))
    return Response.json({ playabilityStatus: { status: 'LOGIN_REQUIRED' } });
  if (u === 'https://soundcloud.com/')
    return new Response('<html>no scripts here</html>', { status: 200 });
  throw new Error('down ' + u);
};
const deadRun = async () => { throw new Error('Sign in to confirm you are not a bot'); };

test('ladder host-shape all-miss: per-rung named reasons, no generic', async () => {
  const dl = makeDownloader(deadRun, { low: true, fetchImpl: hostFetch });
  const err = await dl(`ytsearch1:${Q}`, 'audio').then(
    () => null, e => e);
  assert.ok(err, 'must reject');
  assert.match(err.message, /no full track/i);
  assert.match(err.message, /mp3\.pm[^·]*403/);
  assert.match(err.message, /YouTube[^·]*LOGIN_REQUIRED/);
  assert.match(err.message, /SoundCloud/i);
  assert.match(err.message, /29s preview/);
  const shown = friendlyError(err);
  assert.doesNotMatch(shown, GENERIC);
  assert.match(shown, /mp3\.pm/);
  assert.equal(classifyFailure(err).name, 'no-full-track');
});

test('ladder recovers past dead mp3.pm download to SoundCloud', async () => {
  const cid = 'a'.repeat(32);
  const fetchImpl = async (url, opts = {}) => {
    const u = String(url);
    if (u.includes('mp3.pm/search'))
      return new Response(MP3_HTML, { status: 200 });
    if (opts.method === 'HEAD')
      return new Response('blocked', { status: 403 });
    if (u.includes('youtubei/v1/search'))
      return Response.json({ contents: [{ videoRenderer: {
        videoId: 'abc12345678',
        title: { runs: [{ text: 'Asake - Lonely At The Top' }] } } }] });
    if (u.includes('youtubei/v1/player'))
      return Response.json({ playabilityStatus: { status: 'LOGIN_REQUIRED' } });
    if (u === 'https://soundcloud.com/')
      return new Response(
        '<script src="https://a-v2.sndcdn.com/assets/app-1.js"></script>',
        { status: 200 });
    if (u.includes('a-v2.sndcdn.com'))
      return new Response(`x={client_id:"${cid}"}`, { status: 200 });
    if (u.includes('api-v2.soundcloud.com/search'))
      return Response.json({ collection: [{
        title: 'Lonely At The Top', user: { username: 'Asake' },
        duration: 190000,
        media: { transcodings: [{ format: { protocol: 'progressive' },
          url: 'https://api-v2.soundcloud.com/stream/1' }] } }] });
    if (u.includes('api-v2.soundcloud.com/stream'))
      return Response.json({ url: 'https://cf-media.sndcdn.com/a.mp3' });
    throw new Error('down ' + u);
  };
  const dl = makeDownloader(deadRun, { low: true, fetchImpl });
  const got = await dl(`ytsearch1:${Q}`, 'audio');
  assert.equal(got.source, 'soundcloud');
  assert.equal(got.durationSecs, 190);
});

test('ensureMedia audio fetch uses browser-shaped headers (CDN 403 shape)', async () => {
  let seen = null;
  const mp3 = Buffer.concat([Buffer.from('ID3'), Buffer.alloc(200)]);
  const fetchImpl = async (url, opts = {}) => {
    seen = opts.headers || {};
    return new Response(mp3, { status: 200,
      headers: { 'content-type': 'audio/mpeg' } });
  };
  const reply = { text: 'r', media: { type: 'audio',
    url: 'https://cs1.mp3.pm/download/1/tok/a.mp3', caption: 'r' } };
  const out = await ensureMedia(reply, fetchImpl);
  assert.ok(out.media?.filePath, 'audio streamed to file');
  cleanupMediaFile(out);
  assert.match(seen['user-agent'] || '', /Mozilla/);
});

test('.play error reply carries named cause + retry/preview doors', () => {
  const src = fs.readFileSync(
    new URL('../src/commands.js', import.meta.url), 'utf8');
  assert.match(src, /couldn't fetch the full track/);
  assert.match(src, /Try again/);
  assert.match(src, /\.play preview /);
});
