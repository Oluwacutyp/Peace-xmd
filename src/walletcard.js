// Galaxy wallet/profile/forbes cards — CODE-rendered SVG→PNG via the
// adapter's ffmpeg pipeline (same as slotcard). Owner live 2026-12-31:
// wallet "card thing doesn't seem to be working" — root cause: the
// renderer existed but .wallet was never wired to it. Text caption is
// always dense/rich, so a failed PNG conversion still sends a full card
// in text (adapter drops media, keeps caption + buttons).
const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => [...String(s ?? '').replace(BAD, '')
  .replace(/\s+/g, ' ').trim()].slice(0, cap).join('');
const esc = s => clean(s, 500).replace(/[<>&"]/g,
  c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const fin = v => { const x = Number(v); return Number.isFinite(x) ? Math.max(0, Math.min(x, 1e15)) : 0; };
const n = v => Math.round(fin(v)).toLocaleString('en-NG');
const txt = v => esc(clean(v, 40));
const obj = d => d && typeof d === 'object' ? d : {};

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
<text x="450" y="528" font-family="sans-serif" font-size="21" fill="#B9A8FF" text-anchor="middle">Deposit · Withdraw · Galaxy · Shop · Work</text>
</svg>`;

const tile = (x, y, label, value, note) => `
<rect x="${x}" y="${y}" width="196" height="118" rx="20" fill="#160E33" fill-opacity=".82" stroke="#7C3AED" stroke-width="2.5"/>
<text x="${x + 98}" y="${y + 36}" font-family="sans-serif" font-size="19" letter-spacing="2" fill="#9BE8C8" text-anchor="middle">${esc(label)}</text>
<text x="${x + 98}" y="${y + 76}" font-family="sans-serif" font-size="31" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${esc(value)}</text>
<text x="${x + 98}" y="${y + 103}" font-family="sans-serif" font-size="17" fill="#B9A8FF" text-anchor="middle">${esc(note)}</text>`;

export function walletCardSvg(dIn) { const d = obj(dIn);
  const heat = Math.floor(Math.max(0, Math.min(100, d.heat != null ? fin(d.heat)
    : fin(d.bounty) * 12 + fin(d.chaos) * 4)));
  const body = `
<text x="450" y="152" font-family="sans-serif" font-size="22" letter-spacing="4" fill="#9BE8C8" text-anchor="middle">NET WORTH</text>
<text x="450" y="208" font-family="sans-serif" font-size="60" font-weight="bold" fill="url(#gold)" text-anchor="middle">₦${n(d.netWorth)}</text>
<text x="450" y="240" font-family="sans-serif" font-size="23" fill="#E9E4FF" text-anchor="middle">≈ $${n(fin(d.netWorth) / 1550)} · Lv ${txt(d.level)} · ${txt(d.tier || 'Galaxy')}${d.title ? ' · ' + txt(d.title) : ''}${d.location ? ' · ' + txt(d.location) : ''}</text>
${tile(48, 258, 'WALLET', '₦' + n(d.wallet), 'spendable · robbable')}
${tile(260, 258, 'BANK', '₦' + n(d.bank), 'safe from robbers')}
${tile(472, 258, 'SAFE', '₦' + n(d.safe), 'locked away')}
${tile(684, 258, 'CLAN VAULT', '₦' + n(d.clanVault), txt(d.clanName || 'sealed'))}
<text x="48" y="412" font-family="sans-serif" font-size="17" fill="#E9E4FF">ASSETS ₦${n(d.assets)} · LAND ₦${n(d.land)} · ITEMS ₦${n(d.items)} · CARS ₦${n(d.cars)} · UNITS ₦${n(d.units)} · GALAXY ₦${n(d.galaxy)}</text>
<text x="48" y="442" font-family="sans-serif" font-size="20" fill="#9BE8C8">${n(d.stones)} stones · ${n(d.qi)} qi · ${n(d.cores)} cores · realm ${txt(d.realm ?? 0)}</text>
<text x="48" y="472" font-family="sans-serif" font-size="21" fill="#FFB3A7">BOUNTY HEAT ${heat}% ${'★'.repeat(Math.min(5, Math.ceil(heat / 20)))}</text>
<rect x="48" y="482" width="804" height="18" rx="9" fill="#2A1B4A"/>
<rect x="48" y="482" width="${Math.max(8, 804 * heat / 100)}" height="18" rx="9" fill="#FF6B4A"/>`;
  return shell('GALAXY WALLET', `${clean(d.name, 40)} · ${clean(d.career, 40) || 'Galaxy traveller'}`, body);
}

// Balance card (Devon parity): bank-focused view — liquid money you
// can move now vs sealed money nobody can touch, net worth anchor.
export function balanceCardSvg(dIn) { const d = obj(dIn);
  const liquid = fin(d.wallet) + fin(d.bank);
  const sealed = fin(d.safe) + fin(d.clanVault);
  const body = `
<text x="450" y="152" font-family="sans-serif" font-size="22" letter-spacing="4" fill="#9BE8C8" text-anchor="middle">BANK BALANCE</text>
<text x="450" y="208" font-family="sans-serif" font-size="60" font-weight="bold" fill="url(#gold)" text-anchor="middle">₦${n(d.bank)}</text>
<text x="450" y="240" font-family="sans-serif" font-size="23" fill="#E9E4FF" text-anchor="middle">Net worth ₦${n(d.netWorth)} ≈ $${n(fin(d.netWorth) / 1550)} · Lv ${txt(d.level)}${d.tier ? ' · ' + txt(d.tier) : ''}</text>
${tile(48, 258, 'WALLET', '₦' + n(d.wallet), 'pocket · robbable')}
${tile(260, 258, 'BANK', '₦' + n(d.bank), 'vault · safe')}
${tile(472, 258, 'SAFE', '₦' + n(d.safe), 'locked away')}
${tile(684, 258, 'CLAN VAULT', '₦' + n(d.clanVault), txt(d.clanName || 'sealed'))}
<text x="450" y="424" font-family="sans-serif" font-size="26" font-weight="bold" fill="#9BE8C8" text-anchor="middle">LIQUID ₦${n(liquid)} · SEALED ₦${n(sealed)} · ASSETS ₦${n(d.assets)}</text>
<text x="450" y="462" font-family="sans-serif" font-size="21" fill="#E9E4FF" text-anchor="middle">Deposit pocket cash before robbers find it · withdraw when you move</text>`;
  return shell('GALAXY BALANCE', `${clean(d.name, 40)} · ${clean(d.career, 40) || 'Galaxy traveller'}`, body);
}

export function profileCardSvg(dIn) { const d = obj(dIn);
  const body = `
<text x="450" y="190" font-family="sans-serif" font-size="58" font-weight="bold" fill="url(#gold)" text-anchor="middle">Lv ${txt(d.level)}</text>
<text x="450" y="232" font-family="sans-serif" font-size="26" fill="#E9E4FF" text-anchor="middle">${n(d.xp)} XP · Net worth ₦${n(d.netWorth)} · ${txt(d.wins)}W/${txt(d.losses)}L</text>
${tile(48, 272, 'POWER', `${txt(d.atk)} ATK`, `${txt(d.def)} DEF`)}
${tile(260, 272, 'WALLET', '₦' + n(d.wallet), 'pocket cash')}
${tile(472, 272, 'BANK', '₦' + n(d.bank), 'vault')}
${tile(684, 272, 'GALAXY', `Realm ${txt(d.realm ?? 0)}`, `stage ${txt(d.stage ?? 1)} · rep ${txt(d.rep ?? 0)}`)}`;
  return shell('GALAXY PROFILE', clean(d.name, 40), body);
}

export function forbesCardSvg(rows) {
  const lines = (Array.isArray(rows) ? rows : []).slice(0, 7).map((r, i) => `
<text x="90" y="${196 + i * 44}" font-family="sans-serif" font-size="29" fill="${i === 0 ? '#FFD700' : '#FFFFFF'}">${i + 1}. ${esc(clean(r?.name, 40))}</text>
<text x="810" y="${196 + i * 44}" font-family="sans-serif" font-size="29" font-weight="bold" fill="#9BE8C8" text-anchor="end">₦${n(r?.worth)}</text>`).join('');
  return shell('GALAXY FORBES', 'richest in this realm', lines ||
    '<text x="450" y="300" font-family="sans-serif" font-size="30" fill="#FFFFFF" text-anchor="middle">No players yet</text>');
}

export const svgMedia = (svg, caption) => ({
  type: 'image',
  buffer: Buffer.from(typeof svg === 'string' ? svg.slice(0, 1 << 20) : ''),
  mimetype: 'image/svg+xml', caption: [...String(caption ?? '').replace(/[^\P{Cc}\n]/gu, '').replace(/[\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '')].slice(0, 4096).join('') });
