// .play source ladder 2027-01-01 (owner songs: T.I. Blaze Lose
// My Mind, Juice WRLD Lucid Dreams, Lithe Tore Up). Live shapes:
// mp3.pm search 404 = catalog miss (never cooldown), Audius
// public API full stream, LoadedHitz WP post + direct CDN MP3
// with duration proven from ID3+frame bitrate, Dailymotion
// official video search. Duration gate stays everywhere.
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDownloader, mp3pmAudio, audiusAudio,
  naijaBlogAudio, dailymotionSearch, searchVariants,
  mp3FrameBitrateKbps, id3v2Size, scoreTrack,
  mdundoAudio }
  from '../src/download.js';

const LUCID_HTML = `<li class="cplayer-sound-item" data-download-url="https://cs1.mp3.pm/download/1/dead/a.mp3">
<i class="cplayer-data-sound-author">Juice WRLD</i><b class="cplayer-data-sound-title">Lucid Dreams</b>
<em class="cplayer-data-sound-time">04:00</em></li>
<li class="cplayer-sound-item" data-download-url="https://cs1.mp3.pm/download/2/live/b.mp3">
<i class="cplayer-data-sound-author">Juice WRLD</i><b class="cplayer-data-sound-title">Lucid Dreams</b>
<em class="cplayer-data-sound-time">04:00</em></li>`;

