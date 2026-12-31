import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { ANIME_COMMANDS, formatAnimeCard, formatCountdown, trailerUrlOf } from '../src/anime.js';
import { friendlyYtdlpError, makeDownloader, makeSearcher } from '../src/download.js';

const say = (p, text, extra = {}) => p.handle({
  from: 'u@s.whatsapp.net', name: 'Ada', chat: 'g@g.us',
  text, isGroup: true, isAdmin: true, botAdmin: true, ...extra,
});

function fakeFetch(url, opts) {
  const u = String(url);
  const json = body => Promise.resolve({ ok: true, status: 200, json: async () => body });
  if (u.includes('api.jikan.moe/v4/seasons/now')) {
    return json({ data: [
      { title: 'Frieren', score: 9.1, episodes: 28, broadcast: { string: 'Fridays at 23:00 (JST)' } },
      { title: 'Dungeon Meshi', score: 8.6, episodes: 24 },
    ] });
  }
  if (u.includes('api.jikan.moe/v4/seasons/2026/summer')) {
    return json({ data: [
      { title: 'The Exiled Heavy Knight', score: 7.9, episodes: 26, broadcast: { string: 'Fridays' } },
    ] });
  }
  if (u.includes('api.jikan.moe/v4/schedules?filter=monday')) {
    return json({ data: [
      { title: 'Monday Show', score: 7.5, episodes: 12, broadcast: { string: 'Mondays at 21:00 (JST)' } },
    ] });
  }
  if (u.includes('api.jikan.moe/v4/top/anime')) {
    return json({ data: [
      { title: 'Fullmetal Alchemist: Brotherhood', score: 9.1, episodes: 64 },
    ] });
  }
  if (u.includes('api.jikan.moe/v4/anime') && u.includes('no-trailer')) {
    return json({ data: [
      { title: 'Quiet Anime', url: 'https://myanimelist.net/anime/1', trailer: {}, images: { jpg: { image_url: 'https://img.example/q.jpg' } } },
    ] });
  }
  if (u.includes('api.jikan.moe/v4/anime')) {
    return json({ data: [{
      title: 'Cowboy Bebop',
      year: 1998,
      score: 8.75,
      episodes: 26,
      status: 'Finished Airing',
      synopsis: 'Space bounty hunters.',
      genres: [{ name: 'Action' }, { name: 'Sci-Fi' }],
      studios: [{ name: 'Sunrise' }],
      broadcast: { string: 'Saturdays at 01:00 (JST)' },
      trailer: { youtube_id: 'QCaEJZqLeTU' },
      url: 'https://myanimelist.net/anime/1/Cowboy_Bebop',
      images: { jpg: { image_url: 'https://img.example/cb.jpg' } },
    }] });
  }
  if (u.includes('graphql.anilist.co')) {
    const body = JSON.parse(opts?.body || '{}');
    if (String(body.variables?.search).includes('missing')) return json({ data: { Media: null } });
    return json({ data: { Media: {
      title: { english: 'The Exiled Heavy Knight Knows How to Game the System', romaji: 'Tsuihou' },
      status: 'RELEASING',
      episodes: 26,
      averageScore: 78,
      seasonYear: 2026,
      siteUrl: 'https://anilist.co/anime/12345',
      coverImage: { large: 'https://img.example/hk.jpg' },
      genres: ['Action', 'Adventure', 'Fantasy'],
      studios: { nodes: [{ name: 'GoHands' }] },
      nextAiringEpisode: { episode: 27, timeUntilAiring: 90060 },
      externalLinks: [
        { site: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/example', type: 'STREAMING' },
        { site: 'Official Site', url: 'https://example.com', type: 'INFO' },
      ],
    } } });
  }
  return Promise.resolve({ ok: false, status: 404, json: async () => ({}) });
}

const makePeace = (extra = {}) => new Peace({
  owner: 'owner@s.whatsapp.net',
  fetchImpl: fakeFetch,
  downloader: async (target, kind) => ({ title: `DL ${kind}`, url: 'https://cdn.example/trailer.mp4', duration: '1:30' }),
  ...extra,
});

test('anime commands registered with zero collisions', () => {
  assert.equal(ANIME_COMMANDS.length, 6);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
  for (const name of ['airing', 'seasonal', 'schedule', 'topanime', 'trailer', 'wheretowatch']) {
    assert.ok(all.includes(name), name);
  }
});

test('anime helpers: countdown, trailer URL, rich card', () => {
  assert.equal(formatCountdown(90060), '1d 1h');
  assert.equal(formatCountdown(3720), '1h 2m');
  assert.equal(formatCountdown(180), '3m');
  assert.equal(trailerUrlOf({ trailer: { url: 'https://youtu.be/abc12345' } }), 'https://youtu.be/abc12345');
  assert.equal(trailerUrlOf({ trailer: { youtube_id: 'QCaEJZqLeTU' } }), 'https://www.youtube.com/watch?v=QCaEJZqLeTU');
  assert.equal(trailerUrlOf({}), '');
  const card = formatAnimeCard({
    title: 'Cowboy Bebop', year: 1998, score: 8.75, episodes: 26, status: 'Finished',
    genres: [{ name: 'Action' }], studios: [{ name: 'Sunrise' }],
    broadcast: { string: 'Saturdays' }, synopsis: 'Space jazz.',
    trailer: { youtube_id: 'QCaEJZqLeTU' }, url: 'https://myanimelist.net/anime/1',
  });
  assert.match(card, /Cowboy Bebop/);
  assert.match(card, /Action/);
  assert.match(card, /Sunrise/);
  assert.match(card, /\.video https:\/\/www\.youtube\.com\/watch\?v=QCaEJZqLeTU/);
  assert.match(card, /myanimelist\.net/);
});

test('Jikan & AniList anime commands', async () => {
  const p = makePeace();
  const anime = await say(p, '.anime cowboy bebop');
  assert.equal(anime.media.type, 'image');
  assert.match(anime.media.caption, /Cowboy Bebop/);
  assert.match(anime.media.caption, /Sunrise/);

  assert.match((await say(p, '.airing')).text, /Frieren/);
  assert.match((await say(p, '.ongoing')).text, /Dungeon Meshi/);

  assert.match((await say(p, '.seasonal')).text, /Frieren/);
  assert.match((await say(p, '.seasonal 2026 summer')).text, /The Exiled Heavy Knight/);
  assert.match((await say(p, '.seasonal bad')).text, /Usage:/);

  assert.match((await say(p, '.schedule monday')).text, /Monday Show/);
  assert.match((await say(p, '.schedule funday')).text, /Usage:/);

  assert.match((await say(p, '.topanime airing')).text, /Fullmetal Alchemist/);
  assert.match((await say(p, '.topanime invalid')).text, /Usage:/);

  const tr = await say(p, '.trailer cowboy bebop');
  assert.equal(tr.media.type, 'video');
  assert.match(tr.media.caption, /Official Trailer/);

  assert.match((await say(p, '.trailer no-trailer')).text, /No official trailer/);
  assert.match((await say(p, '.trailer')).text, /Usage:/);

  const pFail = makePeace({ downloader: async () => { throw new Error('yt-dlp unavailable'); } });
  const trFallback = await say(pFail, '.trailer cowboy bebop');
  assert.equal(trFallback.media.type, 'image');
  assert.match(trFallback.media.caption, /https:\/\/www\.youtube\.com\/watch\?v=QCaEJZqLeTU/);

  const w = await say(p, '.wheretowatch heavy knight');
  assert.equal(w.media.type, 'image');
  assert.match(w.media.caption, /Crunchyroll/);
  assert.match(w.media.caption, /Episode 27 airs in 1d 1h/);
  assert.doesNotMatch(w.media.caption, /Official Site/);

  assert.match((await say(p, '.wheretowatch missing')).text, /No anime found/);
  assert.match((await say(p, '.wheretowatch')).text, /Usage:/);
});

test('friendlyYtdlpError normalizes unsupported and gated links', async () => {
  assert.match(
    friendlyYtdlpError('ERROR: Unsupported URL: https://kwik.cx/f/uvRGXJx22paT', 'https://kwik.cx/f/uvRGXJx22paT'),
    /kwik\.cx.*not supported for direct download/i,
  );
  assert.match(
    friendlyYtdlpError('ERROR: [generic] page: Unable to download webpage: HTTP Error 403: Forbidden', 'https://9anime.org.lv/ep-26/'),
    /9anime\.org\.lv.*bot protection.*cannot bypass/i,
  );
  assert.match(
    friendlyYtdlpError('ERROR: Cloudflare Turnstile challenge detected', 'https://kwik.cx/f/abc'),
    /cannot bypass verification gates/i,
  );
  assert.match(friendlyYtdlpError('ERROR: This video is DRM protected'), /DRM-protected/);
  assert.match(friendlyYtdlpError('ERROR: Sign in to confirm you are not a bot'), /private or requires login/);
  assert.match(friendlyYtdlpError('ERROR: Video is not available in your country'), /region-restricted/);
  assert.match(friendlyYtdlpError('spawn yt-dlp ENOENT'), /could not be provisioned/);
  assert.match(friendlyYtdlpError('Command timed out after 90000ms'), /timed out/);

  const dl = makeDownloader(async () => { throw new Error('ERROR: Unsupported URL: https://kwik.cx/f/x'); });
  await assert.rejects(() => dl('https://kwik.cx/f/x', 'video'), /kwik\.cx.*not supported/);

  const sr = makeSearcher(async () => { throw new Error('spawn yt-dlp ENOENT'); });
  await assert.rejects(() => sr('test'), /could not be provisioned/);
});
