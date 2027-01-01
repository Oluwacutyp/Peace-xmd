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
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return MENU_ROTATION[((day % MENU_ROTATION.length) + MENU_ROTATION.length) % MENU_ROTATION.length];
}

const ICON = { economy: '💰', games: '🎮', fun: '😂', anime: '🎌', reactions: '💞',
  downloaders: '⬇️', makers: '🎨', search: '🔎', tools: '🧰', group: '👥', owner: '🥷',
  jianghu: '🌌', arcade: '🎰', ai: '🤖', coding: '💻', islamic: '🕌', yoruba: '🪘' };

export const fmtUptime = s => {
  s = Math.max(0, Math.floor(s || 0));
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
  return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`;
};

export function menuCaption({ prefix = '.', name = '', uptimeSec = 0, mode = 'public' } = {}) {
  // One category per line: the old two-column rows wrapped the second
  // column mid-word on phone-width cards (crammed/cropped), and the
  // WhatsApp channel URL wrapped inside its label line. Long URLs get
  // their own line; the signature lives in the button footer already.
  const cats = CATEGORIES.map(c =>
    `${ICON[c] || '•'} ${smallCaps(c === 'jianghu' ? 'galaxy' : c)} · ${monoNum(ALL_COMMANDS.filter(x => x.category === c).length)}`);
  return [
    `🥷 *${boldSans('PEACE-XMD')}* ✦ peacethefirst`,
    `👤 ${name || 'traveller'} · ⚡ ${monoNum(ALL_COMMANDS.length)} commands`,
    `⌨️ prefix ${prefix} · ⏱️ up ${fmtUptime(uptimeSec)} · ${mode}`,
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
export function menuReply({ category = '', prefix = '.', name = '', uptimeSec = 0,
  mode = 'public', now = new Date() } = {}) {
  const cat = String(category).trim().toLowerCase();
  if (cat === 'all' || cat.startsWith('all ')) return registryMenu(cat, prefix);
  if (cat && (CATEGORIES.includes(cat.split(/\s+/)[0]) || cat.split(/\s+/)[0] === 'galaxy')) return registryMenu(cat, prefix);
  const note = cat ? `⚠️ No category “${cat.split(/\s+/)[0]}” — pick one below:\n\n` : '';
  const text = note + menuCaption({ prefix, name, uptimeSec, mode });
  const buttons = menuDoors(prefix);
  const choices = menuChoices(prefix); // reaction fallback doors
  if (process.env.PEACE_MENU_IMAGE === 'off') return { text, buttons, choices };
  if (process.env.PEACE_MENU_VIDEO === 'on') {
    const buf = asset(VIDEO);
    if (buf) return { text, buttons, choices, media: { type: 'video', buffer: buf, caption: text,
      mimetype: 'video/mp4', gifPlayback: true } };
  }
  const variant = variantForDay(now);
  const buf = asset(ART[variant]);
  if (!buf) return { text, buttons, choices }; // art missing: honest text menu
  return { text, buttons, choices, variant,
    media: { type: 'image', buffer: buf, caption: text, mimetype: 'image/jpeg' } };
}

// Adapter payload for a media reply — one place so gifPlayback, contextInfo
// (other cards) and the caption footer can never drift apart.
export function mediaPayload(reply, footer = '') {
  const m = reply.media;
  if (!m) return null;
  // Streamed-to-file media (mediaguard): Baileys reads the file
  // stream — no whole-file buffer on the 256MB host (.play OOM).
  const body = m.buffer || (m.filePath
    ? { stream: createReadStream(m.filePath) } : { url: m.url });
  if (m.type === 'audio') return { audio: body,
    mimetype: m.mimetype || 'audio/mpeg', ptt: !!m.ptt,
    ...(m.contextInfo ? { contextInfo: m.contextInfo } : {}) };
  return { [m.type]: body,
    caption: (m.caption || '') + footer,
    mentions: reply.mentions || [],
    ...(m.gifPlayback ? { gifPlayback: true } : {}),
    ...(m.contextInfo ? { contextInfo: m.contextInfo } : {}),
    ...(m.type === 'document' ? { mimetype: m.mimetype || 'application/octet-stream',
      fileName: m.fileName || 'file' } : {}) };
}
