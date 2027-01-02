// Gold slot card — the visual gold lives in the card (WhatsApp member
// labels are text-only). SVG rendered to PNG by the adapter via ffmpeg;
// caption + quick actions carry Spin Again / Forbes as tappable commands.

const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => { const t = String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim();
  return [...t].slice(0, cap).join(''); };

const money = v => Number.isFinite(v) && v >= 0 ? '₦' + Math.floor(Math.min(v, 1e15)).toLocaleString() : '₦—';
const multFmt = m => Number.isFinite(m) && m >= 0 && m <= 1e6 ? ` (${Math.round(m * 100) / 100}×)` : '';
const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
export function slotCardSvg({ spin, bet, win, mult, wallet, name = '' } = {}) {
  const m = multFmt(mult);
  const outcome = win ? `WON ${money(win)}${m}` : `LOST ${money(bet)}`;
  // Drawn symbols, not emoji: ffmpeg/librsvg has no colour-emoji font and
  // mangles 💎/🍒 into black shards (verified by rendering). These glyphs
  // render identically on every host.
  const FACE = { '🍒': ['●●', '#FF4D6D', 'CHERRY'], '🍋': ['◐', '#FFD60A', 'LEMON'],
    '💎': ['◆', '#4DE3FF', 'DIAMOND'], '⭐': ['★', '#FFD700', 'STAR'],
    '🔔': ['♫', '#FFB703', 'BELL'], '7️⃣': ['7', '#FFD700', 'SEVEN'] };
  const cells = (Array.isArray(spin) ? spin.slice(0, 3) : []).map((f, i) => { const [g, col, label] = Object.hasOwn(FACE, f) ? FACE[f] : ['★', '#FFD700', ''];
    return `
    <rect x="${70 + i * 190}" y="150" width="170" height="170" rx="24" fill="#211739" stroke="#D4AF37" stroke-width="4"/>
    <text x="${155 + i * 190}" y="262" font-size="96" font-weight="bold" fill="${col}" text-anchor="middle">${g}</text>
    <text x="${155 + i * 190}" y="302" font-family="sans-serif" font-size="20" letter-spacing="3" fill="#F7F0DC" text-anchor="middle">${label}</text>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="540" viewBox="0 0 720 540">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#140E24"/><stop offset="1" stop-color="#2A1B4A"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#8A6D00"/><stop offset=".5" stop-color="#FFD700"/><stop offset="1" stop-color="#D4AF37"/></linearGradient></defs>
  <rect width="720" height="540" fill="url(#g)"/>
  <rect x="14" y="14" width="692" height="512" rx="28" fill="none" stroke="url(#gold)" stroke-width="5"/>
  <text x="360" y="82" font-family="serif" font-size="44" font-weight="bold" fill="url(#gold)" text-anchor="middle">♛ PEACE SLOTS ♛</text>
  <text x="360" y="122" font-family="sans-serif" font-size="24" fill="#F7F0DC" text-anchor="middle">${esc(clean(name, 40))}</text>
  ${cells}
  <text x="360" y="392" font-family="sans-serif" font-size="40" font-weight="bold" fill="${win ? '#FFD700' : '#FF8A80'}" text-anchor="middle">${outcome}</text>
  <text x="360" y="442" font-family="sans-serif" font-size="27" fill="#F7F0DC" text-anchor="middle">Wager ${money(bet)} · Wallet ${money(wallet)}</text>
  <rect x="70" y="468" width="270" height="46" rx="23" fill="url(#gold)"/>
  <text x="205" y="499" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1A1206" text-anchor="middle">↻ Spin Again</text>
  <rect x="380" y="468" width="270" height="46" rx="23" fill="none" stroke="#D4AF37" stroke-width="3"/>
  <text x="515" y="499" font-family="sans-serif" font-size="24" font-weight="bold" fill="#FFD700" text-anchor="middle">♛ Forbes</text>
</svg>`;
}
export function slotReply({ spin, bet, win, mult, wallet, name, want } = {}) {
  const faces = (Array.isArray(spin) ? spin.slice(0, 3) : []).map(f => clean(f, 8));
  const m = multFmt(mult);
  const net = (Number.isFinite(win) ? win : 0) - (Number.isFinite(bet) ? bet : 0);
  const short = Number.isFinite(want) && want > win
    ? ` Treasury paid ${money(win)} of ${money(want)} wanted — ${money(want - win)} short.` : '';
  const caption = `🎰 ${faces.join(' | ')}\n${win ? `Won ${money(win)}${m}` : `Lost ${money(bet)}`}. Wallet: ${money(wallet)} · net ${net >= 0 ? '+' : '-'}${money(Math.abs(net))}.${short} Odds: triple 7️⃣ 50×, 💎 20×, other triple 8×, adjacent pair 1.5× — expected return 0.89×.`;
  // exactButtons: spin-again is the current command repeated —
  // the decorator drops self-buttons unless the set is designed.
  return { text: caption, exactButtons: true,
    media: { type: 'image', buffer: Buffer.from(slotCardSvg({ spin, bet, win, mult, wallet, name })),
      mimetype: 'image/svg+xml', caption },
    // Button ids are the command sent on tap — label text as id
    // ("🎰 Spin again: .slots 1000") was a dead door.
    buttons: [Number.isFinite(bet) && bet > 0 && Number.isFinite(wallet) && wallet >= bet
      ? { label: '🎰 Spin again', id: `.slots ${Math.floor(Math.min(bet, 1e15))}` }
      : Number.isFinite(wallet) && wallet >= 100
        ? { label: '🎰 Spin again', id: `.slots ${Math.floor(Math.min(wallet, 1000))}` }
        : { label: '🎁 Claim daily', id: '.daily' },
      { label: '👑 Forbes', id: '.forbes' }] };
}
