// Gold slot card — the visual gold lives in the card (WhatsApp member
// labels are text-only). SVG rendered to PNG by the adapter via ffmpeg;
// caption + quick actions carry Spin Again / Forbes as tappable commands.
const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
export function slotCardSvg({ spin, bet, win, mult, wallet, name = '' }) {
  const outcome = win ? `WON ₦${win.toLocaleString()} (${mult}×)` : `LOST ₦${bet.toLocaleString()}`;
  // Drawn symbols, not emoji: ffmpeg/librsvg has no colour-emoji font and
  // mangles 💎/🍒 into black shards (verified by rendering). These glyphs
  // render identically on every host.
  const FACE = { '🍒': ['●●', '#FF4D6D', 'CHERRY'], '🍋': ['◐', '#FFD60A', 'LEMON'],
    '💎': ['◆', '#4DE3FF', 'DIAMOND'], '⭐': ['★', '#FFD700', 'STAR'],
    '🔔': ['♫', '#FFB703', 'BELL'], '7️⃣': ['7', '#FFD700', 'SEVEN'] };
  const cells = spin.map((f, i) => { const [g, col, label] = FACE[f] || ['★', '#FFD700', ''];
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
  <text x="360" y="122" font-family="sans-serif" font-size="24" fill="#F7F0DC" text-anchor="middle">${esc(name)}</text>
  ${cells}
  <text x="360" y="392" font-family="sans-serif" font-size="40" font-weight="bold" fill="${win ? '#FFD700' : '#FF8A80'}" text-anchor="middle">${outcome}</text>
  <text x="360" y="442" font-family="sans-serif" font-size="27" fill="#F7F0DC" text-anchor="middle">Wager ₦${bet.toLocaleString()} · Wallet ₦${wallet.toLocaleString()}</text>
  <rect x="70" y="468" width="270" height="46" rx="23" fill="url(#gold)"/>
  <text x="205" y="499" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1A1206" text-anchor="middle">↻ Spin Again</text>
  <rect x="380" y="468" width="270" height="46" rx="23" fill="none" stroke="#D4AF37" stroke-width="3"/>
  <text x="515" y="499" font-family="sans-serif" font-size="24" font-weight="bold" fill="#FFD700" text-anchor="middle">♛ Forbes</text>
</svg>`;
}
export function slotReply({ spin, bet, win, mult, wallet, name }) {
  const caption = `🎰 ${spin.join(' | ')}\n${win ? `Won ₦${win.toLocaleString()} (${mult}×)` : `Lost ₦${bet.toLocaleString()}`}. Wallet: ₦${wallet.toLocaleString()}`;
  return { text: caption,
    media: { type: 'image', buffer: Buffer.from(slotCardSvg({ spin, bet, win, mult, wallet, name })),
      mimetype: 'image/svg+xml', caption },
    buttons: [`🎰 Spin again: .slots ${bet}`, '👑 Forbes: .forbes'] };
}
