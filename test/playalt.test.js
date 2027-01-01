// Play alt ladder (live 2026-12-31 20:15): InnerTube LOGIN_REQUIRED,
// zipapp default client LOGIN_REQUIRED, honest error, no audio.
// Measured: yt-dlp player_client=tv_embedded extracts the same video
// (itag140) from the datacenter IP; SoundCloud progressive uploads and
// Deezer previews are pure-JS fallbacks. Ladder low-mem audio:
// InnerTube -> yt-dlp tv_embedded -> yt-dlp default -> SoundCloud
// scored progressive -> Deezer 30s preview (labelled) -> honest error.
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDownloader, scoreTrack, soundcloudAudio,
  deezerPreview, ytdlpArgs } from '../src/download.js';

const apiMiss = async url => {
  if (String(url).includes('youtubei'))
    return { ok: true, status: 200, json: async () => ({}) };
  throw new Error('unexpected fetch ' + url);
};

test('ytdlpArgs: tv_embedded client rung carries extractor-args', () => {
  const args = ytdlpArgs('ytsearch1:x', 'audio', true, 'tv_embedded');
  assert.ok(args.join(' ').includes(
    'youtube:player_client=tv_embedded'));
  assert.ok(!ytdlpArgs('ytsearch1:x', 'audio', true).join(' ')
    .includes('player_client'));
});

test('low-mem play: tv_embedded rung delivers after API miss', async () => {
  const seen = [];
  const run = async args => { seen.push(args.join(' '));
    if (!args.join(' ').includes('tv_embedded'))
      throw new Error('Sign in to confirm you are not a bot');
    return 'Asake - Lonely At The Top\thttps://example.com/a.m4a\t2:37'; };
  const dl = makeDownloader(run, { low: true, fetchImpl: apiMiss });
  const got = await dl('ytsearch1:Asake Lonely At The Top', 'audio');
  assert.equal(got.url, 'https://example.com/a.m4a');
  assert.ok(seen[0].includes('tv_embedded'), 'tv_embedded tried first');
});

test('scoreTrack: instrumental/cover rejected, real match wins', () => {
  const q = 'Asake Lonely At The Top';
  assert.ok(scoreTrack(q, 'Asake - Lonely At The Top', 'Asake', 157) > 0);
  assert.equal(scoreTrack(q,
    'Asake Lonely at the top instrumental', 'x', 156), -1);
  assert.equal(scoreTrack(q, 'Lonely At The Top (cover)', 'x', 157), -1);
  assert.equal(scoreTrack(q, 'At The Top', 'Umair', 180), -1);
  assert.equal(scoreTrack(q, 'Asake - Lonely At The Top', 'x', 20), -1);
});

const scFetch = async url => {
  const u = String(url);
  if (u === 'https://soundcloud.com/')
    return { ok: true, status: 200, text: async () =>
      '<script src="https://a-v2.sndcdn.com/assets/app-1.js"></script>' };
  if (u.includes('sndcdn.com/assets'))
    return { ok: true, status: 200, text: async () =>
      'x={client_id:"' + 'a'.repeat(32) + '"}' };
  if (u.includes('api-v2.soundcloud.com/search'))
    return { ok: true, status: 200, json: async () => ({ collection: [
      { title: 'Asake Lonely instrumental', duration: 156000,
        user: { username: 'x' }, media: { transcodings: [
          { url: 'https://api-v2.soundcloud.com/t/1',
            format: { protocol: 'progressive' } }] } },
      { title: 'Asake - Lonely At The Top', duration: 157000,
        user: { username: 'fan' }, media: { transcodings: [
          { url: 'https://api-v2.soundcloud.com/t/2',
            format: { protocol: 'progressive' } }] } }] }) };
  if (u.includes('/t/2'))
    return { ok: true, status: 200, json: async () =>
      ({ url: 'https://cf-media.sndcdn.com/song.mp3' }) };
  throw new Error('unexpected ' + u);
};

test('soundcloudAudio: scored progressive stream, no child', async () => {
  const got = await soundcloudAudio('Asake Lonely At The Top',
    { fetchImpl: scFetch });
  assert.equal(got.url, 'https://cf-media.sndcdn.com/song.mp3');
  assert.match(got.title, /Lonely/);
});

test('deezerPreview: labelled 30s preview last rung', async () => {
  const fetchImpl = async () => ({ ok: true, status: 200,
    json: async () => ({ data: [{ title: 'Lonely At The Top',
      artist: { name: 'Asake' }, duration: 157,
      preview: 'https://cdns-preview.dzcdn.net/p.mp3' }] }) });
  const got = await deezerPreview('Asake Lonely At The Top',
    { fetchImpl });
  assert.match(got.title, /preview/i);
  assert.equal(got.url, 'https://cdns-preview.dzcdn.net/p.mp3');
});

test('low-mem play: yt-dlp dead -> SoundCloud rung delivers', async () => {
  const fetchImpl = async url => String(url).includes('youtubei')
    ? apiMiss(url) : scFetch(url);
  const run = async () => { throw new Error('Sign in to confirm'); };
  const dl = makeDownloader(run, { low: true, fetchImpl });
  const got = await dl('ytsearch1:Asake Lonely At The Top', 'audio');
  assert.equal(got.url, 'https://cf-media.sndcdn.com/song.mp3');
});
