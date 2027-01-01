// .menu the XMD way, beaten: clean full-bleed galaxy art (no text baked
// into the image — info lives in the caption), rotating variant per day so
// the menu never goes stale, live fields in the caption (user, real registry
// count, prefix, uptime, mode). Static art ships in assets/menu/;
// PEACE_MENU_IMAGE=off forces text, PEACE_MENU_VIDEO=on swaps in the
// looping zoom video, PEACE_MENU_VARIANT=portrait|ridge|planet pins the art.
import { existsSync, readFileSync, createReadStream } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_COMMANDS, CATEGORIES, menu as registryMenu } from './registry.js';
import { HOUSE } from './house.js';
import { boldSans, smallCaps, monoNum } from './unicode.js';
import { menuDoors, menuChoices } from './buttons.js';
import { orderCats, PROFILES } from './groupfocus.js';
import { honestCensus } from './discovery.js';
let _census = null;
const censusLine = () => {
  _census ??= honestCensus(ALL_COMMANDS);
  return `${monoNum(_census.primaries)} primaries · ` +
    `${monoNum(_census.aliases)} aliases · ${monoNum(_census.modes)} modes`;
};

const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => [...String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim()].slice(0, cap).join('');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const MENU_VARIANTS = ['portrait', 'ridge', 'planet'];
// Owner pick 2026-12-30: B ridge + C planet rotate by default; portrait
// stays pin-only via PEACE_MENU_VARIANT=portrait.
export const MENU_ROTATION = ['ridge', 'planet'];
const ART = Object.fromEntries(MENU_VARIANTS.map(v => [v, `assets/menu/galaxy-${v}.jpg`]));
const VIDEO = 'assets/menu/menu-loop.mp4';

export function variantForDay(now = new Date()) {
  const pinned = process.env.PEACE_MENU_VARIANT;
  if (MENU_VARIANTS.includes(pinned)) return pinned;
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return MENU_ROTATION[((day % MENU_ROTATION.length) + MENU_ROTATION.length) % MENU_ROTATION.length];
}

const ICON = { economy: '💰', games: '🎮', fun: '😂', anime: '🎌', reactions: '💞',
  downloaders: '⬇️', makers: '🎨', search: '🔎', tools: '🧰', group: '👥', owner: '🥷',
  jianghu: '🌌', arcade: '🎰', ai: '🤖', coding: '💻', islamic: '🕌', yoruba: '🪘' };

