// Anime discovery module — official public metadata APIs only (Jikan/MAL +
// AniList GraphQL) plus official trailer playback via the existing yt-dlp
// downloader. Never scrapes unauthorized mirrors or bypasses bot checks.

import { friendlyError } from './replyquality.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const media = (type, url, caption) => R(caption || '', { media: { type, url, caption } });
const guarded = fn => async ctx => {
  try { return await fn(ctx); }
  catch (e) { return R(friendlyError(e)); }
};
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });

async function getJSON(ctx, url, opts) {
  const res = await ctx.peace.fetch(url, { signal: AbortSignal.timeout(15000), ...opts });
  if (!res.ok) throw new Error(`source returned ${res.status}`);
  return readBoundedJson(res, 2 * 1024 * 1024);
}

const VALID_DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const VALID_SEASONS = ['winter', 'spring', 'summer', 'fall'];
const VALID_TOP_FILTERS = ['airing', 'upcoming', 'bypopularity', 'favorite'];

export function formatCountdown(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function trailerUrlOf(anime) {
  const direct = anime?.trailer?.url;
  if (direct && /^https?:\/\//.test(direct)) return direct;
  const ytId = anime?.trailer?.youtube_id;
  if (ytId && /^[\w-]{6,}$/.test(ytId)) return `https://www.youtube.com/watch?v=${ytId}`;
  return '';
}

export function formatAnimeCard(a) {
  const lines = [
    `🎌 *${a.title}* (${a.year || '?'})`,
    `⭐ ${a.score || '-'} · ${a.episodes || '?'} eps · ${a.status || 'Unknown'}`,
  ];
  const genres = Array.isArray(a.genres) ? a.genres.map(g => g?.name).filter(Boolean).slice(0, 3) : [];
  const studios = Array.isArray(a.studios) ? a.studios.map(s => s?.name).filter(Boolean).slice(0, 2) : [];
  if (genres.length) lines.push(`🏷️ ${genres.join(', ')}`);
  if (studios.length) lines.push(`🎬 ${studios.join(', ')}`);
  if (a.broadcast?.string) lines.push(`🗓️ ${a.broadcast.string}`);
  if (a.synopsis) lines.push(String(a.synopsis).slice(0, 300));
  const trailer = trailerUrlOf(a);
  if (trailer) lines.push(`▶️ Trailer: .video ${trailer}`);
  if (a.url && /^https?:\/\//.test(a.url)) lines.push(`🔗 ${a.url}`);
  return lines.join('\n');
}

function formatListRow(a, i) {
  const score = a.score ? `⭐ ${a.score}` : '⭐ -';
  const eps = a.episodes ? `${a.episodes} eps` : '? eps';
  const when = a.broadcast?.string ? ` · ${a.broadcast.string}` : '';
  return `${i + 1}. *${a.title}* — ${score} · ${eps}${when}`;
}

function todayWeekday(now = new Date()) {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[now.getUTCDay()];
}

const ANILIST_WATCH_QUERY = `
query ($search: String) {
  Media(search: $search, type: ANIME, isAdult: false) {
    title { english romaji }
    status
    episodes
    averageScore
    seasonYear
    siteUrl
    coverImage { large }
    genres
    studios(isMain: true) { nodes { name } }
    nextAiringEpisode { episode timeUntilAiring }
    externalLinks { site url type }
  }
}`;

cmd('airing', 'anime', 'Currently airing anime (MyAnimeList)', guarded(async ctx => {
  const page = Math.max(1, parseInt(ctx.args[0], 10) || 1);
  const j = await getJSON(ctx, `https://api.jikan.moe/v4/seasons/now?limit=8&sfw=true&page=${page}`);
  const rows = j.data || [];
  if (!rows.length) return R('No airing anime found for that page.');
  return R(
    `📺 *Currently Airing Anime* (page ${page})\n\n` +
    rows.map(formatListRow).join('\n') +
    `\n\nLookup: .anime <title> · Where to watch: .wheretowatch <title>`,
    { buttons: [`.airing ${page + 1}`, '.schedule'] });
}), { usage: '.airing [page]', aliases: ['ongoing'] });

cmd('seasonal', 'anime', 'Seasonal anime lineup (MyAnimeList)', guarded(async ctx => {
  const yearArg = ctx.args[0];
  const seasonArg = (ctx.args[1] || '').toLowerCase();
  let url = 'https://api.jikan.moe/v4/seasons/now?limit=10&sfw=true';
  let label = 'This Season';
  if (yearArg && /^\d{4}$/.test(yearArg) && VALID_SEASONS.includes(seasonArg)) {
    url = `https://api.jikan.moe/v4/seasons/${yearArg}/${seasonArg}?limit=10&sfw=true`;
    label = `${seasonArg[0].toUpperCase()}${seasonArg.slice(1)} ${yearArg}`;
  } else if (yearArg) {
    return R(`Usage: .seasonal [year winter|spring|summer|fall]`);
  }
  const j = await getJSON(ctx, url);
  const rows = j.data || [];
  if (!rows.length) return R(`No anime found for ${label}.`);
  return R(
    `🌸 *Seasonal Anime — ${label}*\n\n` +
    rows.map(formatListRow).join('\n') +
    `\n\nDetails: .anime <title> · Next ep / streaming: .wheretowatch <title>`);
}), { usage: '.seasonal [year season]', aliases: ['animeseason', 'thisseason'] });

cmd('schedule', 'anime', 'Weekly anime airing schedule', guarded(async ctx => {
  const rawDay = (ctx.args[0] || '').toLowerCase();
  if (rawDay && !VALID_DAYS.includes(rawDay))
    return R(`Usage: .schedule [${VALID_DAYS.join('|')}]`);
  const day = rawDay || todayWeekday();
  const j = await getJSON(ctx, `https://api.jikan.moe/v4/schedules?filter=${day}&limit=10&sfw=true`);
  const rows = j.data || [];
  if (!rows.length) return R(`No scheduled anime found for ${day}.`);
  const title = day[0].toUpperCase() + day.slice(1);
  return R(
    `🗓️ *Anime Schedule — ${title}*\n\n` +
    rows.map(formatListRow).join('\n') +
    `\n\nOther day: .schedule <weekday> · Streaming: .wheretowatch <title>`);
}), { usage: '.schedule [day]', aliases: ['animesched', 'animeschedule'] });

cmd('topanime', 'anime', 'Top anime rankings (MyAnimeList)', guarded(async ctx => {
  const filter = (ctx.args[0] || '').toLowerCase();
  if (filter && !VALID_TOP_FILTERS.includes(filter))
    return R(`Usage: .topanime [${VALID_TOP_FILTERS.join('|')}]`);
  const qs = filter ? `&filter=${filter}` : '';
  const j = await getJSON(ctx, `https://api.jikan.moe/v4/top/anime?limit=10&sfw=true${qs}`);
  const rows = j.data || [];
  if (!rows.length) return R('No top anime results found.');
  const label = filter ? ` (${filter})` : '';
  return R(
    `🏆 *Top Anime${label}*\n\n` +
    rows.map(formatListRow).join('\n') +
    `\n\nFilters: ${VALID_TOP_FILTERS.join(', ')}`);
}), { usage: '.topanime [filter]', aliases: ['bestanime', 'maltop'] });

cmd('trailer', 'anime', 'Official anime trailer (via YouTube/yt-dlp)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .trailer <anime title>');
  const j = await getJSON(ctx, `https://api.jikan.moe/v4/anime?limit=1&sfw=true&q=${encodeURIComponent(ctx.arg)}`);
  const a = j.data?.[0];
  if (!a) return R('No anime found.');
  const url = trailerUrlOf(a);
  if (!url) return R(`🎬 No official trailer listed for *${a.title}*.${a.url ? `\n🔗 ${a.url}` : ''}`);
  try {
    const got = await ctx.peace.downloader(url, 'video');
    return media('video', got.url, `▶️ *${a.title} — Official Trailer*${got.duration ? ` · ${got.duration}` : ''}`);
  } catch {
    const caption = `▶️ *${a.title} — Official Trailer*\n${url}`;
    const img = a.images?.jpg?.image_url;
    return img ? media('image', img, caption) : R(caption);
  }
}), { usage: '.trailer <title>', aliases: ['animetrailer'] });

