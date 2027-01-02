// Fun & Games bundle: PvP stats + wordle/riddle/connect4/emojiguess/
// hotpotato. State per chat in db.games, rotating banks from gamepools
// (shuffled-bag, no back-to-back repeats). Wagers escrowed, never minted.
import { rankCompare } from './coherence.js';
import { existingOperative } from './geography.js';
import { drawFromPool, WORDLE_WORDS, RIDDLE_BANK, EMOJI_BANK, recordGame, computeSpeedPrize } from './gamepools.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const fmt = n => '₦' + Math.round(Number.isFinite(Number(n)) ? Number(n) : 0).toLocaleString('en-NG');
const games = ctx => (ctx.peace.db.games[ctx.chat] ??= {});
// UX38: PvP doors read existing operatives only (commands.js
// sibling) — no escrow against a stranger, no seeded pot/refund
// for a legacy Peace/stranger participant.
const pvpOperative = (ctx, id) => (!id || (ctx.botJid && id === ctx.botJid))
  ? null : existingOperative(ctx.peace, id);
const pvpBetOf = v => (Number.isInteger(v) && v >= 0 && v <= 1e15 ? v : 0);
const norm = s => String(s || '').toLowerCase().trim().replace(/[^a-z0-9 ]/g, '');
const C = [];
const cmd = (name, desc, run, opts = {}) =>
  C.push({ name, category: 'games', desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: false, groupOnly: false, adminOnly: false });

// next77: junk streak entries internal'd .gamestats and a
// 1e12 streak rendered at face. Only generated games, counts
// clamped, real streaks kept.
const streakLine = u => {
  if (!u.streaks || typeof u.streaks !== 'object'
      || Array.isArray(u.streaks)) return '';
  const cnt = v => Number.isFinite(v) && v > 0
    ? Math.min(100000, Math.floor(v)) : 0;
  const rows = ['trivia', 'scramble', 'maths', 'raid']
    .filter(k => u.streaks[k] && typeof u.streaks[k] === 'object'
      && !Array.isArray(u.streaks[k]))
    .map(k => `${k} 🔥${cnt(u.streaks[k].cur)} (best ${cnt(u.streaks[k].best)})`);
  return rows.length ? `🎯 ` + rows.join(' · ') + '\n' : '';
};
cmd('gamestats', 'Your PvP game record: wins, losses, streaks, earnings', ctx => {
  // Door guard (next64): junk gameStats rendered undefined.
  const raw = ctx.u.gameStats;
  const s = raw && typeof raw === 'object' && !Array.isArray(raw)
    ? Object.fromEntries(['wins','losses','draws','streak','best',
        'earned','played'].map(k => [k,
        Number.isFinite(raw[k]) && raw[k] > 0
          ? Math.min(k === 'earned' ? 1e15 : 100000,
              Math.floor(raw[k])) : 0]))
    : { wins:0, losses:0, draws:0, streak:0, best:0, earned:0, played:0 };
  const rate = s.played ? Math.round((s.wins / s.played) * 100) : 0;
  return R(`🎮 *${ctx.u.name} — GAME STATS*\n🏆 Wins ${s.wins} · 💀 Losses ${s.losses} · 🤝 Draws ${s.draws} (${rate}% win rate)\n` +
    `🔥 Streak ${s.streak} · Best streak ${s.best} · Played ${s.played}\n💰 Wager earnings ${fmt(s.earned)}\n` +
    streakLine(ctx.u) +
    `Challenge: .ttt @user [bet] · .rps @user rock [bet] · .connect4 @user [bet]`, { buttons: ['.topgames', '.wordle'] });
}, { aliases: ['mystats', 'winrate'] });

cmd('topgames', 'Top PvP players by wins', ctx => {
  // Record envelopes (next87): junk counts/earned capped
  // at the reader so no board tops on absurd records.
  const fin = (n, hi = 100000) => (Number.isFinite(Number(n))
    ? Math.max(0, Math.min(hi, Math.floor(Number(n)))) : 0);
  const rows = Object.entries(ctx.peace.db.users)
    .filter(([, u]) => u && typeof u === 'object' && fin(u.gameStats?.played))
    .map(([id, u]) => ({ id, name: String(u.name || '').trim() || 'Player',
      level: Math.max(1, Math.floor(Number(u.level)) || 1),
      worth: fin(u.gameStats.wins) * 1e12
        + fin(u.gameStats.earned, 1e15), u }))
    .sort(rankCompare).slice(0, 10);
  if (!rows.length) return R('🎮 No PvP games played yet. Start one: .ttt @user 5000');
  return R('🏆 *TOP GAMERS*\n' + rows.map((x, i) => { const s = x.u.gameStats;
    return `${i + 1}. ${x.name} — ${fin(s.wins)}W/${fin(s.losses)}L · streak ${fin(s.streak)} · ${fmt(fin(s.earned, 1e15))}`; }).join('\n'));
}, { aliases: ['gameleaderboard', 'topgamers'] });

