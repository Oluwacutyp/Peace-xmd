// peacethefirst house identity — one links registry, every surface.
// Telegram + WhatsApp channels real; env overrides for forks.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { boldSans, smallCaps } from './unicode.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Env link override: trimmed; whitespace/control-bearing values rejected to
// the default (no frame injection); empty hides a hideable link (WhatsApp).
const envLink = (name, def, hideable = false) => {
  const v = process.env[name];
  if (v === undefined) return def;
  const t = v.trim();
  if (!t) return hideable ? '' : def;
  return /\s/.test(t) ? def : t;
};

export const HOUSE = {
  name: 'peacethefirst',
  signature: '✦ Think Creativity · Think Peace ✦',
  tagline: 'building while others flex',
  footer: 'Powered by peacethefirst',
  links: {
    telegram: envLink('PEACE_TELEGRAM_CHANNEL', 'https://t.me/mjhmtgrg'),
    whatsapp: envLink('PEACE_WHATSAPP_CHANNEL', 'https://whatsapp.com/channel/0029Vb98gZO1noz9cuVDbo47', true),
    github: envLink('PEACE_GITHUB', 'https://github.com/Oluwacutyp/Peace-xmd'),
    x: envLink('PEACE_X', 'https://x.com/Oluwacutyp'),
    linkedin: envLink('PEACE_LINKEDIN', 'https://www.linkedin.com/in/pelumi-oluwadare'),
  },
  products: [
    ['Devon', 'universal personal AI OS', 'https://github.com/Oluwacutyp/nomorals-2.0'],
    ['Devon Canary', 'personal agent · browser · proof', 'https://github.com/Oluwacutyp/devon-canary'],
    ['Peace-xmd', 'WhatsApp economy · games · Galaxy', 'https://github.com/Oluwacutyp/Peace-xmd'],
    ['GoldenSwing', 'XAUUSD engine · measured', 'https://github.com/Oluwacutyp/goldenswing'],
    ['Devon Arena', 'playable arena', 'https://github.com/Oluwacutyp/Devon_arena'],
    ['JobForge', 'recruiter bot', 'https://github.com/Oluwacutyp/jobforge'],
  ],
  images: {
    menu: 'assets/house/peace-xmd-menu-1080x1350.png',
    banner: 'assets/house/peace-xmd-banner-1500x500.png',
    architecture: 'assets/house/peace-xmd-architecture-1600x1000.png',
    square: 'assets/house/peace-xmd-square-1080.png',
    avatar: 'assets/house/peacethefirst-avatar-1024.png',
  },
};

export function frame(title, lines) {
  const styled = boldSans(title);
  const bar = '═'.repeat(Math.max(10, [...styled].length + 6));
  return [`╔${bar}╗`, `║ ◆ ${styled} ◆`, `╚${bar}╝`, ...lines, '', HOUSE.signature, HOUSE.footer].join('\n');
}

export function linkLines() {
  const L = HOUSE.links;
  const out = [`◆ ${smallCaps('Telegram')}  ${L.telegram}`, `◆ ${smallCaps('GitHub')}    ${L.github}`, `◆ ${smallCaps('X')}         ${L.x}`, `◆ ${smallCaps('LinkedIn')}  ${L.linkedin}`];
  if (L.whatsapp) out.splice(1, 0, `◆ ${smallCaps('WhatsApp')}  ${L.whatsapp}`);
  return out;
}

export const houseMenu = () => frame('PEACE-XMD · peacethefirst', [
  '⛰ WhatsApp economy · games · Galaxy living world', '',
  '▶ .menu       all commands (category shops)',
  '▶ .galaxy    living world · realms · sects',
  '▶ .shop       category store · quantity · cap-fill',
  '▶ .profile    your card · gold identity',
  '▶ .channel    house links + channels',
  '▶ .house      every peacethefirst product', '',
  ...linkLines(),
]);

export const channelCard = () => frame('HOUSE CHANNELS', [
  'Announcements, drops, proof — one house, every surface.', '', ...linkLines(),
]);