export const fmtUptime = s => {
  s = Number.isFinite(Number(s)) ? Math.max(0, Math.min(315576000, Math.floor(Number(s)))) : 0;
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
  return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`;
};

export function menuCaption(opts = {}) {
  let { prefix = '.', name = '', uptimeSec = 0, mode = 'public', emphasis = 'galaxy', personal = null } = opts ?? {};
  prefix = /^[^\w\s]{1,2}$/.test(clean(prefix, 4)) ? clean(prefix, 4) : '.'; name = clean(name, 40); mode = clean(mode, 20) || 'public';
  // One category per line: the old two-column rows wrapped the second
  // column mid-word on phone-width cards (crammed/cropped), and the
  // WhatsApp channel URL wrapped inside its label line. Long URLs get
  // their own line; the signature lives in the button footer already.
  const prof = PROFILES[emphasis] || PROFILES.galaxy;
  const cats = orderCats(CATEGORIES, emphasis).map(c =>
    `${ICON[c] || '•'} ${smallCaps(c === 'jianghu' ? 'galaxy' : c)} · ${monoNum(ALL_COMMANDS.filter(x => x.category === c).length)}`);
  return [
    `🥷 *${boldSans('PEACE-XMD')}* ✦ peacethefirst`,
    `👤 ${name || 'traveller'} · ⚡ ${monoNum(ALL_COMMANDS.length)} commands`,
    `📊 ${censusLine()} — aliases/modes never sold as commands`,
    `⌨️ prefix ${prefix} · ⏱️ up ${fmtUptime(uptimeSec)} · ${mode}`,
    `${prof.icon} focus ${prof.label} — ${prof.home}`,
    ...(personal ? [`🧭 Next: ${personal.next.label} · ` +
      `⭐ ${personal.favs.length ? personal.favs.map(n => '.' + n).join(' ') : 'no favourites yet'} · ` +
      `🕘 ${personal.recent.length ? personal.recent.map(n => '.' + n).join(' ') : 'fresh start'} — .menu me`] : []),
    '',
    ...cats,
    '',
    `▶ ${prefix}menu <category> · ${prefix}menu all`,
    `◆ ${smallCaps('Telegram')} ${HOUSE.links.telegram}`,
    ...(HOUSE.links.whatsapp
      ? [`◆ ${smallCaps('WhatsApp channel')}`, HOUSE.links.whatsapp] : []),
  ].join('\n');
}

const cache = new Map();
const asset = rel => {
  const abs = join(ROOT, rel);
  if (!cache.has(abs)) cache.set(abs, existsSync(abs) ? readFileSync(abs) : null);
  return cache.get(abs);
};

// Main menu: art + caption. Category / "all": full registry text (the
// caption cap can't carry 1,800 names; categories are the shop doors).
export function menuReply(opts = {}) {
  let { category = '', prefix = '.', name = '', uptimeSec = 0,
    mode = 'public', now = new Date(), emphasis = 'galaxy',
    personal = null } = opts ?? {};
  prefix = /^[^\w\s]{1,2}$/.test(clean(prefix, 4)) ? clean(prefix, 4) : '.';
  const cat = clean(category, 60).toLowerCase();
  if (cat === 'all' || cat.startsWith('all ')) return registryMenu(cat, prefix, name, emphasis);
  if (cat && (CATEGORIES.includes(cat.split(/\s+/)[0]) || cat.split(/\s+/)[0] === 'galaxy')) return registryMenu(cat, prefix, name, emphasis);
  const note = cat ? `⚠️ No category “${clean(cat.split(/\s+/)[0], 30)}” — pick one below:\n\n` : '';
  const text = note + menuCaption({ prefix, name, uptimeSec, mode, emphasis, personal });
  const buttons = menuDoors(prefix);
  const list = { title: '📋 Categories', sections: [{ title: 'Pick a door', rows:
    orderCats(CATEGORIES, emphasis).slice(0, 10).map(c => ({ id: `${prefix}menu ${c === 'jianghu' ? 'galaxy' : c}`,
      title: `${ICON[c] || '•'} ${c === 'jianghu' ? 'galaxy' : c}`,
      description: `${ALL_COMMANDS.filter(x => x.category === c).length} commands` })) }] };
  const choices = menuChoices(prefix); // reaction fallback doors
  if (process.env.PEACE_MENU_IMAGE === 'off') return { text, buttons, choices, list };
  if (process.env.PEACE_MENU_VIDEO === 'on') {
    const buf = asset(VIDEO);
    if (buf) return { text, buttons, choices, list, media: { type: 'video', buffer: buf, caption: text,
      mimetype: 'video/mp4', gifPlayback: true } };
  }
  const variant = variantForDay(now);
  const buf = asset(ART[variant]);
  if (!buf) return { text, buttons, choices, list }; // art missing: honest text menu
  return { text, buttons, choices, list, variant,
    media: { type: 'image', buffer: buf, caption: text, mimetype: 'image/jpeg' } };
}

// Adapter payload for a media reply — one place so gifPlayback, contextInfo
// (other cards) and the caption footer can never drift apart.
const MEDIA_TYPES = ['image', 'video', 'audio', 'document', 'sticker'];
export function mediaPayload(reply, footer = '') {
  const m = reply?.media;
  if (!m || typeof m !== 'object' || !MEDIA_TYPES.includes(m.type)) return null;
  const caption = [...String(m.caption || '')].slice(0, 1024).join('') +
    [...String(footer || '')].slice(0, 200).join('');
  const mentions = [...new Set((Array.isArray(reply.mentions) ? reply.mentions : [])
    .filter(j => typeof j === 'string' && /^\d{5,20}@s\.whatsapp\.net$/.test(j)))].slice(0, 50);
  // Streamed-to-file media (mediaguard): Baileys reads the file
  // stream — no whole-file buffer on the 256MB host (.play OOM).
  const body = m.buffer || (m.filePath
    ? { stream: createReadStream(m.filePath) } : { url: /^https:\/\//.test(m.url || '') ? m.url : '' });
  if (m.type === 'audio') return { audio: body,
    mimetype: m.mimetype || 'audio/mpeg', ptt: !!m.ptt,
    ...(m.contextInfo ? { contextInfo: m.contextInfo } : {}) };
  return { [m.type]: body,
    caption,
    mentions,
    ...(m.gifPlayback ? { gifPlayback: true } : {}),
    ...(m.contextInfo ? { contextInfo: m.contextInfo } : {}),
    ...(m.type === 'document' ? { mimetype: /^[\w.+-]+\/[\w.+-]+$/.test(m.mimetype || '') && m.mimetype !== 'image/svg+xml'
        ? m.mimetype : 'application/octet-stream',
      fileName: clean(m.fileName, 100) || 'file' } : {}) };
}