function wordleFeedback(guess, word) {
  const res = Array(5).fill('⬛'), left = {};
  for (let i = 0; i < 5; i++) {
    if (guess[i] === word[i]) res[i] = '🟩';
    else left[word[i]] = (left[word[i]] || 0) + 1;
  }
  for (let i = 0; i < 5; i++) {
    if (res[i] === '🟩') continue;
    if (left[guess[i]] > 0) { res[i] = '🟨'; left[guess[i]]--; }
  }
  return res.join('');
}

cmd('wordle', 'Wordle: guess the 5-letter word in 6 tries', ctx => {
  const g = games(ctx), arg = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1)
    return R(`Extra word "${ctx.args[1]}" — nothing changed. Usage: .wordle [new|<5-letter word>]`);
  if (!g.wordle && arg && arg !== 'new')
    return R(`⚠️ No live Wordle — "${arg.slice(0, 40)}" is not a guess yet. Usage: .wordle new, then .wordle <5-letter word>`);
  if (!g.wordle || arg === 'new') {
    g.wordle = { word: drawFromPool(ctx.peace, `wordle:${ctx.chat}`, WORDLE_WORDS), tries: [] };
    return R(`🟩 *WORDLE* — 5 letters, 6 tries. 🟩 right spot · 🟨 wrong spot · ⬛ absent\nGuess: .wordle <word>`);
  }
  if (!/^[a-z]{5}$/.test(arg)) return R(`Usage: .wordle <5-letter word> · tries left ${6 - g.wordle.tries.length}`);
  g.wordle.tries.push(arg);
  const fb = wordleFeedback(arg, g.wordle.word);
  const board = g.wordle.tries.map(t => `${wordleFeedback(t, g.wordle.word)} ${t.toUpperCase()}`).join('\n');
  if (arg === g.wordle.word) {
    const tries = g.wordle.tries.length;
    const prize = 30000 - (tries - 1) * 4000;
    delete g.wordle; ctx.u.wallet += prize; recordGame(ctx.u, 'win', prize);
    return R(`${board}\n🎉 *${arg.toUpperCase()}* in ${tries} — +${fmt(prize)}! Wallet ${fmt(ctx.u.wallet)}\nNew round: .wordle new`);
  }
  if (g.wordle.tries.length >= 6) {
    const w = g.wordle.word; delete g.wordle; recordGame(ctx.u, 'loss');
    return R(`${board}\n💀 Out of tries. Word was *${w.toUpperCase()}*. New round: .wordle new`);
  }
  return R(`${fb} ${arg.toUpperCase()}\n${board}\nTries left: ${6 - g.wordle.tries.length}`);
}, { usage: '.wordle [new|<word>]' });

const timedQuiz = (key, bank, label, icon, prize) => ctx => {
  const g = games(ctx), arg = norm(ctx.arg);
  const now = Date.now();
  if (g[key] && now - g[key].at > 90000) {
    const old = g[key]; delete g[key];
    if (!arg || arg === 'new') { /* fall through to new round below */ }
    else return R(`⌛ Time's up! Answer was *${old.a[0]}*. New round: .${label}`);
  }
  // Bare while live re-shows the round — it used to silently reroll
  // it (new question, timer reset). hint/new take no extra words;
  // a multi-word correct answer still wins below.
  if (g[key] && !arg) {
    const item = g[key];
    const prompt = item.e ? `${item.e}\nGuess the title/phrase!` : item.q;
    return R(`${icon} *${label.toUpperCase()}* already live (${Math.max(0, Math.ceil((90000 - (now - item.at)) / 1000))}s left)\n${prompt}\nAnswer: .${label} <answer> · hint: .${label} hint · reroll: .${label} new`);
  }
  if (/^(hint|new) /.test(arg) && !(g[key] && g[key].a.some(a => norm(a) === arg)))
    return R(`Extra words after "${arg.split(' ')[0]}" — nothing changed. Usage: .${label} [answer|hint|new]`);
  if (!g[key] && arg && arg !== 'new')
    return R(`No live ${label} round — nothing changed. Start one: .${label}`);
  if (!g[key] || arg === 'new') {
    const item = drawFromPool(ctx.peace, `${key}:${ctx.chat}`, bank);
    g[key] = { ...item, at: now };
    const prompt = item.e ? `${item.e}\nGuess the title/phrase!` : item.q;
    return R(`${icon} *${label.toUpperCase()}* (90s, faster = bigger prize)\n${prompt}\nAnswer: .${label} <answer> · hint: .${label} hint`);
  }
  if (arg === 'hint') return R(`💡 Hint: ${g[key].hint}`);
  if (g[key].a.some(a => norm(a) === arg)) {
    const elapsed = now - g[key].at, ans = g[key].a[0];
    const pay = computeSpeedPrize(elapsed, 90000, Math.round(prize * 0.4), prize);
    delete g[key]; ctx.u.wallet += pay; recordGame(ctx.u, 'win', pay);
    return R(`🎉 Correct! *${ans}* in ${Math.round(elapsed / 1000)}s → +${fmt(pay)}! Wallet ${fmt(ctx.u.wallet)}`);
  }
  return R(`❌ Not it. ${Math.max(0, Math.ceil((90000 - (now - g[key].at)) / 1000))}s left · hint: .${label} hint`);
};
cmd('riddle', 'Timed riddle: hint + speed-scaled cash', timedQuiz('riddle', RIDDLE_BANK, 'riddle', '🧩', 25000),
  { usage: '.riddle [answer|hint]' });
