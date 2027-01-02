// Fun & Games bundle: PvP stats + wordle/riddle/connect4/emojiguess/
// hotpotato. State per chat in db.games, rotating banks from gamepools
// (shuffled-bag, no back-to-back repeats). Wagers escrowed, never minted.
import { rankCompare } from './coherence.js';
import { existingOperative } from './geography.js';
import { drawFromPool, WORDLE_WORDS, RIDDLE_BANK, EMOJI_BANK, recordGame, computeSpeedPrize } from './gamepools.js';
import { doorReply } from './corepack.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
// Scene-delta41: settle receipts ride buttons only (no list) so
// deed narration is never skipped; walls carry commit doors +
// select-and-apply quick-menu via doorReply.
const settleReply = (text, doors, title) => {
  const out = doorReply(text, doors, title); delete out.list; return out; };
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
  // Prize ladder exact: try 1 pays ₦30,000, each extra try
  // −₦4,000, try 6 still pays ₦10,000. No stake.
  const prizeAt = triesUsed => 30000 - triesUsed * 4000;
  const live = g.wordle && typeof g.wordle === 'object'
    && typeof g.wordle.word === 'string' && Array.isArray(g.wordle.tries)
    ? g.wordle : null;
  const openers = ['crane', 'slate', 'audio']
    .filter(w => !live?.tries.includes(w))
    .map(w => ({ label: `🟩 Guess ${w.toUpperCase()}`, id: `.wordle ${w}`,
      why: `Opener — land it first try for ${fmt(prizeAt(live?.tries.length || 0))}` }));
  const newDoor = { label: '🟩 New round', id: '.wordle new',
    why: live ? `Abandons this board (${fmt(prizeAt(live.tries.length))} waiting)` : 'Fresh word, ₦30,000 on try 1' };
  const boardOf = () => live.tries.length
    ? live.tries.map(t => `${wordleFeedback(t, live.word)} ${t.toUpperCase()}`).join('\n') + '\n' : '';
  if (ctx.args.length > 1)
    return doorReply(`Extra word "${ctx.args[1]}" — nothing changed${live ? `, board still live (${6 - live.tries.length} tries left, ${fmt(prizeAt(live.tries.length))} waiting)` : ''}. Usage: .wordle [new|<5-letter word>]`,
      live ? openers : [newDoor], '🟩 Wordle doors');
  if (!live && arg && arg !== 'new')
    return doorReply(`⚠️ No live Wordle — "${arg.slice(0, 40)}" is not a guess yet, nothing changed. Start a board: 5 letters, 6 tries, ${fmt(30000)} on try 1 down to ${fmt(10000)} on try 6, no stake.`,
      [newDoor], '🟩 Wordle doors');
  if (!live || arg === 'new') {
    const abandoned = live && arg === 'new'
      ? `Previous board abandoned — the word was *${live.word.toUpperCase()}*, ${fmt(prizeAt(live.tries.length))} left on the table.\n` : '';
    g.wordle = { word: drawFromPool(ctx.peace, `wordle:${ctx.chat}`, WORDLE_WORDS), tries: [] };
    return doorReply(`${abandoned}🟩 *WORDLE* — 5 letters, 6 tries, no stake. Prize ladder: ${fmt(30000)} on try 1, −${fmt(4000)} a try, ${fmt(10000)} on try 6. 🟩 right spot · 🟨 wrong spot · ⬛ absent\nGuess: .wordle <word> or tap an opener:`,
      openers, '🟩 Wordle opener doors');
  }
  // Bare while live re-shows the board — it used to hit the
  // flat usage wall and hide tries/prize state.
  if (!arg)
    return doorReply(`🟩 *WORDLE* still live — ${6 - live.tries.length} tries left, land it next try for ${fmt(prizeAt(live.tries.length))} (ladder ${fmt(30000)}→${fmt(10000)}, no stake).\n${boardOf()}Guess: .wordle <5-letter word>`,
      openers, '🟩 Wordle doors');
  if (!/^[a-z]{5}$/.test(arg))
    return doorReply(`⚠️ "${arg.slice(0, 40)}" is not a 5-letter word — no try spent. ${6 - live.tries.length} tries left, ${fmt(prizeAt(live.tries.length))} waiting on the next guess.\n${boardOf()}Usage: .wordle <5-letter word>`,
      openers, '🟩 Wordle doors');
  live.tries.push(arg);
  const fb = wordleFeedback(arg, live.word);
  const board = boardOf().trimEnd();
  const settleDoors = [
    { label: '🟩 New round', id: '.wordle new', why: 'Fresh word, ₦30,000 on try 1' },
    { label: '🧩 Riddle', id: '.riddle', why: 'Win up to ₦25,000, no stake' },
    { label: '🎮 Game stats', id: '.gamestats', why: 'Record, streaks, earnings' }];
  if (arg === live.word) {
    const tries = live.tries.length;
    const prize = prizeAt(tries - 1);
    delete g.wordle; ctx.u.wallet += prize; recordGame(ctx.u, 'win', prize);
    return settleReply(`${board}\n🎉 *${arg.toUpperCase()}* in ${tries} — +${fmt(prize)}! Wallet ${fmt(ctx.u.wallet)}\nRun it back:`,
      settleDoors, '🟩 Wordle doors');
  }
  if (live.tries.length >= 6) {
    const w = live.word; delete g.wordle; recordGame(ctx.u, 'loss');
    return settleReply(`${board}\n💀 Out of tries. Word was *${w.toUpperCase()}* — ${fmt(10000)} unclaimed, no stake lost, wallet ${fmt(ctx.u.wallet)}.\nRun it back:`,
      settleDoors, '🟩 Wordle doors');
  }
  const left = 6 - live.tries.length;
  return doorReply(`${fb} ${arg.toUpperCase()}\n${board}\nTries left: ${left} — land it next try for ${fmt(prizeAt(live.tries.length))}.`,
    openers.filter(d => d.id !== `.wordle ${arg}`), '🟩 Wordle doors');
}, { usage: '.wordle [new|<word>]' });

