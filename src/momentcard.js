// Card moments — code-rendered SVG cards for the moments that earn one
// (owner 2026-12-31): breakthroughs, leaderboard/Forbes, boss kills,
// sect joins, clash victories. Limited resources, so cards are spent on
// milestones and standings, not every reply. Same pipeline as slot/scene
// cards: SVG -> PNG by the adapter via ffmpeg, caption is always the
// rich-text fallback, drawn shapes only (librsvg mangles colour emoji).
import { cardArt } from './cardart.js';
// Real base art (owner verdict 2026-12-31: drawn SVG figure was a black
// blob, not lotus, no yin-yang). Generated painting: hooded purple robe,
// lotus position on glowing green lotus, yin-yang energy ring, galaxy,
// prayer beads, mudra hands. Embedded base64 in the SVG so the existing
// ffmpeg SVG->PNG pipeline composites art + dynamic bands in one pass.
// Via cardArt so the manifest-gated photoreal override serves
// the moment cards too; procedural painting stays the fallback.
let _art = null;
export function breakthroughArt() {
  if (_art === null) _art = cardArt('breakthrough-lotus.jpg').toString('base64');
  return _art;
}
// Sect tint: hue-rotate the purple robe toward sect colour (SVG filter,
// librsvg-supported); wanderer/none keep the original galaxy purple-green.
export const SECT_HUE = { wanderer: 0, none: 0, azure: -55, lotus: 55,
  iron: 130, shadow: 25, thunder: 150, flying: -80, blood: 95 };
const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => [...String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim()].slice(0, cap).join('');
const fin = (v, dflt = 0, max = 1e15) => Number.isFinite(Number(v)) && typeof v !== 'boolean'
  ? Math.max(-max, Math.min(max, Number(v))) : dflt;