cmd('emojiguess', 'Guess the movie/anime/phrase from emojis', timedQuiz('emoji', EMOJI_BANK, 'emojiguess', '🎬', 25000),
  { usage: '.emojiguess [answer|hint]', aliases: ['emojiquiz'] });

// ── Connect 4 PvP ────────────────────────────────────────────────────────
const c4Board = b => b.map(row => row.map(c => c === 'R' ? '🔴' : c === 'Y' ? '🟡' : '⚪').join('')).join('\n') + '\n1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣';
function c4Win(b, p) {
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) {
    if (b[r][c] !== p) continue;
    for (const [dr, dc] of [[0,1],[1,0],[1,1],[1,-1]]) {
      let n = 1;
      while (n < 4 && b[r + dr * n]?.[c + dc * n] === p) n++;
      if (n === 4) return true;
    }
  }
  return false;
}
cmd('connect4', 'Connect 4 PvP: .connect4 @user [bet], drop with .connect4 <1-7>', ctx => {
  const g = games(ctx), arg = (ctx.args[0] || '').toLowerCase();
  const target = ctx.mentions[0];
  if (target && ctx.botJid && target === ctx.botJid)
    return R('🔴 Peace itself cannot accept a PvP challenge — nothing challenged, no escrow moved. PvP: .connect4 @user [bet]');
  if (target && target !== ctx.from) {
    if (!pvpOperative(ctx, target))
      return R('🔴 They have no account here yet — never played, so nothing was challenged and no escrow moved. Their own first command creates their account. PvP: .connect4 @user [bet]');
    const rest = ctx.args.filter(a => !a.startsWith('@'));
    if (rest.length > 1 || (rest[0] && !/^\d+$/.test(rest[0])))
      return R(`Extra word "${rest.find(a => !/^\d+$/.test(a)) || rest[1]}" — nothing changed. Usage: .connect4 @user [bet]`);
    const bet = Math.max(0, parseInt(rest[0]) || 0);
    if (bet > ctx.u.wallet) return R(`Bet ${fmt(bet)} exceeds wallet ${fmt(ctx.u.wallet)}.`);
    // Escrow law: a standing game is never overwritten — a live pot
    // would vanish. Only the challenger may replace their own
    // pending (unescrowed) challenge.
    const standing = g.c4;
    if (standing && !(standing.state === 'pending' && standing.red === ctx.from))
      return R(`🔴 A Connect 4 game is already ${standing.state}${standing.state === 'live' && standing.bet ? ` with ${fmt(standing.bet * 2)} pot escrowed` : ''} — nothing challenged, pot untouched. ${standing.state === 'live' ? 'Players exit with .connect4 resign (forfeits the pot).' : 'Challenger cancels with .connect4 cancel, opponent answers .connect4 accept|decline.'}`);
    g.c4 = { red: ctx.from, yellow: target, bet, state: 'pending',
      board: Array.from({ length: 6 }, () => Array(7).fill('')), turn: ctx.from };
    return R(`🔴 *CONNECT 4 challenge!* @${target.split('@')[0]} — ${ctx.u.name} challenges you${bet ? ` for ${fmt(bet)} (escrow on accept)` : ''}.\nAccept: .connect4 accept · Decline: .connect4 decline`,
      { mentions: [target] });
  }
  const m = g.c4;
  if (!m) return R(arg === 'cancel' || arg === 'resign'
    ? '🔴 No Connect 4 game standing — nothing changed, no escrow moved.'
    : 'Usage: .connect4 @user [bet]');
  if (ctx.args.length > 1)
    return R(`Extra word "${ctx.args[1]}" — nothing changed. Usage: .connect4 accept|decline|<1-7>`);
  if (arg === 'decline' && ctx.from === m.yellow) { delete g.c4; return R('🟡 Challenge declined.'); }
  if (arg === 'cancel' || arg === 'resign') {
    if (ctx.from !== m.red && ctx.from !== m.yellow)
      return R('🔴 That Connect 4 game is not yours to exit — nothing changed, pot untouched.');
    if (m.state === 'pending') { delete g.c4;
      return R(ctx.from === m.red ? '🔴 Challenge cancelled — no escrow had moved.' : '🟡 Challenge declined.'); }
    if (arg === 'cancel')
      return R('🔴 A live game cannot be cancelled — .connect4 resign forfeits the pot to your opponent. Nothing changed.');
    const winnerJid = ctx.from === m.red ? m.yellow : m.red;
    const winner = pvpOperative(ctx, winnerJid); m.bet = pvpBetOf(m.bet);
    if (!winner) { delete g.c4;
      return R('🔴🟡 Game void — your opponent has no account here, nothing was paid.'); }
    winner.wallet += m.bet * 2;
    recordGame(winner, 'win', m.bet); recordGame(ctx.u, 'loss', -m.bet);
    delete g.c4;
    return R(`🔴🟡 ${ctx.u.name} resigns — @${winnerJid.split('@')[0]} takes the pot${m.bet ? ` ${fmt(m.bet * 2)}` : ''}.`,
      { mentions: [winnerJid] });
  }
  if (arg === 'accept' && ctx.from === m.yellow && m.state === 'pending') {
    const red = pvpOperative(ctx, m.red); m.bet = pvpBetOf(m.bet);
    if (!red) { delete g.c4; return R('🔴 Challenge void — the challenger has no account here, nothing was escrowed.'); }
    if (m.bet && (red.wallet < m.bet || ctx.u.wallet < m.bet)) { delete g.c4; return R('💸 Someone cannot cover the bet. Challenge void.'); }
    red.wallet -= m.bet; ctx.u.wallet -= m.bet; m.state = 'live';
    return R(`🔴🟡 *CONNECT 4 LIVE*${m.bet ? ` · pot ${fmt(m.bet * 2)} escrowed` : ''}\n${c4Board(m.board)}\n@${m.red.split('@')[0]} (🔴) drops first: .connect4 <1-7>`,
      { mentions: [m.red, m.yellow] });
  }
  if (m.state !== 'live') return R('Waiting for accept: .connect4 accept');
  if (ctx.from !== m.turn) return R(`⏳ Not your turn — @${m.turn.split('@')[0]} drops next.`, { mentions: [m.turn] });
  const col = parseInt(arg) - 1;
  if (!(col >= 0 && col < 7)) return R(`Pick a column 1-7:\n${c4Board(m.board)}`);
  let row = -1;
  for (let r = 5; r >= 0; r--) if (!m.board[r][col]) { row = r; break; }
  if (row < 0) return R(`Column ${col + 1} is full:\n${c4Board(m.board)}`);
  const piece = ctx.from === m.red ? 'R' : 'Y';
  m.board[row][col] = piece;
  const board = c4Board(m.board);
  if (c4Win(m.board, piece)) {
    const loser = pvpOperative(ctx, ctx.from === m.red ? m.yellow : m.red);
    m.bet = pvpBetOf(m.bet);
    ctx.u.wallet += m.bet * 2;
    recordGame(ctx.u, 'win', m.bet); if (loser) recordGame(loser, 'loss', -m.bet);
    delete g.c4;
    return R(`${board}\n🏆 *CONNECT FOUR!* ${ctx.u.name} wins${m.bet ? ` ${fmt(m.bet * 2)}` : ''}!`);
  }
  if (m.board.every(r => r.every(Boolean))) {
    m.bet = pvpBetOf(m.bet);
    for (const id of [m.red, m.yellow]) {
      const u = id === ctx.from ? ctx.u : pvpOperative(ctx, id);
      if (u) { u.wallet += m.bet; recordGame(u, 'draw'); }
    }
    delete g.c4;
    return R(`${board}\n🤝 Board full — draw, bets refunded.`);
  }
  m.turn = ctx.from === m.red ? m.yellow : m.red;
  return R(`${board}\n@${m.turn.split('@')[0]} (${m.turn === m.red ? '🔴' : '🟡'}) — .connect4 <1-7>`, { mentions: [m.turn] });
}, { usage: '.connect4 @user [bet] | accept | <1-7>', aliases: ['c4'] });

