// Galaxy wallet/profile/forbes cards — CODE-rendered SVG→PNG via the
// adapter's ffmpeg pipeline (same as slotcard). Owner live 2026-12-31:
// wallet "card thing doesn't seem to be working" — root cause: the
// renderer existed but .wallet was never wired to it. Text caption is
// always dense/rich, so a failed PNG conversion still sends a full card
// in text (adapter drops media, keeps caption + buttons).
const esc = s => String(s ?? '').replace(/[<>&"]/g,
  c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const fin = v => { const x = Number(v); return Number.isFinite(x) ? x : 0; };
const n = v => Math.round(fin(v)).toLocaleString('en-NG');
const txt = v => esc(String(v ?? '').slice(0, 40));

// Deterministic starfield (no RNG — same card every render).
const stars = Array.from({ length: 90 }, (_, i) => {
  const x = (i * 137 + 41) % 900, y = (i * 89 + 23) % 560;
  const r = (i % 3) * 0.7 + 0.8, o = 0.35 + (i % 5) * 0.13;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#CFFFE5" opacity="${o}"/>`;
}).join('');

const shell = (title, sub, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#0B0620"/><stop offset=".55" stop-color="#1D1145"/>
<stop offset="1" stop-color="#063B2E"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#8A6D00"/><stop offset=".5" stop-color="#FFD700"/>
<stop offset="1" stop-color="#D4AF37"/></linearGradient>
<radialGradient id="neb" cx=".78" cy=".3" r=".55">
<stop offset="0" stop-color="#2EE6A8" stop-opacity=".5"/>
<stop offset=".6" stop-color="#7C3AED" stop-opacity=".28"/>
<stop offset="1" stop-color="#7C3AED" stop-opacity="0"/></radialGradient></defs>
<rect width="900" height="560" fill="url(#g)"/><rect width="900" height="560" fill="url(#neb)"/>
${stars}
<rect x="14" y="14" width="872" height="532" rx="30" fill="none" stroke="url(#gold)" stroke-width="5"/>
<text x="450" y="74" font-family="serif" font-size="42" font-weight="bold" fill="url(#gold)" text-anchor="middle">✦ ${esc(title)} ✦</text>
<text x="450" y="112" font-family="sans-serif" font-size="24" fill="#E9E4FF" text-anchor="middle">${esc(sub)}</text>
${body}
<text x="450" y="528" font-family="sans-serif" font-size="21" fill="#B9A8FF" text-anchor="middle">.deposit all · .withdraw · .galaxy · .shop · .work</text>
</svg>`;

const tile = (x, y, label, value, note) => `
<rect x="${x}" y="${y}" width="196" height="118" rx="20" fill="#160E33" fill-opacity=".82" stroke="#7C3AED" stroke-width="2.5"/>
<text x="${x + 98}" y="${y + 36}" font-family="sans-serif" font-size="19" letter-spacing="2" fill="#9BE8C8" text-anchor="middle">${esc(label)}</text>
<text x="${x + 98}" y="${y + 76}" font-family="sans-serif" font-size="31" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${esc(value)}</text>
<text x="${x + 98}" y="${y + 103}" font-family="sans-serif" font-size="17" fill="#B9A8FF" text-anchor="middle">${esc(note)}</text>`;

export function walletCardSvg(d) {
  const heat = Math.max(0, Math.min(100, fin(d.bounty) * 12 + fin(d.chaos) * 4));
  const body = `
<text x="450" y="168" font-family="sans-serif" font-size="22" letter-spacing="4" fill="#9BE8C8" text-anchor="middle">NET WORTH</text>
<text x="450" y="228" font-family="sans-serif" font-size="64" font-weight="bold" fill="url(#gold)" text-anchor="middle">₦${n(d.netWorth)}</text>
<text x="450" y="262" font-family="sans-serif" font-size="24" fill="#E9E4FF" text-anchor="middle">≈ $${n(fin(d.netWorth) / 1550)} · Lv ${txt(d.level)} · Galaxy realm ${txt(d.realm ?? 0)}</text>
${tile(48, 292, 'WALLET', '₦' + n(d.wallet), 'spendable · robbable')}
${tile(260, 292, 'BANK', '₦' + n(d.bank), 'safe from robbers')}
${tile(472, 292, 'LAND + ASSETS', '₦' + n(d.assets), d.landNote || 'plots + items')}
${tile(684, 292, 'GALAXY', `${n(d.stones)} stones`, `${n(d.qi)} qi · ${n(d.cores)} cores`)}
<text x="48" y="452" font-family="sans-serif" font-size="21" fill="#FFB3A7">BOUNTY HEAT ${heat}% ${'★'.repeat(Math.min(5, Math.ceil(heat / 20)))}</text>
<rect x="48" y="464" width="804" height="20" rx="10" fill="#2A1B4A"/>
<rect x="48" y="464" width="${Math.max(8, 804 * heat / 100)}" height="20" rx="10" fill="#FF6B4A"/>`;
  return shell('GALAXY WALLET', `${String(d.name ?? '').slice(0, 40)} · ${String(d.career || 'Galaxy traveller').slice(0, 40)}`, body);
}

export function profileCardSvg(d) {
  const body = `
<text x="450" y="190" font-family="sans-serif" font-size="58" font-weight="bold" fill="url(#gold)" text-anchor="middle">Lv ${txt(d.level)}</text>
<text x="450" y="232" font-family="sans-serif" font-size="26" fill="#E9E4FF" text-anchor="middle">${n(d.xp)} XP · Net worth ₦${n(d.netWorth)} · ${txt(d.wins)}W/${txt(d.losses)}L</text>
${tile(48, 272, 'POWER', `${txt(d.atk)} ATK`, `${txt(d.def)} DEF`)}
${tile(260, 272, 'WALLET', '₦' + n(d.wallet), 'pocket cash')}
${tile(472, 272, 'BANK', '₦' + n(d.bank), 'vault')}
${tile(684, 272, 'GALAXY', `Realm ${txt(d.realm ?? 0)}`, `stage ${txt(d.stage ?? 1)} · rep ${txt(d.rep ?? 0)}`)}`;
  return shell('GALAXY PROFILE', String(d.name ?? '').slice(0, 40), body);
}

export function forbesCardSvg(rows) {
  const lines = (Array.isArray(rows) ? rows : []).slice(0, 7).map((r, i) => `
<text x="90" y="${196 + i * 44}" font-family="sans-serif" font-size="29" fill="${i === 0 ? '#FFD700' : '#FFFFFF'}">${i + 1}. ${esc(String(r?.name ?? '').slice(0, 40))}</text>
<text x="810" y="${196 + i * 44}" font-family="sans-serif" font-size="29" font-weight="bold" fill="#9BE8C8" text-anchor="end">₦${n(r?.worth)}</text>`).join('');
  return shell('GALAXY FORBES', 'richest in this realm', lines ||
    '<text x="450" y="300" font-family="sans-serif" font-size="30" fill="#FFFFFF" text-anchor="middle">No players yet</text>');
}

export const svgMedia = (svg, caption) => ({
  type: 'image', buffer: Buffer.from(svg),
  mimetype: 'image/svg+xml', caption });