const timedQuiz = (key, bank, label, icon, prize) => ctx => {
  const g = games(ctx), arg = norm(ctx.arg);
  const now = Date.now();
  // Prize exact: ₦25,000 instant, decaying over 90s to the
  // ₦10,000 floor — every wall names what is waiting now.
  const floor = Math.round(prize * 0.4);
  const waiting = item => computeSpeedPrize(now - item.at, 90000, floor, prize);
  const secsLeft = item => Math.max(0, Math.ceil((90000 - (now - item.at)) / 1000));
  const hintDoor = { label: '💡 Hint (free)', id: `.${label} hint`,
    why: 'No cost — prize keeps decaying while you think' };
  const newDoor = { label: `${icon} New round`, id: `.${label} new`,
    why: `Reroll — abandons this round, fresh ${fmt(prize)} clock` };
  const startDoor = { label: `${icon} Start ${label}`, id: `.${label}`,
    why: `Win ${fmt(floor)}–${fmt(prize)} in 90s, no stake` };
  if (g[key] && now - g[key].at > 90000) {
    const old = g[key]; delete g[key];
    if (!arg || arg === 'new') { /* fall through to new round below */ }
    else return doorReply(`⌛ Time's up! Answer was *${old.a[0]}* — ${fmt(floor)} floor prize unclaimed, no stake lost, wallet ${fmt(ctx.u.wallet)}. Start another:`,
      [startDoor], `${icon} ${label} doors`);
  }
  // Bare while live re-shows the round — it used to silently reroll
  // it (new question, timer reset). hint/new take no extra words;
  // a multi-word correct answer still wins below.
  if (g[key] && !arg) {
    const item = g[key];
    const prompt = item.e ? `${item.e}\nGuess the title/phrase!` : item.q;
    return doorReply(`${icon} *${label.toUpperCase()}* already live — ${secsLeft(item)}s left, ${fmt(waiting(item))} waiting now (decays ${fmt(prize)}→${fmt(floor)} over 90s, no stake).\n${prompt}\nAnswer: .${label} <answer>`,
      [hintDoor, newDoor], `${icon} ${label} doors`);
  }
  if (/^(hint|new) /.test(arg) && !(g[key] && g[key].a.some(a => norm(a) === arg)))
    return doorReply(`Extra words after "${arg.split(' ')[0]}" — nothing changed${g[key] ? `, round still live (${secsLeft(g[key])}s left, ${fmt(waiting(g[key]))} waiting)` : ''}. Usage: .${label} [answer|hint|new]`,
      g[key] ? [hintDoor, newDoor] : [startDoor], `${icon} ${label} doors`);
  if (!g[key] && arg && arg !== 'new')
    return doorReply(`No live ${label} round — nothing changed, "${arg.slice(0, 40)}" answered nothing. Start one: win ${fmt(floor)}–${fmt(prize)} in 90s, faster = bigger, no stake.`,
      [startDoor], `${icon} ${label} doors`);
  if (!g[key] || arg === 'new') {
    const abandoned = g[key] && arg === 'new'
      ? `Previous round abandoned — answer was *${g[key].a[0]}*, ${fmt(waiting(g[key]))} left on the table.\n` : '';
    const item = drawFromPool(ctx.peace, `${key}:${ctx.chat}`, bank);
    g[key] = { ...item, at: now };
    const prompt = item.e ? `${item.e}\nGuess the title/phrase!` : item.q;
    return doorReply(`${abandoned}${icon} *${label.toUpperCase()}* — 90s on the clock, ${fmt(prize)} instant decaying to the ${fmt(floor)} floor, no stake.\n${prompt}\nAnswer: .${label} <answer>`,
      [hintDoor, newDoor], `${icon} ${label} doors`);
  }
  if (arg === 'hint')
    return doorReply(`💡 Hint: ${g[key].hint}\nHint is free — no cost, but the clock runs: ${secsLeft(g[key])}s left, ${fmt(waiting(g[key]))} waiting now. Answer: .${label} <answer>`,
      [newDoor], `${icon} ${label} doors`);
  if (g[key].a.some(a => norm(a) === arg)) {
    const elapsed = now - g[key].at, ans = g[key].a[0];
    const pay = computeSpeedPrize(elapsed, 90000, floor, prize);
    delete g[key]; ctx.u.wallet += pay; recordGame(ctx.u, 'win', pay);
    return settleReply(`🎉 Correct! *${ans}* in ${Math.round(elapsed / 1000)}s → +${fmt(pay)}! Wallet ${fmt(ctx.u.wallet)}\nNext:`,
      [{ label: `${icon} Next ${label}`, id: `.${label}`, why: `Win another ${fmt(floor)}–${fmt(prize)}` },
       { label: '🟩 Wordle', id: '.wordle', why: 'Win ₦10,000–₦30,000, no stake' },
       { label: '🎮 Game stats', id: '.gamestats', why: 'Record, streaks, earnings' }],
      `${icon} ${label} doors`);
  }
  return doorReply(`❌ Not it — round still live, ${secsLeft(g[key])}s left, ${fmt(waiting(g[key]))} waiting now (floor ${fmt(floor)}). Answer: .${label} <answer>`,
    [hintDoor, newDoor], `${icon} ${label} doors`);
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
  // Every open column is a commit door (button + select row),
  // not cap-3: columns 4-7 tappable or the board is half-dead.
  const colReply = (text, m, extra = {}) => {
    const doors = [1, 2, 3, 4, 5, 6, 7]
      .filter(c => !m.board[0][c - 1])
      .map(c => ({ label: `🔴🟡 Column ${c}`, id: `.connect4 ${c}`,
        why: `Drop in column ${c} now` }));
    return { text, buttons: doors, exactButtons: true, ...extra,
      list: { title: '🔴🟡 Connect 4 move — applied at once', sections: [
        { title: 'Select — applied at once', rows: doors.map(d =>
          ({ id: d.id, title: d.label, description: d.why })) }] } }; };
  const earnDoors = [
    { label: '🎁 Claim daily', id: '.daily', why: 'Refill toward the stake' },
    { label: '🧑‍💼 Work a shift', id: '.work', why: 'Wages toward the stake' }];
  if (target && ctx.botJid && target === ctx.botJid)
    return doorReply(`🔴 Peace itself cannot accept a PvP challenge — nothing challenged, no escrow moved, wallet ${fmt(ctx.u.wallet)}. Challenge a player: .connect4 @user [bet]`,
      [{ label: '🏆 Top gamers', id: '.topgames', why: 'Who to challenge next' }],
      '🔴 Connect 4 doors');
  if (target && target !== ctx.from) {
    if (!pvpOperative(ctx, target))
      return doorReply(`🔴 They have no account here yet — never played, so nothing was challenged and no escrow moved, wallet ${fmt(ctx.u.wallet)}. Their own first command creates their account. Challenge a player: .connect4 @user [bet]`,
        [{ label: '🏆 Top gamers', id: '.topgames', why: 'Who to challenge next' }],
        '🔴 Connect 4 doors');
    const rest = ctx.args.filter(a => !a.startsWith('@'));
    if (rest.length > 1 || (rest[0] && !/^\d+$/.test(rest[0])))
      return doorReply(`Extra word "${rest.find(a => !/^\d+$/.test(a)) || rest[1]}" — nothing changed, no escrow moved, wallet ${fmt(ctx.u.wallet)}. Usage: .connect4 @user [bet]`,
        [{ label: '🔴 Challenge for pride', id: `.connect4 @${target.split('@')[0]}`,
           why: 'No stake, board still counts' }],
        '🔴 Connect 4 doors');
    const bet = Math.max(0, parseInt(rest[0]) || 0);
    if (bet > ctx.u.wallet)
      return doorReply(`🔴 Bet ${fmt(bet)} exceeds wallet ${fmt(ctx.u.wallet)} — ${fmt(bet - ctx.u.wallet)} short, nothing challenged, no escrow moved. Earn the gap or challenge for what you hold:`,
        [{ label: `🔴 Challenge ${fmt(ctx.u.wallet)}`, id: `.connect4 @${target.split('@')[0]} ${Math.floor(ctx.u.wallet)}`,
           why: 'All-in challenge that works now' },
         { label: '🔴 Challenge for pride', id: `.connect4 @${target.split('@')[0]}`,
           why: 'No stake, board still counts' }, ...earnDoors].slice(0, 3),
        '🔴 Connect 4 doors');
    // Escrow law: a standing game is never overwritten — a live pot
    // would vanish. Only the challenger may replace their own
    // pending (unescrowed) challenge.
    const standing = g.c4;
    if (standing && !(standing.state === 'pending' && standing.red === ctx.from))
      return doorReply(`🔴 A Connect 4 game is already ${standing.state}${standing.state === 'live' && standing.bet ? ` with ${fmt(standing.bet * 2)} pot escrowed` : ''} — nothing challenged, pot untouched, your wallet ${fmt(ctx.u.wallet)}. ${standing.state === 'live' ? 'Players exit with .connect4 resign (forfeits the pot).' : 'Challenger cancels, opponent answers:'}`,
        standing.state === 'live' ?
        [{ label: '🎮 Game stats', id: '.gamestats', why: 'Record while the board stands' }] :
        [{ label: '🟡 Accept challenge', id: '.connect4 accept', why: 'Escrow moves, board goes live' },
         { label: '🚪 Decline', id: '.connect4 decline', why: 'No escrow moves' }],
        '🔴 Connect 4 doors');
    g.c4 = { red: ctx.from, yellow: target, bet, state: 'pending',
      board: Array.from({ length: 6 }, () => Array(7).fill('')), turn: ctx.from };
    const out = doorReply(`🔴 *CONNECT 4 challenge!* @${target.split('@')[0]} — ${ctx.u.name} challenges you${bet ? ` for ${fmt(bet)} a side: pot ${fmt(bet * 2)}, winner profit +${fmt(bet)}, escrow on accept (challenger wallet ${fmt(ctx.u.wallet - bet)} left after)` : ' for pride, no stake'}. Answer:`,
      [{ label: '🟡 Accept challenge', id: '.connect4 accept',
         why: bet ? `Escrow ${fmt(bet)}, pot ${fmt(bet * 2)}` : 'Board goes live, no stake' },
       { label: '🚪 Decline', id: '.connect4 decline', why: 'No escrow moves' }],
      '🔴 Connect 4 answer doors');
    out.mentions = [target]; return out;
  }
  const m = g.c4;
  const lobbyDoors = [
    { label: '🎮 Game stats', id: '.gamestats', why: 'Record, streaks, earnings' },
    { label: '🏆 Top gamers', id: '.topgames', why: 'Who to challenge next' }];
  if (!m) return doorReply(arg === 'cancel' || arg === 'resign'
    ? `🔴 No Connect 4 game standing — nothing changed, no escrow moved, wallet ${fmt(ctx.u.wallet)}. Challenge: .connect4 @user [bet]`
    : `🔴 *CONNECT 4* — challenge a player: .connect4 @user [bet]. Bet escrows on accept, pot is double the bet, winner profit equals the bet; no bet plays for pride. Your wallet ${fmt(ctx.u.wallet)}.`,
    lobbyDoors, '🔴 Connect 4 doors');
  if (ctx.args.length > 1)
    return doorReply(`Extra word "${ctx.args[1]}" — nothing changed, game still ${m.state}${m.bet ? `, ${fmt(m.bet * 2)} pot` : ''}. Usage: .connect4 accept|decline|<1-7>`,
      m.state === 'pending' && ctx.from === m.yellow
        ? [{ label: '🟡 Accept challenge', id: '.connect4 accept', why: 'Escrow moves, board goes live' },
           { label: '🚪 Decline', id: '.connect4 decline', why: 'No escrow moves' }]
        : lobbyDoors, '🔴 Connect 4 doors');
  if (arg === 'decline' && ctx.from === m.yellow) { const bet = pvpBetOf(m.bet); delete g.c4;
    return settleReply(`🟡 Challenge declined. No escrow had moved${bet ? ` — the ${fmt(bet)} a side never left either wallet` : ''}, your wallet ${fmt(ctx.u.wallet)} untouched.`,
      lobbyDoors, '🔴 Connect 4 doors'); }
  if (arg === 'cancel' || arg === 'resign') {
    if (ctx.from !== m.red && ctx.from !== m.yellow)
      return doorReply(`🔴 That Connect 4 game is not yours to exit — nothing changed, ${m.bet ? `${fmt(pvpBetOf(m.bet) * 2)} pot` : 'board'} untouched.`,
        lobbyDoors, '🔴 Connect 4 doors');
    if (m.state === 'pending') { const bet = pvpBetOf(m.bet); delete g.c4;
      return settleReply(ctx.from === m.red
        ? `🔴 Challenge cancelled — no escrow had moved${bet ? `, the ${fmt(bet)} a side never left either wallet` : ''}, your wallet ${fmt(ctx.u.wallet)} untouched.`
        : `🟡 Challenge declined. No escrow had moved${bet ? ` — the ${fmt(bet)} a side never left either wallet` : ''}, your wallet ${fmt(ctx.u.wallet)} untouched.`,
        lobbyDoors, '🔴 Connect 4 doors'); }
    if (arg === 'cancel')
      return colReply(`🔴 A live game cannot be cancelled — .connect4 resign forfeits ${m.bet ? `the ${fmt(pvpBetOf(m.bet) * 2)} pot` : 'the board'} to your opponent. Nothing changed.\n${c4Board(m.board)}\n@${m.turn.split('@')[0]} to drop:`, m, { mentions: [m.turn] });
    const winnerJid = ctx.from === m.red ? m.yellow : m.red;
    const winner = pvpOperative(ctx, winnerJid); m.bet = pvpBetOf(m.bet);
    if (!winner) { delete g.c4;
      return settleReply(`🔴🟡 Game void — your opponent has no account here, nothing was paid, your wallet ${fmt(ctx.u.wallet)}.`,
        lobbyDoors, '🔴 Connect 4 doors'); }
    winner.wallet += m.bet * 2;
    recordGame(winner, 'win', m.bet); recordGame(ctx.u, 'loss', -m.bet);
    delete g.c4;
    const out = settleReply(`🔴🟡 ${ctx.u.name} resigns — @${winnerJid.split('@')[0]} takes the pot${m.bet ? ` ${fmt(m.bet * 2)}, profit +${fmt(m.bet)}, wallet ${fmt(winner.wallet)} · your net -${fmt(m.bet)}, wallet ${fmt(ctx.u.wallet)}` : ', no stake moved'}.`,
      lobbyDoors, '🔴 Connect 4 doors');
    out.mentions = [winnerJid]; return out;
  }
  if (arg === 'accept' && ctx.from === m.yellow && m.state === 'pending') {
    const red = pvpOperative(ctx, m.red); m.bet = pvpBetOf(m.bet);
    if (!red) { delete g.c4;
      return settleReply(`🔴 Challenge void — the challenger has no account here, nothing was escrowed, your wallet ${fmt(ctx.u.wallet)} untouched.`,
        lobbyDoors, '🔴 Connect 4 doors'); }
    if (m.bet && (red.wallet < m.bet || ctx.u.wallet < m.bet)) {
      const short = red.wallet < m.bet
        ? { who: `@${m.red.split('@')[0]} (challenger)`, gap: m.bet - red.wallet, wallet: red.wallet }
        : { who: 'You', gap: m.bet - ctx.u.wallet, wallet: ctx.u.wallet };
      delete g.c4;
      return doorReply(`💸 ${short.who} cannot cover the ${fmt(m.bet)} bet — ${fmt(short.gap)} short (wallet ${fmt(short.wallet)}). Challenge void, no escrow moved, your wallet ${fmt(ctx.u.wallet)} untouched. Earn the gap or challenge for pride: .connect4 @user`,
        earnDoors, '🔴 Connect 4 doors'); }
    red.wallet -= m.bet; ctx.u.wallet -= m.bet; m.state = 'live';
    return colReply(`🔴🟡 *CONNECT 4 LIVE*${m.bet ? ` · pot ${fmt(m.bet * 2)} escrowed, winner profit +${fmt(m.bet)} · wallets left 🔴 ${fmt(red.wallet)} · 🟡 ${fmt(ctx.u.wallet)}` : ' · for pride, no stake'}\n${c4Board(m.board)}\n@${m.red.split('@')[0]} (🔴) drops first:`,
      m, { mentions: [m.red, m.yellow] });
  }
  if (m.state !== 'live')
    return doorReply(`🔴 Challenge pending — @${m.yellow.split('@')[0]} answers${m.bet ? `, ${fmt(pvpBetOf(m.bet))} a side escrows on accept, pot ${fmt(pvpBetOf(m.bet) * 2)}` : ', no stake'}. Nothing escrowed yet.`,
      ctx.from === m.yellow
        ? [{ label: '🟡 Accept challenge', id: '.connect4 accept', why: 'Escrow moves, board goes live' },
           { label: '🚪 Decline', id: '.connect4 decline', why: 'No escrow moves' }]
        : lobbyDoors, '🔴 Connect 4 doors');
  if (ctx.from !== m.turn)
    return colReply(`⏳ Not your turn — @${m.turn.split('@')[0]} (${m.turn === m.red ? '🔴' : '🟡'}) drops next${m.bet ? `, ${fmt(pvpBetOf(m.bet) * 2)} pot standing` : ''}.\n${c4Board(m.board)}`,
      m, { mentions: [m.turn] });
  const col = parseInt(arg) - 1;
  if (!(col >= 0 && col < 7))
    return colReply(`🔴 Pick a column 1-7 — no piece dropped, turn still yours${m.bet ? `, ${fmt(pvpBetOf(m.bet) * 2)} pot standing` : ''}:\n${c4Board(m.board)}`, m);
  let row = -1;
  for (let r = 5; r >= 0; r--) if (!m.board[r][col]) { row = r; break; }
  if (row < 0)
    return colReply(`🔴 Column ${col + 1} is full — no piece dropped, turn still yours. Open columns:\n${c4Board(m.board)}`, m);
  const piece = ctx.from === m.red ? 'R' : 'Y';
  m.board[row][col] = piece;
  const board = c4Board(m.board);
  if (c4Win(m.board, piece)) {
    const loser = pvpOperative(ctx, ctx.from === m.red ? m.yellow : m.red);
    m.bet = pvpBetOf(m.bet);
    ctx.u.wallet += m.bet * 2;
    recordGame(ctx.u, 'win', m.bet); if (loser) recordGame(loser, 'loss', -m.bet);
    delete g.c4;
    // Buttons-only settle (no list, no preset buttons) so deed
    // narration and the decorator column grid doors both ride
    // under the button cap.
    return R(`${board}\n🏆 *CONNECT FOUR!* ${ctx.u.name} wins${m.bet ? ` ${fmt(m.bet * 2)}! Pot paid, profit +${fmt(m.bet)}, wallet ${fmt(ctx.u.wallet)}${loser ? ` · ${loser.name} net -${fmt(m.bet)}, wallet ${fmt(loser.wallet)}` : ''}` : ' the pride, no stake moved'}! Rematch: .connect4 @user [bet]`);
  }
  if (m.board.every(r => r.every(Boolean))) {
    m.bet = pvpBetOf(m.bet);
    const landed = [];
    for (const id of [m.red, m.yellow]) {
      const u = id === ctx.from ? ctx.u : pvpOperative(ctx, id);
      if (u) { u.wallet += m.bet; recordGame(u, 'draw'); landed.push(`@${id.split('@')[0]} wallet ${fmt(u.wallet)}`); }
    }
    delete g.c4;
    return R(`${board}\n🤝 Board full — draw${m.bet ? `, ${fmt(m.bet)} refunded each · ${landed.join(' · ')}` : ', no stake moved'}. Rematch: .connect4 @user [bet]`);
  }
  m.turn = ctx.from === m.red ? m.yellow : m.red;
  return colReply(`${board}\n@${m.turn.split('@')[0]} (${m.turn === m.red ? '🔴' : '🟡'}) drops next${m.bet ? ` — ${fmt(pvpBetOf(m.bet) * 2)} pot standing` : ''}:`,
    m, { mentions: [m.turn] });
}, { usage: '.connect4 @user [bet] | accept | <1-7>', aliases: ['c4'] });