// ── Hot potato ───────────────────────────────────────────────────────────
cmd('hotpotato', 'Hot potato: join, start, pass before it blows', ctx => {
  const g = games(ctx), arg = (ctx.args[0] || '').toLowerCase();
  const settle = hp => {
    const holder = hp.holder === ctx.from ? ctx.u : pvpOperative(ctx, hp.holder);
    const survivors = [...new Set(hp.players)].filter(p => p !== hp.holder
      && (p === ctx.from || pvpOperative(ctx, p)));
    const prize = 5000;
    for (const p of survivors) {
      const u = p === ctx.from ? ctx.u : pvpOperative(ctx, p);
      u.wallet += prize; recordGame(u, 'win', prize);
    }
    if (holder) recordGame(holder, 'loss');
    delete g.hotpotato;
    return R(`💥🥔 *BOOM!* The potato exploded on @${hp.holder.split('@')[0]}!\nSurvivors +${fmt(prize)} each: ${survivors.map(p => '@' + p.split('@')[0]).join(' ') || 'none'}`,
      { mentions: hp.players });
  };
  if (arg && !['join', 'start', 'pass', 'status'].includes(arg))
    return R(`Extra word "${ctx.args[0]}" — nothing changed. Usage: .hotpotato join|start|pass @user|status`);
  if ((['join', 'start', 'status'].includes(arg) && ctx.args.length > 1) ||
      (arg === 'pass' && ctx.args.filter(a => !a.startsWith('@')).length > 1))
    return R(`Extra word "${ctx.args[1]}" — nothing changed. Usage: .hotpotato join|start|pass @user|status`);
  if (g.hotpotato?.state === 'live' && Date.now() >= g.hotpotato.expiresAt && arg !== 'join') return settle(g.hotpotato);
  if (arg === 'join') {
    g.hotpotato ??= { players: [], state: 'lobby' };
    if (g.hotpotato.state !== 'lobby') return R('🥔 Game already live — wait for the boom.');
    if (!g.hotpotato.players.includes(ctx.from)) g.hotpotato.players.push(ctx.from);
    return R(`🥔 ${ctx.u.name} joined (${g.hotpotato.players.length} players). Join: .hotpotato join · Start: .hotpotato start`);
  }
  if (arg === 'start') {
    const hp = g.hotpotato;
    if (!hp || hp.players.length < 2) return R('🥔 Need 2+ players: .hotpotato join');
    hp.state = 'live';
    hp.holder = hp.players[Math.floor(ctx.peace.rng() * hp.players.length)];
    hp.expiresAt = Date.now() + (30000 + Math.floor(ctx.peace.rng() * 60000)); // hidden 30-90s fuse
    return R(`🥔🔥 *HOT POTATO LIVE!* Holder: @${hp.holder.split('@')[0]} — pass it fast: .hotpotato pass @user\nFuse is hidden (30-90s). Whoever holds it at boom loses, survivors +${fmt(5000)}.`,
      { mentions: hp.players });
  }
  if (arg === 'pass') {
    const hp = g.hotpotato;
    if (!hp || hp.state !== 'live') return R('No live potato. .hotpotato join');
    if (ctx.from !== hp.holder) return R(`🥔 You don't hold it — @${hp.holder.split('@')[0]} does.`, { mentions: [hp.holder] });
    const target = ctx.mentions[0];
    if (!target || !hp.players.includes(target) || target === ctx.from)
      return R('Pass to a player in the game: .hotpotato pass @user');
    hp.holder = target;
    return R(`🥔💨 Passed to @${target.split('@')[0]}! Tick… tock…`, { mentions: [target] });
  }
  const hp = g.hotpotato;
  if (!hp) return R('🥔 *HOT POTATO*\nJoin: .hotpotato join (2+ players) · Start: .hotpotato start · Pass: .hotpotato pass @user');
  if (hp.state === 'lobby') return R(`🥔 Lobby: ${hp.players.length} player(s). Join: .hotpotato join · Start: .hotpotato start`);
  return R(`🥔🔥 Holder: @${hp.holder.split('@')[0]} — fuse burning…`, { mentions: [hp.holder] });
}, { usage: '.hotpotato join|start|pass @user|status', aliases: ['potato'] });

export const FUN_COMMANDS = C;
export { wordleFeedback, c4Win };