const esc = s => String(s ?? '').replace(/[<>&"]/g,
  c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const fmt = n => Number.isFinite(Number(n)) && typeof n !== 'boolean' && n !== null && n !== ''
  ? '₦' + Math.round(fin(n)).toLocaleString('en-NG') : '₦—';

// Robe colour by sect/path — hooded figure, not necessarily black.
export const SECT_ROBES = {
  wanderer: { robe: '#3B2A6B', trim: '#37E08B', label: 'Free Wanderer' },
  azure:    { robe: '#1D3A6B', trim: '#4DE3FF', label: 'Azure Sword Sect' },
  lotus:    { robe: '#5B2A4A', trim: '#FFB7D5', label: 'White Lotus Pavilion' },
  iron:     { robe: '#4A3A28', trim: '#FFB703', label: 'Iron Body Hall' },
  shadow:   { robe: '#1E1B2E', trim: '#9D7BFF', label: 'Shadow Veil Court' },
  thunder:  { robe: '#3A2A10', trim: '#FFD60A', label: 'Thunder Forge Clan' },
  flying:   { robe: '#173A4A', trim: '#7BF1FF', label: 'Flying Sword Sect' },
  blood:    { robe: '#4A1020', trim: '#FF4D6D', label: 'Blood Sect' },
  none:     { robe: '#2A1B4A', trim: '#B388FF', label: 'Galaxy' },
};
const robeOf = sect => Object.hasOwn(SECT_ROBES, sect) ? SECT_ROBES[sect] : SECT_ROBES.none;
const hueOf = sect => Object.hasOwn(SECT_HUE, sect) ? SECT_HUE[sect] : 0;

// Deterministic starfield (seeded, no Math.random: same card every render).
function stars(seed, w, h, n = 90) {
  let s = seed >>> 0 || 1;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const cols = ['#FFFFFF', '#B388FF', '#37E08B', '#4DE3FF', '#FFD700'];
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = Math.round(rnd() * w), y = Math.round(rnd() * h),
      r = (rnd() * 1.8 + 0.6).toFixed(1), c = cols[Math.floor(rnd() * cols.length)];
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${(0.35 + rnd() * 0.65).toFixed(2)}"/>`;
  }
  return out;
}
const seedOf = str => [...String(str)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

function galaxyBg(w, h, seedStr, accent) {
  return `<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#0B0620"/><stop offset=".55" stop-color="#1B0F3A"/>
    <stop offset="1" stop-color="#06281E"/></linearGradient>
  <radialGradient id="core" cx=".72" cy=".3" r=".6">
    <stop offset="0" stop-color="#FFF3C4" stop-opacity=".85"/>
    <stop offset=".35" stop-color="${accent}" stop-opacity=".35"/>
    <stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  <linearGradient id="trim" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#37E08B"/><stop offset=".5" stop-color="#B388FF"/>
    <stop offset="1" stop-color="#FFD700"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <ellipse cx="${w * 0.72}" cy="${h * 0.3}" rx="${w * 0.55}" ry="${h * 0.22}"
    fill="url(#core)" transform="rotate(-24 ${w * 0.72} ${h * 0.3})"/>
  ${stars(seedOf(seedStr), w, h)}
  <rect x="14" y="14" width="${w - 28}" height="${h - 28}" rx="28" fill="none"
    stroke="url(#trim)" stroke-width="4"/>`;
}

// Hooded figure in lotus position, drawn silhouette: hood + shadowed face,
// robe body, crossed legs on lotus petals, hands in mudra, prayer beads,
// aura rings. cx/cy = centre, s = scale, robe/trim colours.
export function hoodedFigure(cx, cy, s, { robe, trim } = {}) {
  cx = fin(cx, 360, 10000); cy = fin(cy, 360, 10000); s = Math.max(0.01, Math.min(10, fin(s, 1, 10) || 1));
  const hex = c => /^#[0-9a-fA-F]{6}$/.test(c || '') ? c : '#3B2A6B';
  robe = hex(robe); trim = hex(trim);
  const P = (x, y) => `${(cx + x * s).toFixed(1)},${(cy + y * s).toFixed(1)}`;
  return `<g>
  <circle cx="${cx}" cy="${cy - 30 * s}" r="${150 * s}" fill="none" stroke="${trim}" stroke-width="${3 * s}" opacity=".5"/>
  <circle cx="${cx}" cy="${cy - 30 * s}" r="${128 * s}" fill="none" stroke="${trim}" stroke-width="${2 * s}" stroke-dasharray="${8 * s} ${7 * s}" opacity=".7"/>
  <path d="M ${P(-118, 118)} Q ${P(0, 62)} ${P(118, 118)} Q ${P(60, 148)} ${P(0, 140)} Q ${P(-60, 148)} ${P(-118, 118)} Z" fill="${trim}" opacity=".28"/>
  ${[-84, -42, 0, 42, 84].map(dx =>
    `<ellipse cx="${cx + dx * s}" cy="${cy + 126 * s}" rx="${30 * s}" ry="${13 * s}" fill="${trim}" opacity=".45"/>`).join('')}
  <path d="M ${P(-96, 116)} Q ${P(-88, 30)} ${P(-52, -6)} Q ${P(-58, -86)} ${P(0, -118)}
           Q ${P(58, -86)} ${P(52, -6)} Q ${P(88, 30)} ${P(96, 116)}
           Q ${P(40, 132)} ${P(0, 126)} Q ${P(-40, 132)} ${P(-96, 116)} Z" fill="${robe}"/>
  <path d="M ${P(-52, -6)} Q ${P(-58, -86)} ${P(0, -118)} Q ${P(58, -86)} ${P(52, -6)}
           Q ${P(26, 14)} ${P(0, 14)} Q ${P(-26, 14)} ${P(-52, -6)} Z" fill="${robe}" stroke="${trim}" stroke-width="${3 * s}"/>
  <ellipse cx="${cx}" cy="${cy - 52 * s}" rx="${30 * s}" ry="${38 * s}" fill="#0B0620"/>
  <circle cx="${cx - 11 * s}" cy="${cy - 58 * s}" r="${3.4 * s}" fill="${trim}"/>
  <circle cx="${cx + 11 * s}" cy="${cy - 58 * s}" r="${3.4 * s}" fill="${trim}"/>
  <path d="M ${P(-64, 44)} Q ${P(0, 86)} ${P(64, 44)}" fill="none" stroke="${trim}" stroke-width="${5 * s}" stroke-linecap="round"/>
  <circle cx="${cx}" cy="${cy + 72 * s}" r="${17 * s}" fill="none" stroke="${trim}" stroke-width="${4 * s}"/>
  <circle cx="${cx}" cy="${cy + 72 * s}" r="${6 * s}" fill="${trim}"/>
  ${[-36, -24, -12, 0, 12, 24, 36].map((dx, i) =>
    `<circle cx="${cx + dx * s}" cy="${cy + (26 + Math.abs(dx) * -0.28 + 14) * s}" r="${4.6 * s}" fill="#8A5A2B"/>`).join('')}
  <path d="M ${P(-96, 116)} Q ${P(-40, 96)} ${P(0, 112)} Q ${P(40, 96)} ${P(96, 116)}" fill="none" stroke="${trim}" stroke-width="${4 * s}" opacity=".8"/>
</g>`;
}

const cardReply = (svg, caption, buttons) => ({ text: caption,
  media: { type: 'image', buffer: Buffer.from(svg), mimetype: 'image/svg+xml', caption },
  buttons });

export function breakthroughCardSvg(card = {}) {
  let { name, sect, from, to, qi, stones, level, major } = card ?? {};
  name = clean(name, 40) || 'Traveller'; from = clean(from, 60); to = clean(to, 60);
  qi = Math.floor(fin(qi)); stones = Math.floor(fin(stones)); level = Math.max(1, Math.floor(fin(level, 1, 1e6)) || 1);
  const r = robeOf(sect), hue = hueOf(sect), art = breakthroughArt();
  const img = art
    ? `<defs><filter id="robe"><feColorMatrix type="hueRotate" values="${hue}"/></filter>
       <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#0B0620" stop-opacity=".88"/>
       <stop offset=".22" stop-color="#0B0620" stop-opacity="0"/>
       <stop offset=".72" stop-color="#0B0620" stop-opacity="0"/>
       <stop offset="1" stop-color="#0B0620" stop-opacity=".92"/></linearGradient>
       <linearGradient id="trim" x1="0" y1="0" x2="1" y2="0">
       <stop offset="0" stop-color="#37E08B"/><stop offset=".5" stop-color="#B388FF"/>
       <stop offset="1" stop-color="#FFD700"/></linearGradient></defs>
       <rect width="720" height="980" fill="#0B0620"/>
       <image href="data:image/jpeg;base64,${art}" x="0" y="0" width="720" height="720" filter="url(#robe)"/>
       <rect width="720" height="980" fill="url(#shade)"/>`
    : galaxyBg(720, 980, name + to, r.trim);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="980" viewBox="0 0 720 980">
  ${img}
  <rect x="14" y="14" width="692" height="952" rx="28" fill="none" stroke="url(#trim)" stroke-width="4"/>
  <text x="360" y="84" font-family="serif" font-size="54" font-weight="bold" fill="url(#trim)" text-anchor="middle">✦ BREAKTHROUGH ✦</text>
  <text x="360" y="126" font-family="sans-serif" font-size="27" fill="#EDE6FF" text-anchor="middle">${esc(name)} · ${esc(r.label)} · Lv ${level}</text>
  <rect x="60" y="742" width="600" height="196" rx="24" fill="#0B0620" opacity=".72" stroke="${r.trim}" stroke-width="2"/>
  <text x="360" y="792" font-family="sans-serif" font-size="27" fill="#CFC4E8" text-anchor="middle">${esc(from)}</text>
  <text x="360" y="830" font-family="sans-serif" font-size="30" fill="${r.trim}" text-anchor="middle">▼</text>
  <text x="360" y="878" font-family="serif" font-size="40" font-weight="bold" fill="#FFF3C4" text-anchor="middle">${esc(to)}</text>
  <text x="360" y="918" font-family="sans-serif" font-size="25" fill="#EDE6FF" text-anchor="middle">${major ? 'Tribulation crossed · ' : ''}Qi ${qi} · +${stones} spirit stones</text>
</svg>`;
}
export function breakthroughReply(reply = {}) {
  const { caption, buttons, ...card } = reply ?? {};
  return cardReply(breakthroughCardSvg(card), caption, buttons);
}

// Lagos Life City Ladder mined (owner: Septorch mined Lagos Life Forbes):
// named wealth tiers, Forbes cutoff chase, net worth = cash+bank+property.
export const WEALTH_TIERS = [
  [10e9, 'Forbes Galaxy Top'], [1e9, 'Forbes Galaxy'], [500e6, 'Ikoyi'],
  [100e6, 'Lekki Big Shot'], [25e6, 'Ikeja'], [5e6, 'Surulere'],
  [1e6, 'Yaba Rising'], [0, 'Street Hustler']];
// Forbes gate (owner 2026-12-31): normal leaderboard has NO threshold
// (top-10 card + paginated text). FORBES rich list only: $300,000 net
// worth entry; above it Galaxy Sovereigns at $1,000,000. Rate = wallet's
// ₦1,550/$ in engine, so Forbes ₦465M, Sovereign ₦1.55B.
export const USD_RATE = 1550;
export const FORBES_THRESHOLD = 300_000 * USD_RATE;
export const SOVEREIGN_WORTH = 1_000_000 * USD_RATE;
export const titleOf = worth => fin(worth, 0) >= SOVEREIGN_WORTH ? '🌌 Galaxy Sovereign'
  : fin(worth, 0) >= FORBES_THRESHOLD ? '♛ Forbes' : '';
export const tierOf = worth => (WEALTH_TIERS.find(([min]) => fin(worth, 0) >= min) || WEALTH_TIERS.at(-1))[1];
export function ranksCardSvg(card = {}) {
  let { title, rows, subtitle = 'Galaxy standings' } = card ?? {};
  title = clean(title, 40) || 'Standings'; subtitle = clean(subtitle, 80);
  const top = (Array.isArray(rows) ? rows : []).filter(x => x && typeof x === 'object')
    .map(x => ({ ...x, name: clean(x.name, 26) || 'Player',
      worth: x.worth == null || x.worth === '' || !Number.isFinite(Number(x.worth)) ? null : fin(x.worth),
      level: Math.min(1e6, Math.max(1, Math.floor(fin(x.level, 1, 1e6)) || 1)),
      tier: clean(x.tier, 40),
      delta: Math.floor(fin(x.delta, 0, 1e6)) }))
    .slice(0, 10);
  const h = 210 + top.length * 62;
  const body = top.map((x, i) => {
    const y = 196 + i * 62, medal = ['#FFD700', '#E8E8F0', '#E09A5A'][i] || '#CFC4E8';
    return `<g${x.me ? ' data-me="1"' : ''}>
    ${i < 3 ? `<rect x="48" y="${y - 38}" width="624" height="54" rx="16" fill="${medal}" opacity=".10"/>` : ''}
    ${x.me ? `<rect x="48" y="${y - 38}" width="624" height="54" rx="16" fill="#37E08B" opacity=".18" stroke="#37E08B" stroke-width="2"/>` : ''}
    <circle cx="92" cy="${y - 11}" r="21" fill="none" stroke="${medal}" stroke-width="3"/>
    <text x="92" y="${y - 3}" font-family="sans-serif" font-size="22" font-weight="bold" fill="${medal}" text-anchor="middle">${i + 1}</text>
    <text x="132" y="${y - 3}" font-family="sans-serif" font-size="27" font-weight="${x.me ? 'bold' : 'normal'}" fill="#F7F0DC">${esc(x.name)}${x.me ? '  ◀ you' : ''}</text>
    <text x="672" y="${y - 3}" font-family="sans-serif" font-size="27" font-weight="bold" fill="#37E08B" text-anchor="end">${fmt(x.worth)}</text>
    <text x="132" y="${y + 22}" font-family="sans-serif" font-size="19" fill="#CFC4E8">Lv ${x.level} · ${esc(x.tier || tierOf(x.worth ?? 0))}${x.delta ? ` · ${x.delta > 0 ? '▲' + x.delta : '▼' + Math.abs(x.delta)}` : ''}</text></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="${h}" viewBox="0 0 720 ${h}">
  ${galaxyBg(720, h, title + top.map(x => x.name).join(','), '#FFD700')}
  <text x="360" y="92" font-family="serif" font-size="52" font-weight="bold" fill="url(#trim)" text-anchor="middle">♛ ${esc(title)} ♛</text>
  <text x="360" y="134" font-family="sans-serif" font-size="24" fill="#EDE6FF" text-anchor="middle">${esc(subtitle)}</text>
  ${body || '<text x="360" y="220" font-family="sans-serif" font-size="26" fill="#EDE6FF" text-anchor="middle">No players yet.</text>'}
</svg>`;
}
export function ranksReply(reply = {}) {
  const { caption, buttons, ...card } = reply ?? {};
  return cardReply(ranksCardSvg(card), caption, buttons);
}

// Generic trophy moment: boss slain, sect joined, clash won, pass complete.
export function momentCardSvg(card = {}) {
  let { kicker, title, name, lines = [], sect } = card ?? {};
  kicker = clean(kicker, 40); title = clean(title, 34); name = clean(name, 40) || 'Traveller';
  lines = (Array.isArray(lines) ? lines : []).slice(0, 4).map(l => clean(l, 80));
  const r = robeOf(sect), hue = hueOf(sect), art = breakthroughArt();
  const rows = lines.slice(0, 4).map((l, i) =>
    `<text x="360" y="${806 + i * 38}" font-family="sans-serif" font-size="26" fill="#EDE6FF" text-anchor="middle">${esc(l)}</text>`).join('');
  const img = art
    ? `<defs><filter id="robe"><feColorMatrix type="hueRotate" values="${hue}"/></filter>
       <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#0B0620" stop-opacity=".9"/>
       <stop offset=".24" stop-color="#0B0620" stop-opacity="0"/>
       <stop offset=".7" stop-color="#0B0620" stop-opacity="0"/>
       <stop offset="1" stop-color="#0B0620" stop-opacity=".94"/></linearGradient>
       <linearGradient id="trim" x1="0" y1="0" x2="1" y2="0">
       <stop offset="0" stop-color="#37E08B"/><stop offset=".5" stop-color="#B388FF"/>
       <stop offset="1" stop-color="#FFD700"/></linearGradient></defs>
       <rect width="720" height="980" fill="#0B0620"/>
       <image href="data:image/jpeg;base64,${art}" x="0" y="0" width="720" height="720" filter="url(#robe)"/>
       <rect width="720" height="980" fill="url(#shade)"/>`
    : galaxyBg(720, 980, kicker + title + name, r.trim);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="980" viewBox="0 0 720 980">
  ${img}
  <rect x="14" y="14" width="692" height="952" rx="28" fill="none" stroke="url(#trim)" stroke-width="4"/>
  <text x="360" y="80" font-family="sans-serif" font-size="30" letter-spacing="6" fill="${r.trim}" text-anchor="middle">${esc(kicker)}</text>
  <text x="360" y="134" font-family="serif" font-size="46" font-weight="bold" fill="#FFF3C4" text-anchor="middle">${esc(title)}</text>
  <text x="360" y="174" font-family="sans-serif" font-size="25" fill="#CFC4E8" text-anchor="middle">${esc(name)} · ${esc(r.label)}</text>
  <rect x="60" y="756" width="600" height="${56 + lines.length * 38}" rx="24" fill="#0B0620" opacity=".72" stroke="${r.trim}" stroke-width="2"/>
  ${rows}
</svg>`;
}
export function momentReply(reply = {}) {
  const { caption, buttons, ...card } = reply ?? {};
  return cardReply(momentCardSvg(card), caption, buttons);
}

// Auto-earned prestige titles (owner 2026-12-31): display without owner
// awarding. Priority: owner-assigned > rarest earned > milestone.
// Rarity order = array order (rarest first).
export function earnedTitles(u, worth, { firstForbes = false, richest = false } = {}) {
  worth = fin(worth, 0); const j0 = u?.jianghu || {};
  const j = { realm: Math.floor(fin(j0.realm, 0, 1e6)), questStreak: Math.floor(fin(j0.questStreak, 0, 1e9)) };
  u = { wins: Math.floor(fin(u?.wins, 0, 1e9)), level: Math.floor(fin(u?.level, 0, 1e6)) };
  const out = [];
  if (firstForbes) out.push(['👑 First Crown', 'first ever to enter Forbes ($300k)']);
  if (worth >= SOVEREIGN_WORTH) out.push(['🌌 Galaxy Sovereign', '$1,000,000+ net worth']);
  if ((j.realm ?? 0) >= 12) out.push(['☯️ Galaxy Ascendant', `realm ${j.realm}`]);
  else if ((j.realm ?? 0) >= 8) out.push(['🌀 Realm Walker', `realm ${j.realm}`]);
  else if ((j.realm ?? 0) >= 4) out.push(['⚡ Breakthrough Adept', `realm ${j.realm}`]);
  if ((u?.wins || 0) >= 50) out.push(['⚔️ Clash Champion', `${u.wins} clash wins`]);
  else if ((u?.wins || 0) >= 25) out.push(['🛡️ Clash Veteran', `${u.wins} clash wins`]);
  if ((j.questStreak || 0) >= 100) out.push(['🔥 Unbroken 100', '100 quest streak']);
  else if ((j.questStreak || 0) >= 30) out.push(['🔥 Unbroken 30', '30 quest streak']);
  if (richest && worth >= FORBES_THRESHOLD) out.push(['👑 Crown Holder', 'richest right now']);
  if (worth >= FORBES_THRESHOLD) out.push(['♛ Forbes', '$300,000+ net worth']);
  if ((u?.level || 0) >= 100) out.push(['💯 Century', 'level 100']);
  else if ((u?.level || 0) >= 50) out.push(['⭐ Half-Century', 'level 50']);
  return out;
}
export const displayTitle = (assigned, earned) =>
  clean(typeof assigned === 'string' ? assigned : '', 60)
  || clean(earned?.[0]?.[0], 60) || '';

export function contributionCardSvg(card = {}) {
  const name = clean(card.name, 40) || 'Traveller';
  const amount = Math.floor(fin(card.contribution));
  const sect = clean(card.sect, 40);
  const events = Math.floor(fin(card.events));
  return momentCardSvg({ kicker: 'SECT CONTRIBUTION', title: `${amount}`,
    name, sect: card.sectKey,
    lines: [sect ? `Sect: ${sect}` : 'No sect yet — .sect',
      `Verified contribution events: ${events}`,
      'Standing only — never converts to qi/body/cash'] });
}
export function contributionReply(reply = {}) {
  const { caption, buttons, ...card } = reply ?? {};
  return cardReply(contributionCardSvg(card), caption, buttons);
}