// ── Hot potato ───────────────────────────────────────────────────────────
cmd('hotpotato', 'Hot potato: join, start, pass before it blows', ctx => {
  const g = games(ctx), arg = (ctx.args[0] || '').toLowerCase();
  const prize = 5000;
  const joinDoor = { label: '🥔 Join lobby', id: '.hotpotato join',
    why: `Survivors win ${fmt(prize)} each at the boom` };
  const startDoor = { label: '🥔🔥 Start game', id: '.hotpotato start',
    why: 'Hidden 30-90s fuse, holder at boom loses' };
  const statusDoor = { label: '🥔 Status', id: '.hotpotato status',
    why: 'Who holds it, who survives' };
  // Pass doors commit to a named player in the game — never a
  // dead pass door for someone outside it.
  const passDoors = hp => [...new Set(hp.players)]
    .filter(p => p !== hp.holder)
    .map(p => ({ label: `🥔💨 Pass to @${p.split('@')[0]}`,
      id: `.hotpotato pass @${p.split('@')[0]}`,
      why: `They hold the fuse, you chase ${fmt(prize)}` }));
  const lobbyReply = (head, hp) => doorReply(
    `${head}\n🥔 Lobby: ${hp.players.length} player(s) — ${hp.players.map(p => '@' + p.split('@')[0]).join(' ') || 'none yet'}. ${hp.players.length < 2 ? `Need ${2 - hp.players.length} more player(s) before the fuse can light.` : `Ready: hidden 30-90s fuse, holder at boom loses, survivors +${fmt(prize)} each.`}`,
    hp.players.length < 2 ? [joinDoor] : [joinDoor, startDoor],
    '🥔 Hot potato doors');
  const settle = hp => {
    const holder = hp.holder === ctx.from ? ctx.u : pvpOperative(ctx, hp.holder);
    const survivors = [...new Set(hp.players)].filter(p => p !== hp.holder
      && (p === ctx.from || pvpOperative(ctx, p)));
    const landed = [];
    for (const p of survivors) {
      const u = p === ctx.from ? ctx.u : pvpOperative(ctx, p);
      u.wallet += prize; recordGame(u, 'win', prize);
      landed.push(`@${p.split('@')[0]} wallet ${fmt(u.wallet)}`);
    }
    if (holder) recordGame(holder, 'loss');
    delete g.hotpotato;
    const out = settleReply(`💥🥔 *BOOM!* The potato exploded on @${hp.holder.split('@')[0]} — holder loses, no stake taken.\nSurvivors +${fmt(prize)} each: ${survivors.map(p => '@' + p.split('@')[0]).join(' ') || 'none'}${landed.length ? `\n${landed.join(' · ')}` : ''}\nRun it back:`,
      [joinDoor, { label: '🎮 Game stats', id: '.gamestats', why: 'Record, streaks, earnings' }],
      '🥔 Hot potato doors');
    out.mentions = hp.players; return out;
  };
  if (arg && !['join', 'start', 'pass', 'status'].includes(arg))
    return doorReply(`Extra word "${ctx.args[0]}" — nothing changed. Usage: .hotpotato join|start|pass @user|status`,
      [joinDoor, statusDoor], '🥔 Hot potato doors');
  if ((['join', 'start', 'status'].includes(arg) && ctx.args.length > 1) ||
      (arg === 'pass' && ctx.args.filter(a => !a.startsWith('@')).length > 1))
    return doorReply(`Extra word "${ctx.args[1]}" — nothing changed. Usage: .hotpotato join|start|pass @user|status`,
      [joinDoor, statusDoor], '🥔 Hot potato doors');
  if (g.hotpotato?.state === 'live' && Date.now() >= g.hotpotato.expiresAt && arg !== 'join') return settle(g.hotpotato);
  if (arg === 'join') {
    g.hotpotato ??= { players: [], state: 'lobby' };
    if (g.hotpotato.state !== 'lobby') {
      const hp = g.hotpotato;
      const out = doorReply(`🥔 Game already live — @${hp.holder.split('@')[0]} holds it, fuse burning (hidden 30-90s), survivors +${fmt(prize)} each at the boom. You are not in this round; wait for the boom, then join.`,
        [statusDoor], '🥔 Hot potato doors');
      out.mentions = [hp.holder]; return out;
    }
    const already = g.hotpotato.players.includes(ctx.from);
    if (!already) g.hotpotato.players.push(ctx.from);
    return lobbyReply(already
      ? `🥔 ${ctx.u.name} is already in — no double seat taken.`
      : `🥔 ${ctx.u.name} joined the lobby.`, g.hotpotato);
  }
  if (arg === 'start') {
    const hp = g.hotpotato;
    if (!hp || hp.state !== 'lobby' || hp.players.length < 2) {
      if (hp?.state === 'live') {
        const out = doorReply(`🥔 Game already live — @${hp.holder.split('@')[0]} holds it, fuse burning, survivors +${fmt(prize)} each at the boom. Nothing restarted.`,
          [statusDoor], '🥔 Hot potato doors');
        out.mentions = [hp.holder]; return out;
      }
      return lobbyReply(`🥔 Cannot start yet — need 2+ players, ${hp?.players.length || 0} in the lobby.`,
        hp || { players: [] });
    }
    hp.state = 'live';
    hp.holder = hp.players[Math.floor(ctx.peace.rng() * hp.players.length)];
    hp.expiresAt = Date.now() + (30000 + Math.floor(ctx.peace.rng() * 60000)); // hidden 30-90s fuse
    const out = doorReply(`🥔🔥 *HOT POTATO LIVE!* Holder: @${hp.holder.split('@')[0]} — pass it fast: .hotpotato pass @user\nFuse is hidden (30-90s). Whoever holds it at boom loses, survivors +${fmt(prize)} each (${hp.players.length - 1} survivor(s) paid).`,
      passDoors(hp), '🥔 Hot potato pass doors');
    out.mentions = hp.players; return out;
  }
  if (arg === 'pass') {
    const hp = g.hotpotato;
    if (!hp || hp.state !== 'live')
      return doorReply(`🥔 No live potato — nothing passed. Open a lobby: 2+ players, hidden 30-90s fuse, survivors +${fmt(prize)} each.`,
        [joinDoor], '🥔 Hot potato doors');
    if (ctx.from !== hp.holder) {
      const out = doorReply(`🥔 You don't hold it — @${hp.holder.split('@')[0]} does, fuse burning, survivors +${fmt(prize)} each if it blows on them. Nothing passed.`,
        [statusDoor], '🥔 Hot potato doors');
      out.mentions = [hp.holder]; return out;
    }
    const target = ctx.mentions[0];
    if (!target || !hp.players.includes(target) || target === ctx.from) {
      const out = doorReply(`🥔 Pass to a player in the game — players standing: ${[...new Set(hp.players)].map(p => '@' + p.split('@')[0]).join(' ')}. You still hold it, fuse burning, survivors +${fmt(prize)} each at the boom.`,
        passDoors(hp), '🥔 Hot potato pass doors');
      out.mentions = hp.players; return out;
    }
    hp.holder = target;
    const out = doorReply(`🥔💨 Passed to @${target.split('@')[0]}! Tick… tock… fuse still hidden, survivors +${fmt(prize)} each if it blows on them.`,
      passDoors(hp), '🥔 Hot potato pass doors');
    out.mentions = [target]; return out;
  }
  const hp = g.hotpotato;
  if (!hp)
    return doorReply(`🥔 *HOT POTATO* — no lobby open. 2+ players join, hidden 30-90s fuse, holder at boom loses, survivors +${fmt(prize)} each, no stake.`,
      [joinDoor], '🥔 Hot potato doors');
  if (hp.state === 'lobby') return lobbyReply('🥔 *HOT POTATO* lobby open.', hp);
  const out = doorReply(`🥔🔥 Holder: @${hp.holder.split('@')[0]} — fuse burning (hidden 30-90s), ${[...new Set(hp.players)].length - 1} survivor(s) chase +${fmt(prize)} each. Players: ${[...new Set(hp.players)].map(p => '@' + p.split('@')[0]).join(' ')}`,
    passDoors(hp), '🥔 Hot potato pass doors');
  out.mentions = [hp.holder]; return out;
}, { usage: '.hotpotato join|start|pass @user|status', aliases: ['potato'] });

export const FUN_COMMANDS = C;
export { wordleFeedback, c4Win };
