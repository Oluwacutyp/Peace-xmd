// Card moments — code-rendered SVG cards for the moments that earn one
// (owner 2026-12-31): breakthroughs, leaderboard/Forbes, boss kills,
// sect joins, clash victories. Limited resources, so cards are spent on
// milestones and standings, not every reply. Same pipeline as slot/scene
// cards: SVG -> PNG by the adapter via ffmpeg, caption is always the
// rich-text fallback, drawn shapes only (librsvg mangles colour emoji).
const esc = s => String(s ?? '').replace(/[<>&"]/g,
  c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const fmt = n => '₦' + Math.round(n || 0).toLocaleString('en-NG');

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
const robeOf = sect => SECT_ROBES[sect] || SECT_ROBES.none;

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
export function hoodedFigure(cx, cy, s, { robe, trim }) {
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

export function breakthroughCardSvg({ name, sect, from, to, qi, stones, level, major }) {
  const r = robeOf(sect);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="820" viewBox="0 0 720 820">
  ${galaxyBg(720, 820, name + to, r.trim)}
  <text x="360" y="86" font-family="serif" font-size="52" font-weight="bold" fill="url(#trim)" text-anchor="middle">✦ BREAKTHROUGH ✦</text>
  <text x="360" y="128" font-family="sans-serif" font-size="26" fill="#EDE6FF" text-anchor="middle">${esc(name)} · ${esc(r.label)} · Lv ${level}</text>
  ${hoodedFigure(360, 400, 1.35, r)}
  <text x="360" y="640" font-family="sans-serif" font-size="27" fill="#CFC4E8" text-anchor="middle">${esc(from)}</text>
  <text x="360" y="682" font-family="sans-serif" font-size="34" fill="${r.trim}" text-anchor="middle">▼</text>
  <text x="360" y="730" font-family="serif" font-size="40" font-weight="bold" fill="#FFF3C4" text-anchor="middle">${esc(to)}</text>
  <text x="360" y="776" font-family="sans-serif" font-size="25" fill="#EDE6FF" text-anchor="middle">${major ? 'Tribulation crossed · ' : ''}Qi ${qi} · +${stones} spirit stones</text>
</svg>`;
}
export function breakthroughReply({ caption, buttons, ...card }) {
  return cardReply(breakthroughCardSvg(card), caption, buttons);
}

export function ranksCardSvg({ title, rows, subtitle = 'Galaxy standings' }) {
  const top = rows.slice(0, 10);
  const h = 210 + top.length * 62;
  const body = top.map((x, i) => {
    const y = 196 + i * 62, medal = ['#FFD700', '#E8E8F0', '#E09A5A'][i] || '#CFC4E8';
    return `<g${x.me ? ' data-me="1"' : ''}>
    ${x.me ? `<rect x="48" y="${y - 38}" width="624" height="54" rx="16" fill="#37E08B" opacity=".18" stroke="#37E08B" stroke-width="2"/>` : ''}
    <circle cx="92" cy="${y - 11}" r="21" fill="none" stroke="${medal}" stroke-width="3"/>
    <text x="92" y="${y - 3}" font-family="sans-serif" font-size="22" font-weight="bold" fill="${medal}" text-anchor="middle">${i + 1}</text>
    <text x="132" y="${y - 3}" font-family="sans-serif" font-size="27" font-weight="${x.me ? 'bold' : 'normal'}" fill="#F7F0DC">${esc(String(x.name).slice(0, 26))}${x.me ? '  ◀ you' : ''}</text>
    <text x="672" y="${y - 3}" font-family="sans-serif" font-size="27" font-weight="bold" fill="#37E08B" text-anchor="end">${fmt(x.worth)}</text>
    <text x="132" y="${y + 22}" font-family="sans-serif" font-size="19" fill="#CFC4E8">Lv ${x.level}</text></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="${h}" viewBox="0 0 720 ${h}">
  ${galaxyBg(720, h, title + top.map(x => x.name).join(','), '#FFD700')}
  <text x="360" y="92" font-family="serif" font-size="52" font-weight="bold" fill="url(#trim)" text-anchor="middle">♛ ${esc(title)} ♛</text>
  <text x="360" y="134" font-family="sans-serif" font-size="24" fill="#EDE6FF" text-anchor="middle">${esc(subtitle)}</text>
  ${body || '<text x="360" y="220" font-family="sans-serif" font-size="26" fill="#EDE6FF" text-anchor="middle">No players yet.</text>'}
</svg>`;
}
export function ranksReply({ caption, buttons, ...card }) {
  return cardReply(ranksCardSvg(card), caption, buttons);
}

// Generic trophy moment: boss slain, sect joined, clash won, pass complete.
export function momentCardSvg({ kicker, title, name, lines = [], sect }) {
  const r = robeOf(sect);
  const rows = lines.slice(0, 4).map((l, i) =>
    `<text x="360" y="${648 + i * 38}" font-family="sans-serif" font-size="26" fill="#EDE6FF" text-anchor="middle">${esc(l)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="820" viewBox="0 0 720 820">
  ${galaxyBg(720, 820, kicker + title + name, r.trim)}
  <text x="360" y="86" font-family="sans-serif" font-size="30" letter-spacing="6" fill="${r.trim}" text-anchor="middle">${esc(kicker)}</text>
  <text x="360" y="142" font-family="serif" font-size="46" font-weight="bold" fill="#FFF3C4" text-anchor="middle">${esc(String(title).slice(0, 34))}</text>
  <text x="360" y="184" font-family="sans-serif" font-size="25" fill="#CFC4E8" text-anchor="middle">${esc(name)} · ${esc(r.label)}</text>
  ${hoodedFigure(360, 420, 1.25, r)}
  ${rows}
</svg>`;
}
export function momentReply({ caption, buttons, ...card }) {
  return cardReply(momentCardSvg(card), caption, buttons);
}