// Compact + paginated (owner live: full card collapsed behind Read more).
// Page 1 products one-line each, page 2 every link.
export const houseProducts = (page = 1) => page === 2
  ? frame('THE HOUSE · LINKS', [
      ...HOUSE.products.map(([n, , r]) => `◆ ${boldSans(n)}  ${r.replace('https://','')}`), '', ...linkLines(),
      '', '▶ .house 1  products · .channel  channels'])
  : frame('THE HOUSE', [
      ...HOUSE.products.map(([n, d]) => `◆ ${boldSans(n)} — ${d}`), '',
      `◆ ${smallCaps('Telegram')}  ${HOUSE.links.telegram}`,
      ...(HOUSE.links.whatsapp ? [`◆ ${smallCaps('WhatsApp')}  ${HOUSE.links.whatsapp}`] : []),
      '', productDoorLine(),
      '▶ .house 2  all links · .menu  commands · .channel  channels']);

// Bounded LRU: house/product cards are ~0.4-0.6MB each; the 256MB host
// never retains the whole shelf. Oldest card evicts past the cap.
const imageCache = new Map();
const IMAGE_CACHE_CAP = 4;
const loadImage = rel => {
  const abs = join(ROOT, rel);
  if (imageCache.has(abs)) {
    const buf = imageCache.get(abs);
    imageCache.delete(abs); imageCache.set(abs, buf);
    return buf;
  }
  if (!existsSync(abs)) return null;
  const buf = readFileSync(abs);
  imageCache.set(abs, buf);
  while (imageCache.size > IMAGE_CACHE_CAP) imageCache.delete(imageCache.keys().next().value);
  return buf;
};
export const houseImageCacheSize = () => imageCache.size;

// Reply with image card when asset ships, honest text fallback otherwise.
export function houseReply(kind = 'menu', page = 1) {
  const pg = page === 2 ? 2 : 1;
  const text = kind === 'channel' ? channelCard() : kind === 'house' ? houseProducts(pg) : houseMenu();
  const rel = HOUSE.images[kind === 'channel' ? 'square' : kind === 'house' ? 'banner' : 'menu'];
  const buttons = kind === 'house'
    ? [{ label: pg === 1 ? '🔗 All links' : '🏠 Products', id: `.house ${pg === 1 ? 2 : 1}` },
       { label: '📡 Channel', id: '.channel' }, { label: '🥷 Menu', id: '.menu' }]
    : ['.menu', '.channel', '.house'];
  // WhatsApp caption cap is 1024 (adapter appends the buttons footer):
  // overlong card text ships as full text, never a truncated caption.
  if (text.length > 1024 - 32) return { text, buttons, exactButtons: kind === 'house' };
  try {
    const buf = loadImage(rel);
    if (!buf) return { text, buttons, exactButtons: kind === 'house' };
    return { text, buttons, exactButtons: kind === 'house', media: { type: 'image', buffer: buf, caption: text, mimetype: 'image/png' } };
  } catch { return { text, buttons, exactButtons: kind === 'house' }; } // unreadable asset: honest text fallback
}