test('mp3.pm: dead first candidate falls through to live second', async () => {
  const fetchImpl = async (url) => {
    const u = String(url);
    if (u.includes('/search')) return new Response(LUCID_HTML);
    if (u.includes('/dead/')) return new Response('gone', { status: 404 });
    return new Response(Buffer.alloc(1024), { status: 206,
      headers: { 'content-type': 'audio/mpeg',
        'content-range': 'bytes 0-1023/9601611' } });
  };
  const got = await mp3pmAudio('Juice WRLD Lucid Dreams', { fetchImpl });
  assert.match(got.url, /\/live\//);
  assert.equal(got.sizeBytes, 9601611);
  assert.equal(got.durationSecs, 240);
});

test('mp3.pm: search 404 is catalog miss, noCooldown', async () => {
  const fetchImpl = async () => new Response('nf', { status: 404 });
  const err = await mp3pmAudio('T.I. Blaze Lose My Mind',
    { fetchImpl }).then(() => null, e => e);
  assert.match(err.message, /no results \(404\)/);
  assert.equal(err.noCooldown, true);
});

test('searchVariants strips punctuation and feat tails', () => {
  assert.deepEqual(searchVariants('T.I. Blaze Lose My Mind'),
    ['T.I. Blaze Lose My Mind', 'T I Blaze Lose My Mind']);
  assert.ok(searchVariants('Lithe Tore Up (feat. X)')
    .includes('Lithe Tore Up'));
});

test('scoreTrack rejects speed-up and mashup variants', () => {
  assert.equal(scoreTrack('Juice WRLD Lucid Dreams',
    'Lucid Dreams Speed Up', 'DJ', 229), -1);
  assert.equal(scoreTrack('Juice WRLD Lucid Dreams',
    'Juice WRLD - Lucid Dreams x Other - Song', '', 200), -1);
  assert.ok(scoreTrack('Juice WRLD Lucid Dreams',
    'Lucid Dreams', 'Juice WRLD', 239) > 0);
});

test('audius: scored full stream, dead stream falls through', async () => {
  const fetchImpl = async (url) => {
    const u = String(url);
    if (u.includes('/tracks/search'))
      return Response.json({ data: [
        { id: 'dead1', title: 'Lucid Dreams', duration: 239,
          is_streamable: true, user: { name: 'Juice WRLD' } },
        { id: 'live2', title: 'Lucid Dreams', duration: 240,
          is_streamable: true, user: { name: 'Juice WRLD' } },
        { id: 'spd3', title: 'Lucid Dreams Speed Up',
          duration: 229, is_streamable: true,
          user: { name: 'DJ' } }] });
    if (u.includes('dead1'))
      return Response.json({ error: 'gone' }, { status: 404 });
    return new Response(Buffer.alloc(1024), { status: 206,
      headers: { 'content-type': 'audio/mpeg' } });
  };
  const got = await audiusAudio('Juice WRLD Lucid Dreams',
    { fetchImpl });
  assert.match(got.url, /live2/);
  assert.equal(got.source, 'audius');
  assert.equal(got.durationSecs, 240);
});

// ID3v2 tag 754377 bytes + MPEG1 L3 224kbps frame: the real
// Lose My Mind file shape (4,952,489 bytes -> 150s exact).
function mp3Head(tagBytes) {
  const head = Buffer.alloc(4096);
  head.write('ID3', 0);
  const n = tagBytes - 10;
  head[6] = (n >> 21) & 0x7f; head[7] = (n >> 14) & 0x7f;
  head[8] = (n >> 7) & 0x7f; head[9] = n & 0x7f;
  return head;
}
test('mp3 duration proof: ID3 size + frame bitrate', () => {
  assert.equal(id3v2Size(mp3Head(754377)), 754377);
  const frame = Buffer.from([0xff, 0xfb, 0xc4, 0x00]);
  assert.equal(mp3FrameBitrateKbps(frame), 224);
});

test('loadedhitz: WP title search + CDN file, duration proven', async () => {
  const total = 4952489;
  const fetchImpl = async (url, opts = {}) => {
    const u = String(url);
    if (u.includes('wp-json')) {
      if (!u.includes('Lose%20My%20Mind'))
        return Response.json([]);
      return Response.json([{ title: { rendered:
          'T.I BLAZE – Lose My Mind' },
        content: { rendered: '<a href="https://cdn.loadedhitz' +
          '.com.ng/music/TI_BLAZE_-_Lose_My_Mind.mp3?_=7">DL</a>' } }]);
    }
    const range = opts.headers?.range || '';
    if (range.startsWith('bytes=0-'))
      return new Response(mp3Head(754377), { status: 206,
        headers: { 'content-range': `bytes 0-4095/${total}` } });
    return new Response(Buffer.from([0xff, 0xfb, 0xc4, 0x00, 1, 2]),
      { status: 206, headers: {
        'content-range': `bytes 754377-754382/${total}` } });
  };
  const got = await naijaBlogAudio('T.I. Blaze Lose My Mind',
    { fetchImpl });
  assert.equal(got.source, 'loadedhitz');
  assert.equal(got.durationSecs, 150);
  assert.equal(got.sizeBytes, total);
});

test('dailymotion: exact official video scored, near-miss refused', async () => {
  const fetchImpl = async () => Response.json({ list: [
    { id: 'x711dsu', title: 'Juice WRLD - Lucid Dreams',
      duration: 231 },
    { id: 'x7p4hh3', title: 'Lucid Dreams (fooni Remix)',
      duration: 168 }] });
  const hit = await dailymotionSearch('Juice WRLD Lucid Dreams',
    { fetchImpl });
  assert.equal(hit.id, 'x711dsu');
  assert.equal(hit.durationSecs, 231);
  const miss = await dailymotionSearch('Lithe Tore Up', {
    fetchImpl: async () => Response.json({ list: [
      { id: 'x3mt3dh', title: 'Tore up Meaning', duration: 30 }] }),
  }).then(() => null, e => e);
  assert.equal(miss.noCooldown, true);
});

test('ladder: 404 catalog miss does not cool mp3.pm down', async () => {
  let mp3Searches = 0;
  const fetchImpl = async (url) => {
    const u = String(url);
    if (u.includes('mp3.pm/search')) {
      mp3Searches++;
      if (u.includes('Lose')) return new Response('nf', { status: 404 });
      return new Response(LUCID_HTML);
    }
    if (u.includes('cs1.mp3.pm'))
      return new Response(Buffer.alloc(1024), { status: 206,
        headers: { 'content-type': 'audio/mpeg',
          'content-range': 'bytes 0-1023/9601611' } });
    throw new Error('down ' + u);
  };
  const deadRun = async () => {
    throw new Error('Sign in to confirm you are not a bot');
  };
  const dl = makeDownloader(deadRun, { low: true, fetchImpl });
  await assert.rejects(
    () => dl('ytsearch1:T.I. Blaze Lose My Mind', 'audio'),
    /no full track/i);
  const before = mp3Searches;
  const got = await dl('ytsearch1:Juice WRLD Lucid Dreams', 'audio');
  assert.equal(got.source, 'mp3.pm');
  assert.ok(mp3Searches > before, 'mp3.pm retried after 404 miss');
});

test('Mdundo: server-rendered search, scored, stream url', async () => {
  const html = `<a href="https://mdundo.com/dl/111"><img/></a>
<a href="https://mdundo.com/song/111" class="song-info"><span class="song-title">Lose My Mind</span><span class="song-author">Kayode</span></a><span class="song-time stream_off">3:20</span>
<a href="https://mdundo.com/dl/222"><img/></a>
<a href="https://mdundo.com/song/222" class="song-info"><span class="song-title">Lose My Mind</span><span class="song-author">T.I. Blaze</span></a><span class="song-time stream_off">2:30</span>`;
  const fetchImpl = async () => new Response(html,
    { headers: { 'content-type': 'text/html' } });
  const got = await mdundoAudio('T.I. Blaze Lose My Mind',
    { fetchImpl });
  assert.equal(got.source, 'mdundo');
  assert.equal(got.durationSecs, 150);
  assert.match(got.url, /mdundo\.com\/stream\/222/);
});

test('InnerTube audio search: wrong-artist top hit refused', async () => {
  const { innertubeMedia } = await import('../src/download.js');
  const searchBody = { contents: [{ videoRenderer: {
    videoId: 'aaaaaaaaaaa',
    title: { runs: [{ text: 'Don Toliver - TORE UP [Official Audio]' }] },
    ownerText: { runs: [{ text: 'Don Toliver' }] } } },
    { videoRenderer: {
    videoId: 'bbbbbbbbbbb',
    title: { runs: [{ text: 'Lithe - Tore Up (Official Audio)' }] },
    ownerText: { runs: [{ text: 'Lithe' }] } } }] };
  const fetchImpl = async (url, opts = {}) => {
    if (String(url).includes('/search'))
      return new Response(JSON.stringify(searchBody),
        { headers: { 'content-type': 'application/json' } });
    const { videoId } = JSON.parse(opts.body);
    return new Response(JSON.stringify({
      playabilityStatus: { status: 'OK' },
      videoDetails: { title: videoId === 'bbbbbbbbbbb'
        ? 'Lithe - Tore Up (Official Audio)'
        : 'Don Toliver - TORE UP [Official Audio]',
        lengthSeconds: '171' },
      streamingData: { adaptiveFormats: [
        { url: 'https://rr.example/audio', mimeType: 'audio/mp4',
          bitrate: 64000 }] } }),
      { headers: { 'content-type': 'application/json' } });
  };
  const got = await innertubeMedia('ytsearch1:Lithe Tore Up',
    { fetchImpl, kind: 'audio' });
  assert.match(got.title, /Lithe/);
});