cmd('wheretowatch', 'anime', 'Official streaming links & next episode (AniList)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .wheretowatch <anime title>');
  const j = await getJSON(ctx, 'https://graphql.anilist.co', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ query: ANILIST_WATCH_QUERY, variables: { search: ctx.arg } }),
  });
  const m = j.data?.Media;
  if (!m) return R('No anime found on AniList.');
  const title = m.title?.english || m.title?.romaji || ctx.arg;
  const studios = (m.studios?.nodes || []).map(s => s?.name).filter(Boolean).slice(0, 2);
  const streaming = (m.externalLinks || [])
    .filter(l => l?.type === 'STREAMING' && l.url && /^https?:\/\//.test(l.url));
  const lines = [
    `🎌 *${title}*${m.seasonYear ? ` (${m.seasonYear})` : ''}`,
    `⭐ ${m.averageScore ? `${m.averageScore}%` : '-'} · ${m.episodes || '?'} eps · ${m.status || 'Unknown'}`,
  ];
  if (m.genres?.length) lines.push(`🏷️ ${m.genres.slice(0, 3).join(', ')}`);
  if (studios.length) lines.push(`🎬 ${studios.join(', ')}`);
  if (m.nextAiringEpisode) {
    lines.push(`⏭️ Episode ${m.nextAiringEpisode.episode} airs in ${formatCountdown(m.nextAiringEpisode.timeUntilAiring)}`);
  }
  lines.push('');
  if (streaming.length) {
    lines.push('*Official streaming:*');
    for (const s of streaming.slice(0, 6)) lines.push(`• ${s.site}: ${s.url}`);
  } else {
    lines.push('No official streaming links listed on AniList for this title.');
  }
  if (m.siteUrl && /^https?:\/\//.test(m.siteUrl)) lines.push(`\n🔗 ${m.siteUrl}`);
  const text = lines.join('\n');
  const img = m.coverImage?.large;
  return img ? media('image', img, text) : R(text);
}), { usage: '.wheretowatch <title>', aliases: ['watchon', 'legalwatch', 'anilist'] });

export const ANIME_COMMANDS = C;
