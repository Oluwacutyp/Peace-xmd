// Workplace scene cards — the visual half of text-game work. Unicode art
// carries the scene in chat; this SVG (rendered to PNG by the adapter via
// ffmpeg, same path as the gold slot card) carries it as an image: drawn
// shapes only, no colour-emoji glyphs (librsvg mangles those).

const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => { const t = String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim();
  return [...t].slice(0, cap).join(''); };

const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const wrap = (s, n) => { const words = String(s).split(/\s+/), lines = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > n) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  if (cur.trim()) lines.push(cur.trim()); return lines.slice(0, 3); };

// scene: {title, place, master, glyph, hue:[dark,mid,accent], lines:[..], rows:[[k,v]], buttons:[a,b]}
const HUE_OK = /^#[0-9a-f]{3,8}$/i;
export function sceneCardSvg(sceneIn) {
  const scene = sceneIn && typeof sceneIn === 'object' ? sceneIn : {};
  const def = ['#140E24', '#2A1B4A', '#D4AF37'];
  const hueIn = Array.isArray(scene.hue) ? scene.hue : [];
  const [dark, mid, accent] = def.map((d, i) => HUE_OK.test(String(hueIn[i] || '')) ? hueIn[i] : d);
  const rows = (Array.isArray(scene.rows) ? scene.rows : []).slice(0, 5)
    .map(r => Array.isArray(r) ? [clean(r[0], 40), clean(r[1], 60)] : ['', ''])
    .map(([k, v], i) => `
    <text x="70" y="${392 + i * 34}" font-family="sans-serif" font-size="23" fill="#CFC4E8">${esc(k)}</text>
    <text x="650" y="${392 + i * 34}" font-family="sans-serif" font-size="23" font-weight="bold" fill="#F7F0DC" text-anchor="end">${esc(v)}</text>`).join('');
  const lines = wrap(clean(Array.isArray(scene.lines) ? scene.lines[0] : '', 200), 46).map((l, i) =>
    `<text x="360" y="${300 + i * 28}" font-family="serif" font-size="24" font-style="italic" fill="#EDE6FF" text-anchor="middle">${esc(l)}</text>`).join('');
  const btns = (Array.isArray(scene.buttons) ? scene.buttons : []).slice(0, 2).map(b => clean(b, 40)).map((b, i) => `
    <rect x="${70 + i * 310}" y="566" width="280" height="48" rx="24" fill="${i ? 'none' : accent}" stroke="${accent}" stroke-width="3"/>
    <text x="${210 + i * 310}" y="598" font-family="sans-serif" font-size="23" font-weight="bold" fill="${i ? accent : '#160F28'}" text-anchor="middle">${esc(b)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="640" viewBox="0 0 720 640">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
  <radialGradient id="glow" cx=".5" cy=".32" r=".55">
    <stop offset="0" stop-color="${accent}" stop-opacity=".55"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient></defs>
  <rect width="720" height="640" fill="url(#g)"/>
  <rect width="720" height="640" fill="url(#glow)"/>
  <rect x="14" y="14" width="692" height="612" rx="28" fill="none" stroke="${accent}" stroke-width="4"/>
  <circle cx="360" cy="150" r="86" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="10 8"/>
  <text x="360" y="196" font-family="serif" font-size="110" font-weight="bold" fill="${accent}" text-anchor="middle">${esc(clean(scene.glyph, 4) || '◆')}</text>
  <text x="360" y="272" font-family="serif" font-size="40" font-weight="bold" fill="#F7F0DC" text-anchor="middle">${esc(clean(scene.title, 60))}</text>
  ${lines}
  <line x1="70" y1="356" x2="650" y2="356" stroke="${accent}" stroke-width="2" opacity=".6"/>
  ${rows}
  ${btns}
</svg>`;
}
export function sceneReply(scene, caption, buttons) {
  const cap = [...String(caption ?? '').replace(/[^\P{Cc}\n]/gu, '').replace(/[\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '')].slice(0, 4096).join('');
  const btns = (Array.isArray(buttons) ? buttons : [])
    .map(b => clean(b, 120)).filter(Boolean).slice(0, 3);
  return { text: cap,
    media: { type: 'image', buffer: Buffer.from(sceneCardSvg(scene)),
      mimetype: 'image/svg+xml', caption: cap },
    buttons: btns };
}