// Product doors: the shipped portrait card for each house product
// (assets/house/products/*-menu-1080x1350.png) was bundled but never
// served — .house listed products as text and .house <product> was an
// unknown page. One door per product, existing owner art only.
export const PRODUCT_DOORS = [
  { slug: 'devon', aliases: ['nomorals'], name: 'Devon',
    desc: 'universal personal AI OS', repo: 'https://github.com/Oluwacutyp/nomorals-2.0',
    art: 'assets/house/products/devon-menu-1080x1350.png', file: 'devon' },
  { slug: 'peace', aliases: ['peacexmd', 'galaxy'], name: 'Peace-xmd',
    desc: 'WhatsApp economy · games · Galaxy', repo: 'https://github.com/Oluwacutyp/Peace-xmd',
    art: 'assets/house/products/peace-xmd-menu-1080x1350.png', file: 'peace-xmd' },
  { slug: 'goldenswing', aliases: ['golden'], name: 'GoldenSwing',
    desc: 'XAUUSD engine · measured', repo: 'https://github.com/Oluwacutyp/goldenswing',
    art: 'assets/house/products/goldenswing-menu-1080x1350.png', file: 'goldenswing' },
  { slug: 'arena', aliases: ['devonarena'], name: 'Devon Arena',
    desc: 'playable arena', repo: 'https://github.com/Oluwacutyp/Devon_arena',
    art: 'assets/house/products/devon-arena-menu-1080x1350.png', file: 'devon-arena' },
  { slug: 'jobforge', aliases: ['jobs'], name: 'JobForge',
    desc: 'recruiter bot', repo: 'https://github.com/Oluwacutyp/jobforge',
    art: 'assets/house/products/jobforge-menu-1080x1350.png', file: 'jobforge' },
];
const normDoor = v => String(v ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
export const productDoor = v => {
  const n = normDoor(v);
  return PRODUCT_DOORS.find(d => d.slug === n || d.aliases.includes(n)) || null;
};
export function productDoorLine() {
  return '▶ ' + PRODUCT_DOORS.map(d => `.house ${d.slug}`).join(' · ') + ' — each product card';
}

// Variant doors: each product also ships banner (1500x500), square
// (1080) and architecture (1600x1000) cards that were bundled but
// unserved — .house <product> banner|square|architecture serves them.
// No canary door: Devon Canary stays out while its hold stands.
export const PRODUCT_VARIANTS = [
  { slug: 'menu', aliases: ['portrait', 'card'], label: 'portrait card', suffix: 'menu-1080x1350' },
  { slug: 'banner', aliases: ['wide'], label: 'banner', suffix: 'banner-1500x500' },
  { slug: 'square', aliases: [], label: 'square', suffix: 'square-1080' },
  { slug: 'architecture', aliases: ['arch'], label: 'architecture', suffix: 'architecture-1600x1000' },
];
export const productVariant = v => {
  const n = normDoor(v);
  return PRODUCT_VARIANTS.find(x => x.slug === n || x.aliases.includes(n)) || null;
};
export const variantArt = (door, variant) =>
  `assets/house/products/${door.file}-${variant.suffix}.png`;
export function productVariantLine(door) {
  return '▶ ' + PRODUCT_VARIANTS.filter(v => v.slug !== 'menu')
    .map(v => `.house ${door.slug} ${v.slug}`).join(' · ') + ' — banner · square · architecture';
}
// Parse .house args: product alone, product + variant (either order,
// hyphenated, two-word products like "devon arena banner"). Junk,
// canary and extra words parse to null and stay refused by the caller.
export function parseProductArgs(args) {
  const words = (Array.isArray(args) ? args : []).map(normDoor).filter(Boolean);
  if (!words.length || words.length > 3) return null;
  const joined = words.join('');
  const plain = productDoor(joined);
  if (plain) return { door: plain, variant: PRODUCT_VARIANTS[0] };
  for (const v of PRODUCT_VARIANTS.slice(1)) {
    for (const name of [v.slug, ...v.aliases]) {
      if (joined.endsWith(name)) {
        const door = productDoor(joined.slice(0, -name.length));
        if (door) return { door, variant: v };
      }
      if (joined.startsWith(name)) {
        const door = productDoor(joined.slice(name.length));
        if (door) return { door, variant: v };
      }
    }
  }
  return null;
}

export function productReply(door, variant = PRODUCT_VARIANTS[0]) {
  const d = typeof door === 'string' ? productDoor(door) : door;
  const v = typeof variant === 'string' ? productVariant(variant) : variant;
  if (!d || !v) return null;
  const others = PRODUCT_DOORS.filter(x => x.slug !== d.slug).map(x => `.house ${x.slug}`).join(' · ');
  const text = frame(v.slug === 'menu' ? d.name.toUpperCase() : `${d.name.toUpperCase()} · ${v.slug.toUpperCase()}`, [
    `◆ ${boldSans(d.name)} — ${d.desc}`, '',
    `◆ ${smallCaps('GitHub')}  ${d.repo}`,
    `◆ ${smallCaps('Telegram')}  ${HOUSE.links.telegram}`,
    ...(HOUSE.links.whatsapp ? [`◆ ${smallCaps('WhatsApp')}  ${HOUSE.links.whatsapp}`] : []),
    '', productVariantLine(d),
    `▶ ${others}`, '▶ .house 1  all products · .channel  channels · .menu  commands',
  ]);
  const buttons = [
    { label: '🏠 All products', id: '.house 1' },
    { label: '📡 Channel', id: '.channel' },
    { label: '🥷 Menu', id: '.menu' },
  ];
  if (text.length > 1024 - 32) return { text, buttons, exactButtons: true };
  try {
    const buf = loadImage(v.slug === 'menu' ? d.art : variantArt(d, v));
    if (!buf) return { text, buttons, exactButtons: true };
    return { text, buttons, exactButtons: true,
      media: { type: 'image', buffer: buf, caption: text, mimetype: 'image/png' } };
  } catch { return { text, buttons, exactButtons: true }; }
}
