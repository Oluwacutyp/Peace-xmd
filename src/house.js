// peacethefirst house identity — one links registry, every surface.
// Telegram + WhatsApp channels real; env overrides for forks.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const HOUSE = {
  name: 'peacethefirst',
  signature: '✦ Think Creativity · Think Peace ✦',
  tagline: 'building while others flex',
  footer: 'Powered by peacethefirst',
  links: {
    telegram: process.env.PEACE_TELEGRAM_CHANNEL || 'https://t.me/mjhmtgrg',
    whatsapp: process.env.PEACE_WHATSAPP_CHANNEL || 'https://whatsapp.com/channel/0029Vb98gZO1noz9cuVDbo47',
    github: process.env.PEACE_GITHUB || 'https://github.com/Oluwacutyp/Peace-xmd',
    x: process.env.PEACE_X || 'https://x.com/Oluwacutyp',
    linkedin: process.env.PEACE_LINKEDIN || 'https://www.linkedin.com/in/pelumi-oluwadare',
  },
  products: [
    ['Devon', 'universal personal AI OS', 'https://github.com/Oluwacutyp/nomorals-2.0'],
    ['Devon Canary', 'personal agent · browser · proof', 'https://github.com/Oluwacutyp/devon-canary'],
    ['Peace-xmd', 'WhatsApp economy · games · Jianghu', 'https://github.com/Oluwacutyp/Peace-xmd'],
    ['GoldenSwing', 'XAUUSD engine · measured', 'https://github.com/Oluwacutyp/goldenswing'],
    ['Devon Arena', 'playable arena', 'https://github.com/Oluwacutyp/Devon_arena'],
    ['Jobilate', 'recruiter bot', 'https://github.com/Oluwacutyp/jobilate-recruiter-bot'],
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
  const bar = '═'.repeat(Math.max(10, title.length + 2));
  return [`╔${bar}╗`, `║ ◆ ${title} ◆`, `╚${bar}╝`, ...lines, '', HOUSE.signature, HOUSE.footer].join('\n');
}

export function linkLines() {
  const L = HOUSE.links;
  const out = [`◆ Telegram  ${L.telegram}`, `◆ GitHub    ${L.github}`, `◆ X         ${L.x}`, `◆ LinkedIn  ${L.linkedin}`];
  if (L.whatsapp) out.splice(1, 0, `◆ WhatsApp  ${L.whatsapp}`);
  return out;
}

export const houseMenu = () => frame('PEACE-XMD · peacethefirst', [
  '⛰ WhatsApp economy · games · Jianghu living world', '',
  '▶ .menu       all commands (category shops)',
  '▶ .jianghu    living world · realms · sects',
  '▶ .shop       category store · quantity · cap-fill',
  '▶ .profile    your card · gold identity',
  '▶ .channel    house links + channels',
  '▶ .house      every peacethefirst product', '',
  ...linkLines(),
]);

export const channelCard = () => frame('HOUSE CHANNELS', [
  'Announcements, drops, proof — one house, every surface.', '', ...linkLines(),
]);

export const houseProducts = () => frame('THE HOUSE', [
  ...HOUSE.products.map(([n, d, r]) => `◆ ${n} — ${d}\n  ${r}`), '', ...linkLines(),
]);

// Reply with image card when asset ships, honest text fallback otherwise.
export function houseReply(kind = 'menu') {
  const text = kind === 'channel' ? channelCard() : kind === 'house' ? houseProducts() : houseMenu();
  const rel = HOUSE.images[kind === 'channel' ? 'square' : kind === 'house' ? 'banner' : 'menu'];
  const abs = join(ROOT, rel);
  const buttons = ['.menu', '.channel', '.house'];
  if (existsSync(abs)) {
    return { text, buttons, media: { type: 'image', buffer: readFileSync(abs), caption: text, mimetype: 'image/png' } };
  }
  return { text, buttons };
}
