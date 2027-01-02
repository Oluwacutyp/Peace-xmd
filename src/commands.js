// Peace-xmd XMD command registry — every entry is a real handler.
// Menu is generated from this registry + the economy registry, never hand-listed.
// Reply shape: {text, buttons, mentions, media:{type,url|buffer,caption,mimetype},
//               action:{type,...} | actions:[...]} — adapter executes actions.
import { parsePollArgs } from './pollv6.js';
import { jidList, modeOf } from './settings.js';
import { resolveFact } from './auditnext.js';
import { resolveFactTier } from './facttier.js';
import { createHash, randomUUID, randomBytes } from 'node:crypto';
import { aiDownReply, scrubEnvLeak, friendlyError } from './replyquality.js';
import { parseAdminBadge, readAdminBadge, recordAdminBadge, clearAdminBadge } from './adminbadge.js';
import { parseStatusReactCommand } from './statusreact.js';
import { JIANGHU_COMMANDS } from './jianghu.js';
import { LIVING_COMMANDS } from './livingworld.js';
import { WORK_COMMANDS } from './workloops.js';
import { NOVEL_LAZY_COMMANDS as NOVEL_COMMANDS } from './novellazy.js'; // lazy: 5.6MB module loads on first novel command
import { NOVELGAP_COMMANDS } from './novelgaps.js';
import { NOVELGAP2_COMMANDS } from './novelgaps2.js';
import { FEE_COMMANDS } from './feegaps.js';
import { XMD_COMMANDS } from './xmdgaps.js';
import { XMDALL_COMMANDS } from './xmdallgaps.js';
import { XMDALL2_COMMANDS } from './xmdallgaps2.js';
import { XLICON_COMMANDS } from './xlicongaps.js';
import { ANIME_COMMANDS, formatAnimeCard } from './anime.js';
import { CHANAUTO_COMMANDS } from './chanauto.js';
import { AIINTENT_COMMANDS, aiComplete } from './aiintent.js';
import { embodiedSystem, parseToolRequest, runSafeTool } from './embodied.js';
import {
  drawFromPool, HANG_WORDS, renderGallows, SCRAMBLE_CONFIG, scrambleWord,
  computeSpeedPrize, TRIVIA_BANK, TRUTH_BANK, DARE_BANK, WYR_BANK, FACTS_BANK,
  JOKES_BANK, PICKUP_BANK, ROAST_BANK, COMPLIMENT_BANK, EIGHTBALL_BANK,
  MATH_TIERS, generateMathQuestion,
} from './gamepools.js';
import { houseReply, parseProductArgs, productReply, productDoorLine } from './house.js';
import { ANTILINK_MODES, ANTILINK_MODE_DESC, antilinkMode, setAntilinkMode } from './groupguards.js';
import { bumpWarn, warnCount, clearWarn, warnLimitOf, ensureModQueue, reviewModEntry, boundedQueuePush, QUEUE_PER_USER, sanitizeNotes, NOTE_MAX, NOTE_KEY_MAX, NOTE_TEXT_MAX } from './defence.js';
import { FUN_COMMANDS } from './fungames.js';
import { recordGame } from './gamepools.js';
import { CORE_COMMANDS, TtlCache, doorReply } from './corepack.js';
import { REALM_COMMANDS } from './realms.js';
import { CAREER_COMMANDS } from './careers.js';
import { PULSE_COMMANDS } from './pulse.js';
import { USEFUL_COMMANDS } from './useful.js';
import { INVENT_COMMANDS } from './invent.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';
import { recordStreak } from './gamepools.js';
import { PACKS, packById, packsCard, userPackRemove, packUser,
  userPackListCard, searchStickers, STICKER_EVENTS } from './stickerpacks.js';
import { SMD_COMMANDS } from './smdpack.js';
import { SYNDICATE_COMMANDS } from './syndicate.js';
import { NUKE_COMMANDS } from './nuke.js';
import { GEO_COMMANDS, existingOperative } from './geography.js';
import { MEDIAVAULT_COMMANDS } from './mediavault.js';
import { ENCCOMMENT_COMMANDS } from './enccomment.js';
import { AURABANNER_COMMANDS } from './aurabanner.js';
import { ORISHA_COMMANDS } from './orisha.js';
import { VOICEWAVE_COMMANDS } from './voicewave.js';
import { DOCTHUMB_COMMANDS } from './docthumb.js';
import { GROUPFOCUS_COMMANDS, mintMoney } from './groupfocus.js';
import { resolveGroupTargets } from './grouptargets.js';
import { RELIABILITY_COMMANDS } from './reliability.js';
import { DISCOVERY_COMMANDS } from './discovery.js';
import { ECONOMY_COMMANDS } from './economy.js';
import { WORLDSIM_COMMANDS } from './worldsim.js';
import { BATCH5_COMMANDS } from './batch5.js';
import { OUTFIT_COMMANDS } from './outfit.js';
import { NATIVEFORM_COMMANDS } from './nativeform.js';
import { TRADING_COMMANDS, coinId, fmtUsd, SYM, exampleQty } from './tradingdesk.js';
import { JOBFORGE_COMMANDS } from './jobforge.js';
import { validateCommands, contractReport } from './contract.js';
import { cleanBizName } from './vcard.js';
import { parseFakeCallArgs } from './fakecall.js';
import { withPlaySlot } from './download.js';


const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const pick = (ctx, arr) => arr[Math.floor(ctx.peace.rng() * arr.length)];
const who = ctx => ctx.mentions[0] ? '@' + ctx.mentions[0].split('@')[0] : (ctx.arg || ctx.name || 'you');
const gset = ctx => (ctx.peace.db.groups[ctx.chat] ??= {});
const games = ctx => (ctx.peace.db.games[ctx.chat] ??= {});
// Scenedelta39: dice/ttt/trivia doors commit, state-aware.
const fmtN = n => '₦' + Math.round(Number.isFinite(Number(n)) ? Number(n) : 0).toLocaleString('en-NG');
// Settle receipts ride buttons only: the deed-narration
// wrapper skips list replies, and a win/loss must narrate.
const settleReply = (text, doors, title) => {
  const out = doorReply(text, doors, title); delete out.list; return out; };
const earnDoors = ctx => [
  { label: '🎁 Claim daily', id: '.daily', why: 'Refill toward the stake' },
  { label: '🧑‍💼 Work a shift', id: '.work', why: 'Wages toward the stake' },
  { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' }];
// UX38: PvP doors read existing operatives only. A challenge to a
// stranger locked escrow / blocked the standing game on someone who
// never played, and a legacy row naming Peace/a stranger seeded a
// fresh 100k wallet and paid it the pot/refund on settle.
const pvpOperative = (ctx, id) => (!id || (ctx.botJid && id === ctx.botJid))
  ? null : existingOperative(ctx.peace, id);
const pvpBetOf = v => (Number.isInteger(v) && v >= 0 && v <= 1e15 ? v : 0);
const pvpPay = (ctx, id, amt) => {
  const u = id === ctx.from ? ctx.u : pvpOperative(ctx, id);
  if (u && amt) u.wallet += amt;
  return u;
};

const apiCache = new TtlCache(60000, 60); // bounded for 256MB hosts // TTL + in-flight dedupe, free-deploy friendly
async function getJSON(ctx, url, opts) {
  if (opts?.method && opts.method !== 'GET') {
    const res = await ctx.peace.fetch(url, { signal: AbortSignal.timeout(15000), ...opts });
    if (!res.ok) throw new Error(`source returned ${res.status}`);
    return readBoundedJson(res, 2 * 1024 * 1024);
  }
  return apiCache.getOrFetch(url, async () => {
    const res = await ctx.peace.fetch(url, { signal: AbortSignal.timeout(15000), ...opts });
    if (!res.ok) throw new Error(`source returned ${res.status}`);
    return readBoundedJson(res, 2 * 1024 * 1024);
  });
}
const guarded = fn => async ctx => {
  try { return await fn(ctx); }
  catch (e) { return R(friendlyError(e)); }
};
const media = (type, url, caption) => R(caption || '', { media: { type, url, caption } });


function tttWinner(b) {
  for (const [a, c, d] of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  return b.every(Boolean) ? 'draw' : null;
}
const tttBoard = b => [0, 3, 6].map(i => b.slice(i, i + 3).map((c, j) => c || String(i + j + 1)).join(' | ')).join('\n');

const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`, aliases: opts.aliases || [],
    ownerOnly: !!opts.ownerOnly, groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly,
    trueOwnerOnly: !!opts.trueOwnerOnly, ownerOrAdmin: !!opts.ownerOrAdmin,
    ...(opts.cooldownMs !== undefined ? { cooldownMs: opts.cooldownMs } : {}),
    ...(opts.cost ? { cost: opts.cost } : {}) });

// ── Games ────────────────────────────────────────────────────────────────
cmd('dice', 'games', 'Roll a dice', ctx => {
  const doors = [{ label: '🎲 Roll again', id: '.dice', why: 'Free, no stake' },
    { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' },
    { label: '❌⭕ Tic-tac-toe', id: '.ttt', why: 'Beat Devon for ₦10,000' }];
  if (ctx.args.length)
    return doorReply(`🎲 Extra “${ctx.args.join(' ').slice(0, 40)}” — nothing rolled, no stake moved. A roll is bare and free:`, doors, '🎲 Dice doors');
  const face = 1 + Math.floor(ctx.peace.rng() * 6);
  return settleReply(`🎲 You rolled *${face}* ${'⚀⚁⚂⚃⚄⚅'[face - 1]} — free roll, no stake, wallet ${fmtN(ctx.u.wallet)} untouched. Roll again or play for cash:`, doors, '🎲 Dice doors');
});
cmd('coinflip', 'games', 'Flip a coin', ctx => R(`🪙 *${ctx.peace.rng() < 0.5 ? 'Heads' : 'Tails'}*`), { aliases: ['cf', 'flip'] });
cmd('rps', 'games', 'Rock paper scissors — vs Devon or PvP wager .rps @user rock [bet]', ctx => {
  const throwDoors = ['rock', 'paper', 'scissors'].map(c =>
    ({ label: `✊ ${c}`, id: `.rps ${c}`, why: 'Throw now, free solo' }));
  const extra = ctx.args.filter(a => !['rock','paper','scissors','decline','cancel'].includes(a.toLowerCase()) && !/^\d+$/.test(a) && !a.startsWith('@'));
  if (extra.length) return doorReply(`⚠️ Extra “${extra.join(' ').slice(0, 40)}” — nothing played, no escrow moved. Throw free vs Devon, or wager PvP: .rps @user rock [bet]`, throwDoors, '✊ RPS doors');
  const g = games(ctx);
  const choice = ctx.args.map(a => a.toLowerCase()).find(a => ['rock','paper','scissors'].includes(a));
  const bet = Math.max(0, parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0);
  const target = ctx.mentions[0];
  if ((ctx.args[0] || '').toLowerCase() === 'decline' && g.rpsPvp?.to === ctx.from) {
    const bet = pvpBetOf(g.rpsPvp.bet), from = g.rpsPvp.from;
    pvpPay(ctx, from, bet); delete g.rpsPvp;
    const out = settleReply(`✊ Challenge declined${bet ? `, ${fmtN(bet)} escrow refunded to @${String(from).split('@')[0]}` : ''} — your wallet ${fmtN(ctx.u.wallet)} untouched. Throw free instead:`, throwDoors, '✊ RPS doors');
    return bet ? { ...out, mentions: [from] } : out;
  }
  // Escrow exit law: the challenger can always take their locked
  // money back — an opponent who never answers holds nothing hostage.
  if ((ctx.args[0] || '').toLowerCase() === 'cancel') {
    if (!g.rpsPvp) return doorReply(`✊ No RPS challenge standing — nothing cancelled, nothing moved, wallet ${fmtN(ctx.u.wallet)}. Throw free vs Devon:`, throwDoors, '✊ RPS doors');
    if (g.rpsPvp.from !== ctx.from && g.rpsPvp.to !== ctx.from)
      return R('✊ That RPS challenge is not yours to cancel — nothing changed, escrow untouched.');
    const bet = pvpBetOf(g.rpsPvp.bet); pvpPay(ctx, g.rpsPvp.from, bet); delete g.rpsPvp;
    return settleReply(`✊ Challenge cancelled${bet ? `, ${fmtN(bet)} escrow refunded, wallet ${fmtN(ctx.u.wallet)}` : ''}. Throw free instead:`, throwDoors, '✊ RPS doors');
  }
  if (target && ctx.botJid && target === ctx.botJid)
    return R('✊ Peace itself cannot answer a PvP challenge — nothing wagered, no escrow locked. Solo: .rps rock · PvP: .rps @user rock [bet]');
  if (target && target !== ctx.from) {
    if (!pvpOperative(ctx, target))
      return R('✊ They have no account here yet — never played, so nothing was wagered and no escrow locked. Their own first command creates their account. PvP: .rps @user rock [bet]');
    if (!choice) return doorReply(`✊ Pick your throw to challenge @${target.split('@')[0]}${bet ? ` for ${fmtN(bet)} a side, pot ${fmtN(bet * 2)}` : ' for pride'} — nothing wagered yet. Usage: .rps @user rock|paper|scissors [bet]`,
      ['rock', 'paper', 'scissors'].map(c => ({ label: `✊ ${c}`, id: `.rps @${target.split('@')[0]} ${c}${bet ? ` ${bet}` : ''}`, why: 'Challenge with this throw' })), '✊ RPS challenge doors');
    if (bet > ctx.u.wallet) return doorReply(`✊ Bet ${fmtN(bet)} exceeds wallet ${fmtN(ctx.u.wallet)} — ${fmtN(bet - ctx.u.wallet)} short, nothing challenged, no escrow moved. Earn the gap or challenge for what you hold:`,
      [{ label: `✊ Challenge ${fmtN(ctx.u.wallet)}`, id: `.rps @${target.split('@')[0]} ${choice} ${Math.floor(ctx.u.wallet)}`, why: 'All-in challenge that works now' },
       ...earnDoors(ctx).slice(0, 2)], '✊ RPS doors');
    // Escrow settle law: overwriting a live challenge refunds the
    // old escrow first — a new challenge never eats locked money.
    if (g.rpsPvp?.bet) pvpPay(ctx, g.rpsPvp.from, pvpBetOf(g.rpsPvp.bet));
    ctx.u.wallet -= bet; // escrow challenger
    g.rpsPvp = { from: ctx.from, to: target, choice, bet, at: Date.now() };
    const out = doorReply(`✊ *RPS challenge!* @${target.split('@')[0]} — ${ctx.u.name} locked in${bet ? ` ${fmtN(bet)} escrow, pot ${fmtN(bet * 2)}, winner profit +${fmtN(bet)}, challenger wallet ${fmtN(ctx.u.wallet)} left` : ' for pride, no stake'}. Answer with a throw, decline, or challenger cancels (.rps cancel):`,
      [...throwDoors.slice(0, 2),
       { label: '🚪 Decline', id: '.rps decline', why: bet ? `${fmtN(bet)} escrow refunded` : 'No escrow moves' }], '✊ RPS answer doors');
    return { ...out, mentions: [target] };
  }
  if (g.rpsPvp && g.rpsPvp.to === ctx.from && choice) {
    const m = g.rpsPvp; delete g.rpsPvp; m.bet = pvpBetOf(m.bet);
    const challenger = pvpOperative(ctx, m.from);
    if (!challenger) return R('✊ Challenge void — the challenger has no account here, nothing was wagered or paid.');
    if (m.bet > ctx.u.wallet) { challenger.wallet += m.bet;
      return doorReply(`💸 You cannot cover the ${fmtN(m.bet)} bet — ${fmtN(m.bet - ctx.u.wallet)} short (wallet ${fmtN(ctx.u.wallet)}). Challenge void, ${fmtN(m.bet)} escrow refunded, wallet untouched. Earn the gap or throw free:`,
        [throwDoors[0], ...earnDoors(ctx).slice(0, 2)], '✊ RPS doors'); }
    ctx.u.wallet -= m.bet;
    const beats = { rock:'scissors', paper:'rock', scissors:'paper' };
    if (choice === m.choice) {
      challenger.wallet += m.bet; ctx.u.wallet += m.bet;
      recordGame(challenger, 'draw'); recordGame(ctx.u, 'draw');
      const out = settleReply(`✊ Both threw ${choice} — 🤝 draw, bets refunded${m.bet ? ` ${fmtN(m.bet)} each, your wallet ${fmtN(ctx.u.wallet)}` : ''}. Run it back free:`, throwDoors, '✊ RPS doors');
      return { ...out, mentions: [m.from] };
    }
    const challengerWins = beats[m.choice] === choice;
    const winner = challengerWins ? challenger : ctx.u;
    const loser = challengerWins ? ctx.u : challenger;
    winner.wallet += m.bet * 2;
    recordGame(winner, 'win', m.bet); recordGame(loser, 'loss', -m.bet);
    const out = settleReply(`✊ @${m.from.split('@')[0]}: ${m.choice} · @${ctx.from.split('@')[0]}: ${choice}\n🏆 *@${winner === challenger ? m.from.split('@')[0] : ctx.from.split('@')[0]} wins*${m.bet ? ` ${fmtN(m.bet * 2)}! Pot paid, profit +${fmtN(m.bet)}, wallet ${fmtN(winner.wallet)} · ${loser.name} net -${fmtN(m.bet)}, wallet ${fmtN(loser.wallet)}` : ' the pride!'} Run it back free:`, throwDoors, '✊ RPS doors');
    return { ...out, mentions: [m.from, ctx.from] };
  }
  if (!choice) {
    const standing = g.rpsPvp && g.rpsPvp.to === ctx.from ? pvpBetOf(g.rpsPvp.bet) : null;
    return doorReply(standing !== null
      ? `✊ A challenge stands against you${standing ? ` — ${fmtN(standing)} a side, pot ${fmtN(standing * 2)}, winner profit +${fmtN(standing)}, your wallet ${fmtN(ctx.u.wallet)}` : ' for pride'}. Answer with a throw or decline (.rps decline):`
      : `✊ *RPS vs Devon* — free, no stake, wallet ${fmtN(ctx.u.wallet)} untouched. Rock crushes scissors, scissors cut paper, paper wraps rock. Wager PvP: .rps @user rock [bet]. Throw:`,
      throwDoors, '✊ RPS doors');
  }
  if (bet) return doorReply(`✊ A bet needs a PvP target — solo .rps plays for free, nothing was wagered, wallet ${fmtN(ctx.u.wallet)} untouched. Throw free, or wager: .rps @user ${choice} ${bet}`,
    throwDoors, '✊ RPS doors');
  const bot = pick(ctx, ['rock', 'paper', 'scissors']);
  const win = { rock: 'scissors', paper: 'rock', scissors: 'paper' }[choice] === bot;
  return settleReply(`✊ You: ${choice} · Devon: ${bot}\n${choice === bot ? '🤝 Draw' : win ? '🏆 You win!' : '💀 Devon wins'} — free throw, no stake, wallet ${fmtN(ctx.u.wallet)} untouched. Throw again:`, throwDoors, '✊ RPS doors');
});
cmd('guess', 'games', 'Guess the number 1-100', ctx => {
  const g = games(ctx);
  const startDoor = { label: '🔢 New game', id: '.guess', why: 'Win ₦5,000, no stake' };
  const guessDoors = st => {
    const mid = Math.floor((st.lo + st.hi) / 2);
    return [{ label: `🔢 Guess ${mid}`, id: `.guess ${mid}`, why: `Midpoint of ${st.lo}–${st.hi}` },
      { label: `🔢 Guess ${st.lo}`, id: `.guess ${st.lo}`, why: 'Low end of the range' },
      { label: '🚪 Quit', id: '.guess quit', why: 'Reveal and leave' }]
      .filter((d, i, all) => all.findIndex(x => x.id === d.id) === i);
  };
  if (ctx.args.length > 1) return doorReply(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing played, no try used. Usage: .guess [number|quit]`,
    g.guess && g.guessState ? guessDoors(g.guessState) : [startDoor], '🔢 Guess doors');
  if ((ctx.args[0] || '').toLowerCase() === 'quit') {
    const was = g.guess; delete g.guess; delete g.guessState;
    return settleReply(was ? `🚪 *Guess exited.* The number was *${was}* — ₦5,000 prize unclaimed, wallet ${fmtN(ctx.u.wallet)}. New game:` : `🚪 No guess game running — wallet ${fmtN(ctx.u.wallet)}. Start one for ₦5,000:`,
      [startDoor, { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' }], '🔢 Guess doors');
  }
  if (!g.guess && ctx.args.length) return doorReply(`🔢 No guess game running — *${ctx.args.join(' ').slice(0, 40)}* was not played. Start one, correct pays ₦5,000:`, [startDoor], '🔢 Guess doors');
  if (!g.guess) { g.guess = 1 + Math.floor(ctx.peace.rng() * 100); g.guessState = { lo: 1, hi: 100, tries: 0 };
    return doorReply('🔢 *Guess the number* — I picked one between *1–100*, correct pays ₦5,000, no stake.\n• 🎯 Range: 1–100 (100 numbers) · tries: 0\n• 🚪 To leave: `.guess quit`\nTap a guess below or type `.guess <number>`:',
      guessDoors(g.guessState), '🔢 Guess doors'); }
  const st = g.guessState || (g.guessState = { lo: 1, hi: 100, tries: 0 });
  const n = /^\d+$/.test(ctx.args[0] || '') ? parseInt(ctx.args[0]) : 0;
  if (n < 1 || n > 100) return doorReply(`Usage: .guess <number 1-100> · exit: \`.guess quit\` — no try used, range still ${st.lo}–${st.hi} (${st.hi - st.lo + 1} numbers), ₦5,000 still waiting:`,
    guessDoors(st), '🔢 Guess doors');
  st.tries++;
  if (n === g.guess) { delete g.guess; delete g.guessState; ctx.u.wallet += 5000;
    return settleReply(`🎉 *Correct in ${st.tries} ${st.tries === 1 ? 'try' : 'tries'}!* +₦5,000. Wallet ${fmtN(ctx.u.wallet)}. Run it back:`,
      [startDoor, { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' },
       { label: '🎲 Dice', id: '.dice', why: 'Free roll' }], '🔢 Guess doors'); }
  if (n < g.guess) st.lo = Math.max(st.lo, n + 1); else st.hi = Math.min(st.hi, n - 1);
  return doorReply(`${n < g.guess ? '⬆️ *Higher*' : '⬇️ *Lower*'} — range now *${st.lo}–${st.hi}* (${st.hi - st.lo + 1} numbers left) · tries: ${st.tries} · ₦5,000 still waiting\n• 🚪 To leave: \`.guess quit\``,
    guessDoors(st), '🔢 Guess doors');
});
const tttMoveDoors = board => board.map((c, i) => c ? null :
  { label: `❌⭕ Cell ${i + 1}`, id: `.ttt ${i + 1}`, why: 'Play this cell now' })
  .filter(Boolean);
// Every free cell is a commit door (button + select-and-apply
// row), not cap-3: a board game with only cells 1-3 tappable
// is a dead door for the rest of the board.
const tttMoveReply = (text, board) => { const doors = tttMoveDoors(board);
  return { text, buttons: doors, exactButtons: true,
    list: { title: '❌⭕ TTT move — applied at once', sections: [
      { title: 'Select — applied at once', rows: doors.map(d =>
        ({ id: d.id, title: d.label, description: d.why })) }] } }; };
const tttFree = board => board.filter(c => !c).length;
cmd('ttt', 'games', 'Tic-tac-toe vs Devon or PvP wager .ttt @user [bet]', ctx => {
  const extraT = ctx.mentions[0] ? ctx.args.slice(2) : ctx.args.slice(1);
  const badBet = ctx.mentions[0] && ctx.args[1] && !/^\d+$/.test(ctx.args[1]) ? [ctx.args[1]] : [];
  if (extraT.length || badBet.length) return R(`⚠️ Extra “${[...badBet, ...extraT].join(' ').slice(0, 40)}” — nothing played, no escrow moved. Usage: .ttt [1-9|new|accept|decline] · PvP: .ttt @user [bet]`);
  const g = games(ctx);
  const arg = (ctx.args[0] || '').toLowerCase();
  const target = ctx.mentions[0];
  if (target && ctx.botJid && target === ctx.botJid)
    return R('❌⭕ Peace itself cannot accept a PvP challenge — nothing challenged, no escrow moved. Solo: .ttt · PvP: .ttt @user [bet]');
  if (target && target !== ctx.from) {
    if (!pvpOperative(ctx, target))
      return R('❌⭕ They have no account here yet — never played, so nothing was challenged and no escrow moved. Their own first command creates their account. PvP: .ttt @user [bet]');
    const bet = Math.max(0, parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0);
    if (bet > ctx.u.wallet) return doorReply(`❌⭕ Bet ${fmtN(bet)} exceeds wallet ${fmtN(ctx.u.wallet)} — ${fmtN(bet - ctx.u.wallet)} short, nothing challenged, no escrow moved. Earn the gap or challenge for what you hold:`,
      [{ label: `❌⭕ Challenge ${fmtN(ctx.u.wallet)}`, id: `.ttt @${target.split('@')[0]} ${Math.floor(ctx.u.wallet)}`, why: 'All-in challenge that works now' },
       ...earnDoors(ctx).slice(0, 2)], '❌⭕ TTT doors');
    // Escrow law: a standing game is never overwritten — a live pot
    // would vanish. Only the challenger may replace their own
    // pending (unescrowed) challenge.
    const standing = g.tttPvp;
    if (standing && !(standing.state === 'pending' && standing.x === ctx.from))
      return R(`❌⭕ A TTT game is already ${standing.state}${standing.state === 'live' && standing.bet ? ` with ₦${(standing.bet * 2).toLocaleString()} pot escrowed` : ''} — nothing challenged, pot untouched. ${standing.state === 'live' ? 'Players exit with .ttt resign (forfeits the pot).' : 'Challenger cancels with .ttt cancel, opponent answers .ttt accept|decline.'}`);
    g.tttPvp = { x: ctx.from, o: target, bet, board: Array(9).fill(''), turn: ctx.from, state: 'pending' };
    const out = doorReply(`❌⭕ *TTT challenge!* @${target.split('@')[0]} — ${ctx.u.name} challenges you${bet ? ` for ${fmtN(bet)} a side, pot ${fmtN(bet * 2)} (escrow on accept, your wallet ${fmtN(ctx.u.wallet)} → ${fmtN(ctx.u.wallet - bet)} left)` : ' for pride, no stake'}. Winner takes the pot, draw refunds both. Answer:`,
      [{ label: '❌⭕ Accept', id: '.ttt accept', why: bet ? `Escrow ${fmtN(bet)}, pot ${fmtN(bet * 2)}` : 'Play for pride' },
       { label: '🚪 Decline', id: '.ttt decline', why: 'No escrow moves' },
       { label: '🎮 Game stats', id: '.gamestats', why: 'Check the record first' }], '❌⭕ TTT challenge doors');
    return { ...out, mentions: [target] };
  }
  const m = g.tttPvp;
  if (m && arg === 'decline' && ctx.from === m.o) { delete g.tttPvp;
    return settleReply(`❌⭕ Challenge declined — no escrow had moved, wallet ${fmtN(ctx.u.wallet)} untouched. Play solo for ₦10,000 or earn:`,
      [{ label: '❌⭕ Solo vs Devon', id: '.ttt', why: 'Win ₦10,000, no stake' }, ...earnDoors(ctx).slice(0, 2)], '❌⭕ TTT doors'); }
  if (arg === 'cancel' || arg === 'resign') {
    if (!m) return R('❌⭕ No PvP TTT game standing — nothing changed, no escrow moved.');
    if (ctx.from !== m.x && ctx.from !== m.o)
      return R('❌⭕ That TTT game is not yours to exit — nothing changed, pot untouched.');
    if (m.state === 'pending') { delete g.tttPvp;
      return R(ctx.from === m.x ? '❌⭕ Challenge cancelled — no escrow had moved.' : '❌⭕ Challenge declined.'); }
    if (arg === 'cancel')
      return R('❌⭕ A live game cannot be cancelled — .ttt resign forfeits the pot to your opponent. Nothing changed.');
    const winnerJid = ctx.from === m.x ? m.o : m.x;
    const winner = pvpOperative(ctx, winnerJid);
    m.bet = pvpBetOf(m.bet);
    if (!winner) { delete g.tttPvp;
      return R('❌⭕ Game void — your opponent has no account here, nothing was paid.'); }
    winner.wallet += m.bet * 2;
    recordGame(winner, 'win', m.bet); recordGame(ctx.u, 'loss', -m.bet);
    delete g.tttPvp;
    const out = settleReply(`❌⭕ ${ctx.u.name} resigns — @${winnerJid.split('@')[0]} takes the pot${m.bet ? ` ${fmtN(m.bet * 2)} (profit ${fmtN(m.bet)}, wallet ${fmtN(winner.wallet)})` : ''}. Your wallet ${fmtN(ctx.u.wallet)}${m.bet ? `, net -${fmtN(m.bet)}` : ''}. Rematch or rebuild:`,
      [{ label: '❌⭕ Solo vs Devon', id: '.ttt', why: 'Win ₦10,000, no stake' }, ...earnDoors(ctx).slice(0, 2)], '❌⭕ TTT doors');
    return { ...out, mentions: [winnerJid] };
  }
  if (m && arg === 'accept' && ctx.from === m.o && m.state === 'pending') {
    const x = pvpOperative(ctx, m.x); m.bet = pvpBetOf(m.bet);
    if (!x) { delete g.tttPvp; return R('❌⭕ Challenge void — the challenger has no account here, nothing was escrowed.'); }
    if (m.bet && (x.wallet < m.bet || ctx.u.wallet < m.bet)) { delete g.tttPvp;
      const shortWho = ctx.u.wallet < m.bet ? `You are ${fmtN(m.bet - ctx.u.wallet)} short (wallet ${fmtN(ctx.u.wallet)} of ${fmtN(m.bet)})` : `The challenger is ${fmtN(m.bet - x.wallet)} short (wallet ${fmtN(x.wallet)} of ${fmtN(m.bet)})`;
      return doorReply(`💸 ${shortWho} — challenge void, no escrow moved, wallet ${fmtN(ctx.u.wallet)} untouched. Earn the gap or play solo:`,
        [{ label: '❌⭕ Solo vs Devon', id: '.ttt', why: 'Win ₦10,000, no stake' }, ...earnDoors(ctx).slice(0, 2)], '❌⭕ TTT doors'); }
    x.wallet -= m.bet; ctx.u.wallet -= m.bet; m.state = 'live';
    const out = tttMoveReply(`❌⭕ *TTT LIVE*${m.bet ? ` · pot ${fmtN(m.bet * 2)} escrowed, your wallet ${fmtN(ctx.u.wallet)} left` : ' · pride only'}\n${tttBoard(m.board)}\n@${m.x.split('@')[0]} (X) moves first — ${tttFree(m.board)} free cells:`,
      m.board);
    return { ...out, mentions: [m.x, m.o] };
  }
  if (m && m.state === 'live' && (ctx.from === m.x || ctx.from === m.o) && /^\d$/.test(arg)) {
    if (ctx.from !== m.turn) { const out = doorReply(`⏳ Not your turn — @${m.turn.split('@')[0]} moves, ${tttFree(m.board)} free cells, pot ${fmtN(pvpBetOf(m.bet) * 2)} standing:\n${tttBoard(m.board)}`,
      [{ label: '🎮 Game stats', id: '.gamestats', why: 'Record while you wait' },
       { label: '🏳️ Resign', id: '.ttt resign', why: 'Forfeits the pot' }], '❌⭕ TTT doors');
      return { ...out, mentions: [m.turn] }; }
    const pos = parseInt(arg) - 1;
    if (!(pos >= 0 && pos < 9) || m.board[pos]) return tttMoveReply(`❌⭕ Cell ${arg} is taken — no move played, ${tttFree(m.board)} free cells left:\n${tttBoard(m.board)}`, m.board);
    m.board[pos] = ctx.from === m.x ? 'X' : 'O';
    const w = tttWinner(m.board), board = tttBoard(m.board);
    if (w) {
      const x = m.x === ctx.from ? ctx.u : pvpOperative(ctx, m.x);
      const o = m.o === ctx.from ? ctx.u : pvpOperative(ctx, m.o);
      m.bet = pvpBetOf(m.bet);
      delete g.tttPvp;
      if (!x || !o) return R(`${board}\n❌⭕ Game void — a player has no account here, nothing was paid.`);
      if (w === 'draw') {
        x.wallet += m.bet; o.wallet += m.bet; recordGame(x, 'draw'); recordGame(o, 'draw');
        return settleReply(`${board}\n🤝 Draw — bets refunded${m.bet ? ` ${fmtN(m.bet)} each, your wallet ${fmtN(ctx.u.wallet)}` : ''}. Rematch or play solo:`,
          [{ label: '❌⭕ Solo vs Devon', id: '.ttt', why: 'Win ₦10,000, no stake' }, ...earnDoors(ctx).slice(0, 2)], '❌⭕ TTT doors');
      }
      const winner = w === 'X' ? x : o, loser = w === 'X' ? o : x;
      winner.wallet += m.bet * 2; recordGame(winner, 'win', m.bet); recordGame(loser, 'loss', -m.bet);
      return settleReply(`${board}\n🏆 *${winner.name} wins*${m.bet ? ` ${fmtN(m.bet * 2)} pot, profit +${fmtN(m.bet)}, wallet ${fmtN(winner.wallet)} · ${loser.name} net -${fmtN(m.bet)}, wallet ${fmtN(loser.wallet)}` : ' the pride'}! Rematch or play solo:`,
        [{ label: '❌⭕ Solo vs Devon', id: '.ttt', why: 'Win ₦10,000, no stake' }, ...earnDoors(ctx).slice(0, 2)], '❌⭕ TTT doors');
    }
    m.turn = ctx.from === m.x ? m.o : m.x;
    const out = tttMoveReply(`${board}\n@${m.turn.split('@')[0]} (${m.turn === m.x ? 'X' : 'O'}) to move — ${tttFree(m.board)} free cells, pot ${fmtN(pvpBetOf(m.bet) * 2)}. Move: .ttt <1-9>`, m.board);
    return { ...out, mentions: [m.turn] };
  }
  if (!g.ttt && arg && arg !== 'new')
    return R(`❌⭕ Unknown move *${arg}* — no game was started. Start: \`.ttt\` · PvP: .ttt @user [bet]`);
  if (!g.ttt || arg === 'new') { g.ttt = Array(9).fill('');
    return tttMoveReply(`❌⭕ *TTT vs Devon* — you are X, Devon answers at random, win pays ₦10,000, no stake. Your move, 9 free cells (PvP wager: .ttt @user [bet]):\n${tttBoard(g.ttt)}`, g.ttt); }
  if (!/^[1-9]$/.test(arg)) return tttMoveReply(`❌⭕ “${arg.slice(0, 40)}” is not a cell — no move played, ${tttFree(g.ttt)} free cells, win still pays ₦10,000. Usage: .ttt <1-9>:\n${tttBoard(g.ttt)}`, g.ttt);
  const pos = parseInt(arg) - 1;
  if (!(pos >= 0 && pos < 9) || g.ttt[pos]) return tttMoveReply(`❌⭕ Cell ${arg} is taken — no move played, ${tttFree(g.ttt)} free cells left:\n${tttBoard(g.ttt)}`, g.ttt);
  g.ttt[pos] = 'X';
  let w = tttWinner(g.ttt);
  if (!w) {
    const free = g.ttt.map((c, i) => c ? -1 : i).filter(i => i >= 0);
    g.ttt[free[Math.floor(ctx.peace.rng() * free.length)]] = 'O';
    w = tttWinner(g.ttt);
  }
  const board = tttBoard(g.ttt);
  if (w) { delete g.ttt; if (w === 'X') ctx.u.wallet += 10000;
    return settleReply(`${board}\n${w === 'draw' ? `🤝 Draw — no prize, wallet ${fmtN(ctx.u.wallet)}` : w === 'X' ? `🏆 You win +₦10,000! Wallet ${fmtN(ctx.u.wallet)}` : `💀 Devon wins — no stake lost, wallet ${fmtN(ctx.u.wallet)}`}. Run it back:`,
      [{ label: '❌⭕ New game', id: '.ttt new', why: 'Win ₦10,000, no stake' },
       { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' },
       { label: '🎲 Dice', id: '.dice', why: 'Free roll' }], '❌⭕ TTT doors'); }
  return tttMoveReply(`${board}\nYour move — ${tttFree(g.ttt)} free cells left, win pays ₦10,000:`, g.ttt);
}, { aliases: ['tictactoe'] });
cmd('hangman', 'games', 'Hangman word game with visual board', ctx => {
  const g = games(ctx);
  const startDoor = { label: '🪢 New game', id: '.hangman', why: 'Win ₦15,000, no stake' };
  // Letter doors: untried letters only, vowels/frequency first,
  // rows capped at 10 (list cap) — a tried letter is a dead door.
  const letterReply = text => {
    const tried = new Set([...(g.hang?.got || []), ...(g.hang?.missed || [])]);
    const order = 'etaoinsrhlducmfwygpbvkxjqz'.split('').filter(c => !tried.has(c));
    const doors = order.slice(0, 10).map(c =>
      ({ label: `🪢 ${c}`, id: `.hangman ${c}`, why: 'Guess this letter now' }));
    return { text, buttons: doors.slice(0, 3), exactButtons: true,
      list: { title: '🪢 Hangman letter — applied at once', sections: [
        { title: 'Select — applied at once', rows: doors.map(d =>
          ({ id: d.id, title: d.label, description: d.why })) }] } };
  };
  const board = head => {
    const shown = [...g.hang.word].map(c => g.hang.got.includes(c) ? c : '_').join(' ');
    const left = [...new Set(g.hang.word)].filter(c => !g.hang.got.includes(c)).length;
    const tried = [...g.hang.got, ...g.hang.missed].sort().join(', ');
    return letterReply(`${head}\n${renderGallows(g.hang.wrong)}\n${shown} · wrong ${g.hang.wrong}/6 (${6 - g.hang.wrong} wrong left) · ${left} letter${left === 1 ? '' : 's'} to find · win pays ₦15,000${tried ? `\nTried: ${tried}` : ''}`);
  };
  if (ctx.args.length > 1) return g.hang
    ? board(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing played, no guess used. Usage: .hangman [letter|new]`)
    : doorReply(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing played, no guess used. Usage: .hangman [letter|new]`, [startDoor], '🪢 Hangman doors');
  if (!g.hang && ctx.args[0] && ctx.args[0].toLowerCase() !== 'new')
    return doorReply(`🪢 Unknown guess *${ctx.args[0].slice(0, 40)}* — no game was started. Start one, win pays ₦15,000:`, [startDoor], '🪢 Hangman doors');
  if (!g.hang || ctx.args[0] === 'new') {
    const entry = drawFromPool(ctx.peace, `hang:${ctx.chat}`, HANG_WORDS);
    g.hang = { word: entry.word, cat: entry.cat, got: [], missed: [], wrong: 0 };
    return board(`🪢 *Hangman* (${g.hang.cat}, ${g.hang.word.length} letters) — 6 wrong guesses hang you, win pays ₦15,000, no stake. Guess a letter:`);
  }
  // Bare while live re-shows the board — it used to hit the flat
  // usage wall over a standing game.
  if (!ctx.args[0]) return board(`🪢 *Hangman* (${g.hang.cat}, ${g.hang.word.length} letters) — game still live, guess a letter:`);
  const letter = (ctx.args[0] || '').toLowerCase();
  if (!/^[a-z]$/.test(letter)) return board(`Usage: .hangman <letter> (or .hangman new) — no guess played, board unchanged:`);
  g.hang.missed ??= [];
  if (g.hang.got.includes(letter) || g.hang.missed.includes(letter))
    return board(`🔁 You already tried *${letter}* — no penalty!`);
  if (g.hang.word.includes(letter)) g.hang.got.push(letter);
  else { g.hang.missed.push(letter); g.hang.wrong++; }
  const shown = [...g.hang.word].map(c => g.hang.got.includes(c) ? c : '_').join(' ');
  const tried = [...g.hang.got, ...g.hang.missed].sort().join(', ');
  if (!shown.includes('_')) {
    const w = g.hang.word, wrong = g.hang.wrong; delete g.hang; ctx.u.wallet += 15000;
    return settleReply(`🎉 *${w}* — you win +₦15,000! Wallet ${fmtN(ctx.u.wallet)} · wrong ${wrong}/6\n${renderGallows(0)}\nTried: ${tried}\nRun it back:`,
      [startDoor, { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' },
       { label: '🔢 Guess', id: '.guess', why: 'Win ₦5,000, no stake' }], '🪢 Hangman doors');
  }
  if (g.hang.wrong >= 6) {
    const w = g.hang.word; delete g.hang;
    return settleReply(`💀 Hanged! Word was *${w}* — ₦15,000 unclaimed, no stake lost, wallet ${fmtN(ctx.u.wallet)}\n${renderGallows(6)}\nTried: ${tried}\nRun it back:`,
      [startDoor, { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' }], '🪢 Hangman doors');
  }
  return board(`🪢 *${g.hang.cat}* — ${g.hang.word.includes(letter) ? `*${letter}* is in!` : `no *${letter}*`}`);
});
cmd('trivia', 'games', 'Trivia quiz, win cash', ctx => {
  const g = games(ctx);
  const live = g.trivia && typeof g.trivia === 'object' && !Array.isArray(g.trivia)
    && typeof g.trivia.q === 'string' && Array.isArray(g.trivia.o)
    && g.trivia.o.length === 4 && Number.isInteger(g.trivia.a)
    && g.trivia.a >= 0 && g.trivia.a < 4 ? g.trivia : null;
  const card = (t, head) => R(`${head}\n${t.o.map((o, i) => `${'ABCD'[i]}. ${o}`).join('\n')}\nTap a button, react 1️⃣-4️⃣, or answer .trivia <A-D>`,
    { choices: t.o.map((o, i) => ({ label: `${'ABCD'[i]}. ${o}`.slice(0, 40), cmd: `.trivia ${'abcd'[i]}` })) });
  const streakOf = () => { const st = ctx.u.streaks?.trivia;
    return st && typeof st === 'object' ? Math.min(100000, Math.floor(Number(st.cur)) || 0) : 0; };
  if (ctx.args.length > 1) return live
    ? card(live, `⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing answered, question still live for ₦20,000:\n🧠${live.cat ? ` [${live.cat}]` : ''} ${live.q}`)
    : doorReply(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing answered, no question live. Start one for ₦20,000:`,
      [{ label: '🧠 New question', id: '.trivia', why: 'Win ₦20,000, no stake' }], '🧠 Trivia doors');
  if (!live && ctx.args[0])
    return doorReply(`🧠 Unknown option *${ctx.args[0].slice(0, 40)}* — no question was started, nothing answered. Start one for ₦20,000:`,
      [{ label: '🧠 New question', id: '.trivia', why: 'Win ₦20,000, no stake' },
       { label: '🎲 Dice', id: '.dice', why: 'Free roll' }], '🧠 Trivia doors');
  // Bare while live re-shows the round — it used to silently
  // reroll a fresh question over the standing one.
  if (live && !ctx.args[0])
    return card(live, `🧠 Question already live — still live for ₦20,000, streak 🔥${streakOf()} riding on it:\n🧠${live.cat ? ` [${live.cat}]` : ''} ${live.q}`);
  if (!live) {
    g.trivia = { ...drawFromPool(ctx.peace, `trivia:${ctx.chat}`, TRIVIA_BANK), at: Date.now() };
    const cat = g.trivia.cat ? ` [${g.trivia.cat}]` : '';
    return card(g.trivia, `🧠${cat} ${g.trivia.q}\n💰 Correct pays ₦20,000, no stake · streak 🔥${streakOf()}`);
  }
  const idx = 'abcd'.indexOf(ctx.args[0].toLowerCase());
  if (idx < 0) return card(live,
    `🧠 Unknown option *${ctx.args[0].slice(0, 40)}* — question still live for ₦20,000:\n🧠${live.cat ? ` [${live.cat}]` : ''} ${live.q}`);
  const t = live; delete g.trivia;
  recordStreak(ctx.u, 'trivia', idx === t.a);
  const doors = [{ label: '🧠 Next question', id: '.trivia', why: 'Win another ₦20,000' },
    { label: '🎲 Dice', id: '.dice', why: 'Free roll' },
    { label: '❌⭕ Tic-tac-toe', id: '.ttt', why: 'Beat Devon for ₦10,000' }];
  if (idx === t.a) { ctx.u.wallet += 20000;
    return settleReply(`✅ Correct! +₦20,000. Wallet ${fmtN(ctx.u.wallet)} · streak 🔥${streakOf()}${streakOf() > 1 ? ' — keep it burning' : ''}. Next:`, doors, '🧠 Trivia doors'); }
  return settleReply(`❌ Wrong. Answer: ${'ABCD'[t.a]}. ${t.o[t.a]} — streak reset to 🔥0, no stake lost, wallet ${fmtN(ctx.u.wallet)}. Run it back:`, doors, '🧠 Trivia doors');
}, { aliases: ['quiz'] });
cmd('scramble', 'games', 'Timed word scramble: faster reply wins bigger bonus', ctx => {
  const g = games(ctx);
  const tierDoors = Object.entries(SCRAMBLE_CONFIG).map(([k, cfg]) =>
    ({ label: `🔀 ${cfg.label}`, id: `.scramble ${k}`,
       why: `Win ${fmtN(cfg.minPrize)}–${fmtN(cfg.maxPrize)} in ${Math.round(cfg.durationMs / 1000)}s` }));
  const streakOf = () => { const st = ctx.u.streaks?.scramble;
    return st && typeof st === 'object' ? Math.min(100000, Math.floor(Number(st.cur)) || 0) : 0; };
  const arg = (ctx.args[0] || '').toLowerCase();
  const isTier = Object.prototype.hasOwnProperty.call(SCRAMBLE_CONFIG, arg);
  const nowMs = Date.now();
  const live = g.scramble && typeof g.scramble === 'object' ? g.scramble : null;
  const startRound = (tier, head) => {
    const cfg = SCRAMBLE_CONFIG[tier];
    const word = drawFromPool(ctx.peace, `scramble:${ctx.chat}:${tier}`, cfg.words);
    const mixed = scrambleWord(word, ctx.peace.rng);
    g.scramble = { word, tier, mixed, at: nowMs, durationMs: cfg.durationMs, minPrize: cfg.minPrize, maxPrize: cfg.maxPrize };
    return doorReply(`${head}🔀 *[${cfg.label}] Unscramble:* *${mixed}* (${Math.round(cfg.durationMs / 1000)}s)\nFirst correct wins ${fmtN(cfg.minPrize)}–${fmtN(cfg.maxPrize)} (faster = bigger bonus), streak 🔥${streakOf()} riding!\nAnswer: .scramble <word>`,
      tierDoors.filter(d => d.id !== `.scramble ${tier}`), '🔀 Scramble tier doors');
  };
  if (ctx.args.length > 1) return doorReply(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing started${live ? ', round still live' : ''}. Usage: .scramble [easy|medium|hard]`,
    tierDoors, '🔀 Scramble doors');
  if (live && nowMs - live.at > live.durationMs) {
    const oldWord = live.word;
    delete g.scramble;
    if (!arg || isTier) return startRound(isTier ? arg : 'medium', `⌛ Previous word expired (*${oldWord}*).\n`);
    return doorReply(`⌛ Time's up! Word was *${oldWord}* — streak 🔥${streakOf()} stands, no stake lost. Start a new round:`, tierDoors, '🔀 Scramble doors');
  }
  if (!g.scramble && arg && !isTier)
    return doorReply(`🔀 Unknown tier *${arg.slice(0, 40)}* — no round was started. Pick a tier:`, tierDoors, '🔀 Scramble doors');
  if (!g.scramble) return startRound(isTier ? arg : 'medium', '');
  // Bare or a tier word while live re-shows the round — it used
  // to silently reroll a fresh word over the standing one.
  const active = typeof g.scramble === 'string'
    ? { word: g.scramble, at: nowMs, durationMs: 75_000, minPrize: 10_000, maxPrize: 10_000, tier: 'medium', mixed: g.scramble }
    : g.scramble;
  if (!arg || isTier) {
    const left = Math.max(0, Math.ceil((active.durationMs - (nowMs - active.at)) / 1000));
    return R(`🔀 Round already live — still live: *${active.mixed || ''}* (${left}s left, ${fmtN(active.minPrize)}–${fmtN(active.maxPrize)} waiting, streak 🔥${streakOf()}). Answer: .scramble <word>`);
  }
  if (arg === active.word) {
    const elapsed = nowMs - active.at;
    const prize = computeSpeedPrize(elapsed, active.durationMs, active.minPrize, active.maxPrize);
    const secs = Math.max(0, Math.round(elapsed / 1000));
    delete g.scramble;
    recordStreak(ctx.u, 'scramble', true);
    ctx.u.wallet += prize;
    return settleReply(`🎉 Correct! *${active.word}* solved in ${secs}s → +${fmtN(prize)}! Wallet ${fmtN(ctx.u.wallet)} · streak 🔥${streakOf()}. Next round:`,
      tierDoors, '🔀 Scramble doors');
  }
  const left = Math.max(0, Math.ceil((active.durationMs - (nowMs - active.at)) / 1000));
  return R(`❌ Not it. Keep trying! (${left}s left · ${active.mixed || ''} · ${fmtN(active.minPrize)}–${fmtN(active.maxPrize)} waiting)`);
});
cmd('maths', 'games', 'Tiered math challenge: easy → impossible', ctx => {
  // Scene-delta41: tier doors commit, prize range exact
  // (base → base+speed), a live round re-shows instead of
  // silently rerolling over the standing question.
  const tierDoor = k => { const v = MATH_TIERS[k]; return {
    label: `🧮 ${v.label}`, id: `.maths ${k}`,
    why: `Win ${fmtN(v.prize)}–${fmtN(v.prize + v.speedBonus)} in ${Math.round(v.durationMs / 1000)}s` }; };
  const tierDoors = ['easy', 'medium', 'impossible'].map(tierDoor);
  const streakOf = () => { const st = ctx.u.streaks?.maths;
    return st && typeof st === 'object' ? Math.min(100000, Math.floor(Number(st.cur)) || 0) : 0; };
  const key = ctx.chat || ctx.from;
  const raw = ctx.peace.db.math?.[key];
  const live = raw && typeof raw === 'object' && !Array.isArray(raw)
    && typeof raw.prompt === 'string' && Number.isFinite(raw.at)
    && Number.isFinite(raw.durationMs) ? raw : null;
  const nowMs = Date.now();
  const liveHead = () => {
    const left = Math.max(0, Math.ceil((live.durationMs - (nowMs - live.at)) / 1000));
    return `🧮 *[${String(live.label || 'Math').toUpperCase()}] MATH CHALLENGE* still live — ${left}s left, ${fmtN(live.prize)}–${fmtN(live.prize + (live.speedBonus || 0))} waiting (faster = bigger speed bonus), streak 🔥${streakOf()} riding.\n*${live.prompt} = ?*\nAnswer with .ans <number>`;
  };
  if (ctx.args.length > 1)
    return doorReply(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing started${live && nowMs - live.at <= live.durationMs ? ', round still live' : ''}. Usage: .maths [tier]`,
      tierDoors, '🧮 Maths tier doors');
  const tierArg = (ctx.args[0] || '').toLowerCase();
  if (tierArg === 'tiers' || tierArg === 'help') {
    const rows = Object.entries(MATH_TIERS).map(([k, v]) =>
      `• *${k}* — ${fmtN(v.prize)}–${fmtN(v.prize + v.speedBonus)} (${fmtN(v.prize)} + up to ${fmtN(v.speedBonus)} speed) · ${Math.round(v.durationMs / 1000)}s · +${v.xp} XP`);
    return doorReply(`🧮 *Math Tiers* (Easy → Impossible) — no stake, streak 🔥${streakOf()}\n${rows.join('\n')}\nStart: .maths <tier> · Answer: .ans <number>`,
      tierDoors, '🧮 Maths tier doors');
  }
  if (tierArg && !Object.prototype.hasOwnProperty.call(MATH_TIERS, tierArg))
    return doorReply(`⚠️ Unknown tier *${tierArg.slice(0, 40)}* — nothing started. Usage: .maths [${Object.keys(MATH_TIERS).join('|')}]`,
      tierDoors, '🧮 Maths tier doors');
  // Bare or a tier word while live re-shows the round — it
  // used to silently reroll a fresh question over it.
  if (live && nowMs - live.at <= live.durationMs)
    return doorReply(liveHead(),
      [{ label: '🧮 Math tiers', id: '.maths tiers', why: 'Prize ranges, clocks, XP' }],
      '🧮 Maths doors');
  const head = live
    ? `⌛ Time's up! Answer was *${live.ans}* — ${fmtN(live.prize)}–${fmtN(live.prize + (live.speedBonus || 0))} unclaimed, no stake lost.\n` : '';
  const q = generateMathQuestion(tierArg || 'medium', ctx.peace.rng, ctx.peace);
  ctx.peace.db.math[key] = { ...q, by: ctx.from, at: nowMs };
  return doorReply(`${head}🧮 *[${q.label.toUpperCase()}] MATH CHALLENGE* (${Math.round(q.durationMs / 1000)}s)\n*${q.prompt} = ?*\nPrize: ${fmtN(q.prize)}–${fmtN(q.prize + q.speedBonus)} (${fmtN(q.prize)} + up to ${fmtN(q.speedBonus)} speed bonus, +${q.xp} XP), streak 🔥${streakOf()} riding.\nAnswer with .ans <number>`,
    [{ label: '🧮 Math tiers', id: '.maths tiers', why: 'Prize ranges, clocks, XP' }],
    '🧮 Maths doors');
}, { usage: '.maths [easy|medium|hard|extreme|impossible]', aliases: ['mathquiz', 'mathrace'] });
// Scenedelta42: truth/dare/wyr/8ball doors commit —
// another/cross doors, no flat usage wall.
const partyDoors = self => [
  { label: '🤫 Truth', id: '.truth', why: 'A question nobody dodges' },
  { label: '🔥 Dare', id: '.dare', why: 'Proof or it did not happen' },
  { label: '🤔 Would you rather', id: '.wyr', why: 'Poll decides' },
].sort((x, y) => (x.id === self ? -1 : y.id === self ? 1 : 0));
cmd('truth', 'games', 'Truth question', ctx => doorReply(
  `🤫 *Truth:* ${drawFromPool(ctx.peace, `truth:${ctx.chat}`, TRUTH_BANK)}\nAnswer out loud — the room is listening. Another, or raise it to a dare:`,
  partyDoors('.truth'), '🤫 Truth doors'));
cmd('dare', 'games', 'Dare challenge', ctx => doorReply(
  `🔥 *Dare:* ${drawFromPool(ctx.peace, `dare:${ctx.chat}`, DARE_BANK)}\nDo it and drop proof — or chicken out into a truth:`,
  partyDoors('.dare'), '🔥 Dare doors'));
cmd('wyr', 'games', 'Would you rather', ctx => { const [a, b] = drawFromPool(ctx.peace, `wyr:${ctx.chat}`, WYR_BANK);
  const out = doorReply(`🤔 Would you rather *${a}* or *${b}*? Vote in the poll 👇 — majority wins the bragging rights.`,
    partyDoors('.wyr'), '🤔 WYR doors');
  out.poll = { question: `Would you rather: ${a} or ${b}?`,
    options: [{ label: a.slice(0, 90), cmd: '.wyrvote a' }, { label: b.slice(0, 90), cmd: '.wyrvote b' }] };
  return out; });
cmd('wyrvote', 'games', 'WYR poll vote receipt', ctx =>
  ctx.args.length === 1 && /^[ab]$/i.test(ctx.args[0])
    ? doorReply(`🗳️ Vote counted: option *${ctx.args[0].toUpperCase()}*. Majority wins the bragging rights — deal the next one:`,
        partyDoors('.wyr'), '🤔 WYR doors')
    : doorReply(`⚠️ Unknown option “${ctx.args.join(' ').slice(0, 40)}” — nothing counted. Usage: .wyrvote a|b — or deal a fresh one:`,
        partyDoors('.wyr'), '🤔 WYR doors'));
cmd('8ball', 'games', 'Magic 8-ball', ctx => ctx.arg
  ? doorReply(`🎱 ${drawFromPool(ctx.peace, `8ball:${ctx.chat}`, EIGHTBALL_BANK)}\nThe ball has spoken — .8ball <question> asks again. Or let the room decide:`,
      partyDoors('.wyr'), '🎱 8-ball doors')
  : doorReply('🎱 Usage: .8ball <question> — ask it yes-or-no and the ball answers. No question yet? Start here:',
      partyDoors('.truth'), '🎱 8-ball doors'));
// Scenedelta43: ship/rate/iq verdicts are scenes, not flat
// one-liners — and stable: the same pair/subject/person gets
// the same verdict every time (hash of the names, zero-token),
// so nobody rerolls until the number flatters them. Each
// verdict names its band, why (component scores), distance
// to the next band, and commit doors + quick-menu.
const verdictHash = s => createHash('sha256')
  .update(String(s).toLowerCase().replace(/\s+/g, ' ').trim()).digest();
const verdictPart = (h, i, lo, hi) => lo + (h[i % h.length] % (hi - lo + 1));
const cleanName = s => String(s || '').replace(/[@*_~`]/g, '').trim().slice(0, 40);
const shipDoors = [
  { label: '🤫 Truth', id: '.truth', why: 'Put the pair on the spot' },
  { label: '🔥 Dare', id: '.dare', why: 'Proof or it did not happen' },
  { label: '🧠 IQ check', id: '.iq', why: 'Brains behind the chemistry' }];
cmd('ship', 'games', 'Ship two people', ctx => {
  const tagged = (ctx.mentions || []).map(j => '@' + String(j).split('@')[0]);
  const parts = cleanName(ctx.arg).split(/\s*(?:\+|&|\band\b|,)\s*/i)
    .map(cleanName).filter(Boolean);
  const names = tagged.length >= 2 ? tagged.slice(0, 2)
    : parts.length >= 2 ? parts.slice(0, 2)
    : parts.length === 1 ? [cleanName(ctx.name) || 'you', parts[0]]
    : tagged.length === 1 ? [cleanName(ctx.name) || 'you', tagged[0]] : [];
  if (names.length < 2)
    return doorReply('💘 *Ship needs two people* — tag two, or name them: `.ship Ada + Ben`. One name ships them with you. The verdict is stable: the same pair always gets the same number, no rerolling until it flatters. Start here:',
      shipDoors, '💘 Ship doors');
  if (names[0].toLowerCase() === names[1].toLowerCase())
    return doorReply(`💘 *${names[0]} + ${names[1]}* is the same person twice — chemistry with yourself is guaranteed and proves nothing. Name two different people: \`.ship Ada + Ben\`, or put the room on the spot:`,
      shipDoors, '💘 Ship doors');
  const key = [...names].map(n => n.toLowerCase()).sort().join('|');
  const h = verdictHash('ship:' + key);
  const spark = verdictPart(h, 0, 5, 100), pull = verdictPart(h, 1, 5, 100);
  const friction = verdictPart(h, 2, 0, 60);
  const pct = Math.max(0, Math.min(100,
    Math.round((spark + pull) / 2 - friction / 3)));
  const band = pct >= 85 ? ['🔥', 'dangerous chemistry — the room feels it']
    : pct >= 70 ? ['💛', 'real pull, worth a scene']
    : pct >= 45 ? ['🌤️', 'warm, not yet weather']
    : pct >= 25 ? ['🧊', 'polite frost — sparks need work']
    : ['🥶', 'two strangers sharing a postcode'];
  const next = [25, 45, 70, 85, 101].find(t => pct < t);
  const out = doorReply(
    `💘 *${names[0]} + ${names[1]}* — *${pct}%* compatible ${band[0]}\n` +
    `${band[1]}. Why: spark ${spark}, pull ${pull}, friction ${friction} dragging it down.\n` +
    (next <= 100 ? `${next - pct} points short of the next band. ` : 'Top band — nowhere above this. ') +
    `Same pair, same verdict every time — it won't change on a reroll. Test them instead:`,
    shipDoors, '💘 Ship doors');
  out.mentions = ctx.mentions; return out;
}, { usage: '.ship <name> + <name>' });
cmd('rate', 'games', 'Rate something /10', ctx => {
  const subject = cleanName(ctx.arg);
  if (!subject)
    return doorReply('⭐ *Rate what?* Name the subject — `.rate jollof rice` — and the score is stable: the same subject always lands the same number, no rerolling for a kinder judge. Or start with a verdict already loaded:',
      [{ label: '⭐ Rate Peace', id: '.rate Peace', why: 'The house verdict' },
       { label: '💘 Ship a pair', id: '.ship', why: 'Chemistry, measured' },
       { label: '🧠 IQ check', id: '.iq', why: 'Brains, measured' }],
      '⭐ Rate doors');
  const h = verdictHash('rate:' + subject.toLowerCase());
  const craft = verdictPart(h, 0, 1, 10), presence = verdictPart(h, 1, 1, 10);
  const chaos = verdictPart(h, 2, 0, 10);
  const score = Math.max(0, Math.min(10,
    (craft + presence) / 2 - chaos / 10)).toFixed(1);
  const band = score >= 8.5 ? '🏆 elite — argue with the wall'
    : score >= 7 ? '🔥 strong, minor deductions'
    : score >= 5 ? '🌤️ serviceable, room to climb'
    : score >= 3 ? '🧊 rough edges everywhere'
    : '🥶 a cautionary tale';
  const out = doorReply(
    `⭐ *${subject}* — *${score}/10* ${band}\n` +
    `Why: craft ${craft}/10, presence ${presence}/10, chaos ${chaos}/10 taxing the total.\n` +
    `Same subject, same score every time. Rate a rival, or measure a person:`,
    [{ label: '💘 Ship a pair', id: '.ship', why: 'Chemistry, measured' },
     { label: '🧠 IQ check', id: '.iq', why: 'Brains, measured' },
     { label: '🤫 Truth', id: '.truth', why: 'Defend that score out loud' }],
    '⭐ Rate doors');
  out.mentions = ctx.mentions; return out;
}, { usage: '.rate <subject>' });
cmd('iq', 'games', 'Check IQ', ctx => {
  const person = (ctx.mentions || [])[0]
    ? '@' + String(ctx.mentions[0]).split('@')[0]
    : cleanName(ctx.arg) || cleanName(ctx.name) || 'you';
  const h = verdictHash('iq:' + person.toLowerCase());
  const iq = 60 + (h.readUInt16BE(0) % 100);
  const band = iq >= 140 ? ['🦉', 'scary sharp']
    : iq >= 120 ? ['🔥', 'quick — rooms notice']
    : iq >= 105 ? ['🌤️', 'above the waterline']
    : iq >= 90 ? ['🧭', 'steady, no alarms']
    : iq >= 75 ? ['🧊', 'running on vibes']
    : ['🥶', 'the lights are decorative'];
  const next = [75, 90, 105, 120, 140, 160].find(t => iq < t);
  const out = doorReply(
    `🧠 *${person}* IQ: *${iq}* ${band[0]} — ${band[1]}.\n` +
    (next <= 159 ? `${next - iq} points short of the next band. ` : 'Top band. ') +
    `Same person, same number every time — no reroll farm. Prove the brain instead, maths pays:`,
    [{ label: '🧮 Maths', id: '.maths', why: 'Prize round, streak riding' },
     { label: '🧠 Trivia', id: '.trivia', why: 'Win ₦20,000, no stake' },
     { label: '💘 Ship a pair', id: '.ship', why: 'Chemistry over brains' }],
    '🧠 IQ doors');
  out.mentions = ctx.mentions; return out;
}, { usage: '.iq [@person]' });

// ── Fun ──────────────────────────────────────────────────────────────────
cmd('joke', 'fun', 'Random joke', async ctx => {
  try {
    const j = await getJSON(ctx, 'https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart');
    if (j?.setup && j?.delivery) return R(`😂 ${j.setup}\n${j.delivery}`);
  } catch {}
  const [setup, delivery] = drawFromPool(ctx.peace, `joke:${ctx.chat}`, JOKES_BANK);
  return R(`😂 ${setup}\n${delivery}`);
});
cmd('fact', 'fun', 'Fact: bare = random; .fact <topic> = tiered local resolver (curated/help/bank/calc, honest unknown, ticket routing)', ctx => {
  const q = (ctx.arg || '').trim();
  if (q) { const f = resolveFact(ctx.peace.db, q);
    // Curated tier1 first, then facttier (help/bank/calc/ticket),
    // then registry tier2 doors — neither resolver shadows other.
    if (f.tier === 1 && !/\b(bug|broken|not working|error|crash|suggest)\b/i.test(q))
      return R(`🧠 ${f.text}`);
    const r = resolveFactTier(q, C, FACTS_BANK);
    if (r) return doorReply(r.text, r.doors, '💡 Fact doors');
    if (f.tier === 2) return R(`🧠 ${f.text}`); }
  return R(`💡 ${drawFromPool(ctx.peace, `fact:${ctx.chat}`, FACTS_BANK)}`);
}, { usage: '.fact [topic]' });
// Proverbs are their own bank (alias .proverb/.proverbs — XMD staple
// Peace was missing): local, rotating, works when the quote API is
// down; .quote falls back to the same bank instead of a raw error.
const PROVERBS_BANK = [
  ['When the roots are deep, there is no reason to fear the wind.', 'African proverb'],
  ['A child who is not embraced by the village will burn it down to feel its warmth.', 'African proverb'],
  ['The best time to plant a tree was twenty years ago. The second best time is now.', 'Proverb'],
  ['Ìròrùn kì í ṣe ìbẹ̀rẹ̀ ìṣòro — ease is not the beginning of trouble; patience outlasts haste.', 'Yoruba proverb'],
  ['A river that forgets its source will dry up.', 'Yoruba proverb'],
  ['He who learns, teaches; he who teaches, learns twice.', 'Proverb'],
  ['Smooth seas do not make skilful sailors.', 'African proverb'],
  ['Until the lion learns to write, every story will glorify the hunter.', 'African proverb'],
  ['A single bracelet does not jingle.', 'Congolese proverb'],
  ['Knowledge is like a garden: if it is not cultivated, it cannot be harvested.', 'Guinean proverb'],
  ['The moon moves slowly, but it crosses the town.', 'Ashanti proverb'],
  ['What you give you get, ten times over.', 'Yoruba proverb'],
];
const proverbReply = ctx => { const [text, origin] =
  drawFromPool(ctx.peace, `proverb:${ctx.chat}`, PROVERBS_BANK);
  return R(`📜 “${text}”\n— ${origin}`, { buttons: ['.proverb', '.quote', '.advice'] }); };
cmd('quote', 'fun', 'Inspirational quote or proverb', async ctx => {
  if (/^proverbs?$/.test(ctx.cmd || '')) return proverbReply(ctx);
  try {
    const q = await getJSON(ctx, 'https://api.quotable.io/random');
    if (q?.content) return R(`💬 “${q.content}”${q.author ? `\n— ${q.author}` : ''}`,
      { buttons: ['.quote', '.proverb', '.advice'] });
  } catch { /* bank below — never a raw source error */ }
  return proverbReply(ctx);
}, { aliases: ['proverb', 'proverbs'] });
cmd('advice', 'fun', 'Life advice', guarded(async ctx => {
  const a = await getJSON(ctx, 'https://api.adviceslip.com/advice');
  return R(`🧭 ${a.slip.advice}`);
}));
cmd('pickup', 'fun', 'Pickup line', ctx => R(`😏 ${drawFromPool(ctx.peace, `pickup:${ctx.chat}`, PICKUP_BANK)}`));
cmd('roast', 'fun', 'Roast someone', ctx => R(`🔥 ${who(ctx)} ${drawFromPool(ctx.peace, `roast:${ctx.chat}`, ROAST_BANK)}`, { mentions: ctx.mentions }));
cmd('compliment', 'fun', 'Compliment someone', ctx => R(`🌟 ${who(ctx)} ${drawFromPool(ctx.peace, `compliment:${ctx.chat}`, COMPLIMENT_BANK)}`, { mentions: ctx.mentions }));

// ── Anime & reactions ────────────────────────────────────────────────────
const waifu = async (ctx, kind) => {
  const j = await getJSON(ctx, `https://api.waifu.pics/sfw/${kind}`);
  return media('image', j.url, kind);
};
cmd('waifu', 'anime', 'Random waifu', guarded(ctx => waifu(ctx, 'waifu')));
cmd('neko', 'anime', 'Random neko', guarded(ctx => waifu(ctx, 'neko')));
cmd('husbando', 'anime', 'Random husbando', guarded(ctx => waifu(ctx, 'husbando')));
cmd('anime', 'anime', 'Search anime (MyAnimeList)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .anime <title>');
  const j = await getJSON(ctx, `https://api.jikan.moe/v4/anime?limit=1&sfw=true&q=${encodeURIComponent(ctx.arg)}`);
  const a = j.data?.[0]; if (!a) return R('No anime found.');
  return media('image', a.images.jpg.image_url, formatAnimeCard(a));
}));
cmd('manga', 'anime', 'Search manga', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .manga <title>');
  const j = await getJSON(ctx, `https://api.jikan.moe/v4/manga?limit=1&q=${encodeURIComponent(ctx.arg)}`);
  const a = j.data?.[0]; if (!a) return R('No manga found.');
  return media('image', a.images.jpg.image_url,
    `📚 *${a.title}*\n⭐ ${a.score || '-'} · ${a.chapters || '?'} chapters\n${(a.synopsis || '').slice(0, 300)}`);
}));
cmd('character', 'anime', 'Search anime character', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .character <name>');
  const j = await getJSON(ctx, `https://api.jikan.moe/v4/characters?limit=1&q=${encodeURIComponent(ctx.arg)}`);
  const a = j.data?.[0]; if (!a) return R('No character found.');
  return media('image', a.images.jpg.image_url, `🎭 *${a.name}*\n${(a.about || '').slice(0, 300)}`);
}));
for (const [name, verb] of [['hug','hugs'],['kiss','kisses'],['slap','slaps'],['pat','pats'],['poke','pokes'],
  ['bite','bites'],['cuddle','cuddles'],['wave','waves at'],['smile','smiles at'],['cry','cries with'],
  ['dance','dances with'],['wink','winks at'],['blush','blushes at'],['highfive','high-fives'],
  ['handhold','holds hands with'],['nom','noms'],['happy','is happy with'],['kill','bonks']]) {
  cmd(name, 'reactions', `${verb} someone`, guarded(async ctx => {
    const j = await getJSON(ctx, `https://api.waifu.pics/sfw/${name}`);
    return { ...media('image', j.url, `${ctx.name} ${verb} ${who(ctx)}`), mentions: ctx.mentions };
  }));
}

// ── Downloaders ──────────────────────────────────────────────────────────
// .play full-track law: mp3.pm -> YouTube -> SoundCloud, duration
// verified before send, 29s previews rejected unless the user
// writes `.play preview <song>`. Receipt rides as its own card
// (WhatsApp audio carries no caption/buttons).
const dl = kind => guarded(async ctx => {
  if (!ctx.arg) return R(kind === 'audio'
    ? '🎧 *peacethefirst music engine*\n`.play <song>` — full track, never a 29s preview\n`.play preview <song>` — 30s preview, only if you ask\nExample: `.play Asake Lonely At The Top`'
    : 'Usage: .video <link>');
  if (kind !== 'audio') {
    const target = /^https?:\/\//.test(ctx.arg) ? ctx.arg : `ytsearch1:${ctx.arg}`;
    const got = await ctx.peace.downloader(target, kind);
    return media('video', got.url, `🎬 *${got.title}*${got.duration ? ` · ${got.duration}` : ''}`);
  }
  const allowPreview = /^preview\s+/i.test(ctx.arg);
  const query = ctx.arg.replace(/^preview\s+/i, '').trim();
  const target = /^https?:\/\//.test(query) ? query : `ytsearch1:${query}`;
  let got;
  try {
    got = await withPlaySlot(ctx.from,
      () => ctx.peace.downloader(target, 'audio', { allowPreview }));
  } catch (e) {
    // Named cause + doors, never the generic break (live Asake:
    // hunting ack -> "Something broke on my side").
    return R(`🎧 *peacethefirst music engine* — couldn't fetch the full track.\n` +
      `${friendlyError(e)}\n` +
      `▶ Tap Try again, or Preview only if a 30s clip is really what you want.`,
      { buttons: [
        { id: `.play ${query}`.slice(0, 100), text: '🔁 Try again' },
        { id: `.play preview ${query}`.slice(0, 100), text: '⏱️ 30s preview' },
        { id: '.menu', text: '🥷 Menu' }],
        exactButtons: true });
  }
  const size = got.sizeBytes
    ? ` · ${(got.sizeBytes / 1048576).toFixed(1)}MB` : '';
  const receipt = `🎵 *${got.title}*\n` +
    `⏱️ ${got.duration || 'full track'} · ${got.source || 'music'}` +
    `${size}${got.preview ? ' · ⚠️ 30s preview (you asked)' : ' · ✅ full track'}\n` +
    `🎧 peacethefirst music engine`;
  return { ...R(receipt, { buttons: [
      { id: `.lyrics ${query}`.slice(0, 100), text: '📜 Lyrics' },
      { id: `.play ${query}`.slice(0, 100), text: '🔁 Play again' },
      { id: '.menu', text: '🥷 Menu' }] }),
    media: { type: 'audio', url: got.url, caption: receipt,
      receipt: true } };
});
cmd('play', 'downloaders', 'Full song by name/link (never a 29s preview)', dl('audio'), { usage: '.play <song> | .play preview <song>', aliases: ['song', 'ytmp3', 'mp3'] });
cmd('video', 'downloaders', 'Download video by link/name', dl('video'), { usage: '.video <link>', aliases: ['ytmp4', 'mp4', 'yt'] });
for (const [name, label] of [['tiktok','TikTok'],['instagram','Instagram'],['facebook','Facebook'],
  ['twitter','X/Twitter'],['pinterest','Pinterest'],['mediafire','MediaFire'],['download','any site']]) {
  cmd(name, 'downloaders', `Download from ${label}`, guarded(async ctx => {
    if (!/^https?:\/\//.test(ctx.arg)) return R(`Usage: .${name} <link>`);
    const got = await ctx.peace.downloader(ctx.arg, 'video');
    return media('video', got.url, `⬇️ *${got.title}*`);
  }), { usage: `.${name} <link>`, aliases: name === 'instagram' ? ['ig'] : name === 'facebook' ? ['fb'] : name === 'download' ? ['dl'] : [] });
}

// ── Makers ───────────────────────────────────────────────────────────────
cmd('sticker', 'makers', 'Image/video → sticker (reply to media)', ctx =>
  R('', { action: { type: 'sticker' } }), { aliases: ['s'] });
cmd('stickerpack', 'makers', 'Galaxy sticker packs + your own pack', ctx => {
  const sub = (ctx.args[0] || '').toLowerCase();
  const packBtns = [...PACKS.map(p => ({ id: `.stickerpack ${p.id}`, text: `🌌 ${p.name}` })),
    { id: '.stickerpack mine', text: '🎒 My pack' },
    { id: '.stickerpack list', text: '🔢 My numbers' }];
  const packList = { title: '🌌 Sticker packs', sections: [
    { title: 'Galaxy packs', rows: PACKS.map(p => ({ id: `.stickerpack ${p.id}`,
      title: p.name, description: `${p.stickers.length} stickers — ${p.description || ''}` })) },
    { title: 'Your pack', rows: [
      { id: '.stickerpack mine', title: '🎒 My pack', description: 'Send your own pack whole' },
      { id: '.stickerpack list', title: '🔢 My numbers', description: 'Numbered list for remove' }] }] };
  // Extra words never ride a pack door silently: a mistyped door
  // used to send a pack anyway. Name it, send nothing.
  const arity = sub === 'remove' ? 2 : sub === 'events' ? 3
    : (sub === 'find' || sub === 'search') ? 7 : 1;
  if (sub && ctx.args.length > arity)
    return R(`⚠️ Extra words after \`.stickerpack ${sub}\` — nothing sent.\n\n${packsCard()}`,
      { buttons: packBtns, exactButtons: true, list: packList });
  if (!sub) return R(packsCard(), { buttons: packBtns, exactButtons: true, list: packList });
  if (sub === 'search') {
    const q = ctx.args.slice(1).join(' ');
    const hits = searchStickers(q);
    if (!hits.length) return R(`🔎 No sticker matches “${q.slice(0, 40)}” — try thunder, galaxy, savage, welcome. Packs: .stickerpack`,
      { buttons: packBtns, exactButtons: true });
    return R(`🔎 *Sticker search* “${q.slice(0, 40)}”\n` + hits.map(s =>
      `• ${s.label} — pack .stickerpack ${s.packId} · ${s.tags.join(' ')}`).join('\n'),
      { buttons: [...new Set(hits.map(s => s.packId))]
        .map(id => ({ id: `.stickerpack ${id}`, text: `🌌 ${id} pack` })) });
  }
  if (sub === 'events') {
    if (!ctx.isGroup) return R('Group only — sticker events are a group opt-in.');
    if (!ctx.isAdmin && !ctx.isOwner)
      return R('Admins only — event stickers are a group decision.');
    const ev = (ctx.args[1] || '').toLowerCase();
    const v = (ctx.args[2] || '').toLowerCase();
    const g = gset(ctx);
    if (!STICKER_EVENTS[ev] || !['on', 'off'].includes(v))
      return R(`🎨 Event stickers: ${Object.keys(STICKER_EVENTS).map(e =>
        `${e} ${g.stickerEvents?.[e] ? 'on' : 'off'}`).join(' · ')}\nUsage: .stickerpack events welcome|goodbye|celebration|helpful|reminder|moderation on|off`);
    g.stickerEvents = { ...(g.stickerEvents || {}), [ev]: v === 'on' };
    return R(`🎨 ${ev} sticker ${v} for this group.`);
  }
  if (sub === 'add') return R('', { action: { type: 'stickerpackAdd' } });
  // Pack record is arena-scoped (adapter add/mine); ctx.u is the
  // realm record — remove/list must read the same record add wrote.
  if (sub === 'list') return R(userPackListCard(packUser(ctx.peace.db, ctx.from)),
    { buttons: ['.stickerpack mine', '.stickerpack'] });
  if (sub === 'remove') { const r = userPackRemove(packUser(ctx.peace.db, ctx.from), /^\d+$/.test(ctx.args[1] || '') ? Number(ctx.args[1]) : NaN);
    return R(r.ok ? `🗑️ Removed. Your pack: ${r.count} sticker(s).`
      : `⚠️ ${r.why}. \`.stickerpack list\` shows the numbers.`,
      { buttons: ['.stickerpack list', '.stickerpack mine'] }); }
  if (sub === 'mine') return R('', { action: { type: 'stickerpackMine' } });
  if (sub === 'find') {
    const q = ctx.args.slice(1).join(' ');
    const hits = searchStickers(q, { limit: 8 });
    if (!hits.length)
      return R(`🔍 No sticker matches "${q.slice(0, 40) || 'that'}". Try \`.stickerpack find galaxy\`, \`find thunder\` or \`find savage\`.`,
        { buttons: packBtns, exactButtons: true, list: packList });
    return R(`🔍 *Sticker search:* ${q.slice(0, 40)}\n` + hits.map(s =>
      `• ${s.label} — *${s.packId}* pack (\`.stickerpack ${s.packId}\`)`).join('\n'),
      { buttons: [...new Set(hits.map(s => s.packId))]
        .map(id => ({ id: `.stickerpack ${id}`, text: `🌌 ${id}` })) });
  }
  const pack = packById(sub);
  if (!pack) { const shown = /@|\.whatsapp|\d{7,}/.test(sub) ? 'that pack'
    : sub.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').slice(0, 40);
    return R(`⚠️ No pack "${shown}".\n\n${packsCard()}`, { buttons: packBtns, exactButtons: true, list: packList }); }
  return R('', { action: { type: 'stickerpack', pack: pack.id } });
}, { aliases: ['stickers', 'pack'], usage: '.stickerpack [peacethefirst|peacexmd|orisha|savage|mine|list|add|remove <n>|find <words>]' });
cmd('fakecall', 'makers', 'Fake call: saved/replied video loops as camera (smart framing, voice mode, library)', ctx => {
  const p = parseFakeCallArgs(ctx.arg || '');
  if (p.error)
    return R(`📞 ${p.error} — no call was started.\n\`.fakecall settings\` shows every door: set/list/use/delete/preview, on/off, mode, frame, speed, loop, mute, duration, zoom, pos.`,
      { buttons: ['.fakecall settings', '.fakecall list', '.fakecall preview'] });
  return R('', { action: { type: 'fakecall', ...p } });
},
  { aliases: ['fakevideocall', 'videocall'],
    usage: '.fakecall [set|list|use <n>|delete <n>|preview|on|off|mode video|voice|frame smart|fit|fill|blur|stretch|speed|loop|mute|duration|zoom|pos|stop]' });
cmd('livephoto', 'makers', 'Live/motion photo: reply to image (or galaxy art) → 3s zoom clip, long-press plays', ctx =>
  R('', { action: { type: 'livephoto', caption: ctx.arg } }),
  { aliases: ['motionphoto', 'live'], usage: '.livephoto [caption] (reply to image)' });
cmd('toimg', 'makers', 'Sticker → image (reply to sticker)', ctx =>
  R('', { action: { type: 'toimg' } }));
cmd('viewonce', 'makers', 'Reveal view-once (reply to it)', ctx =>
  R('', { action: { type: 'viewonce' } }), { aliases: ['vv', 'rvo'] });
cmd('voalbum', 'makers', 'View-once album: reply to last image/video, collects last 2-10 from that sender', ctx => {
  const a = (ctx.arg || '').trim();
  if (a && (!/^\d+$/.test(a) || +a < 2 || +a > 10))
    return R(`🖼️ Unknown count *${a}* — nothing collected. Usage: .voalbum [2-10] (reply to last image/video)`);
  return R('', { action: { type: 'voalbum', count: a || undefined } });
},
  { aliases: ['viewoncealbum', 'voa'], usage: '.voalbum [2-10]' });
const makerCmd = style => guarded(async ctx => {
  if (!ctx.arg) return R(`Usage: .${style} <text>`);
  const buf = await ctx.peace.maker(ctx.arg, style);
  return { text: '', buttons: [], media: { type: 'image', buffer: buf, caption: ctx.arg } };
});
cmd('logo', 'makers', 'Logo text image', makerCmd('logo'), { usage: '.logo <text>' });
cmd('quotemaker', 'makers', 'Quote image', makerCmd('quote'), { usage: '.quotemaker <text>', aliases: ['qmaker'] });
cmd('meme', 'makers', 'Meme text image', makerCmd('meme'), { usage: '.meme <text>' });
cmd('attp', 'makers', 'Animated-style text sticker image', makerCmd('attp'), { usage: '.attp <text>', aliases: ['ttp'] });
cmd('qr', 'makers', 'QR code for text/link', ctx => !ctx.arg
  ? R('Usage: .qr <text/link>')
  : [...ctx.arg].length > 1000
    ? R(`📷 That text is ${[...ctx.arg].length} characters — over the 1000 cap, no QR made. Shorten it and try again.`)
    : media('image', `https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${encodeURIComponent(ctx.arg)}`, '📷 QR code'),
  { usage: '.qr <text>' });
cmd('fancy', 'makers', 'Fancy unicode text', ctx => {
  if (!ctx.arg) return R('Usage: .fancy <text>');
  if ([...ctx.arg].length > 200)
    return R(`✨ That text is ${[...ctx.arg].length} characters — over the 200 cap, nothing styled. Shorten it and try again.`);
  const map = (s, base) => [...s].map(c => /[a-z]/.test(c) ? String.fromCodePoint(base + c.charCodeAt(0) - 97)
    : /[A-Z]/.test(c) ? String.fromCodePoint(base - 26 + c.charCodeAt(0) - 65) : c).join('');
  return R(`${map(ctx.arg, 0x1D41A)}\n${map(ctx.arg, 0x1D5BA)}\n${[...ctx.arg].map(c => c + '̶').join('')}`);
}, { usage: '.fancy <text>' });
cmd('tts', 'makers', 'Text to voice note', ctx => !ctx.arg
  ? R('Usage: .tts <text>')
  : [...ctx.arg].length > 200
    ? R(`🎙️ That text is ${[...ctx.arg].length} characters — over the 200 cap, no voice note made. Shorten it and try again.`)
    : { text: '', buttons: [], media: { type: 'audio', ptt: true,
        url: `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(ctx.arg)}` } },
  { usage: '.tts <text>' });

// ── Search & tools ───────────────────────────────────────────────────────
cmd('weather', 'search', 'Weather for a city', async ctx => {
  const city = String(ctx.arg || '').trim();
  const doors = ['.weather Lagos', '.weather Abuja', '.weather London'];
  if (!city) return R('🌤️ *Weather* — live conditions for any city: ' +
    'temperature, sky, humidity and wind.\nUsage: .weather <city>\n' +
    '▶ Try: .weather Lagos · .weather Abuja · .weather London',
    { buttons: doors, exactButtons: true });
  let c, area;
  try {
    const j = await getJSON(ctx, `https://wttr.in/${encodeURIComponent(city)}?format=j1`);
    c = j?.current_condition?.[0];
    area = j?.nearest_area?.[0];
  } catch { c = null; }
  // Unknown city / source down / partial payload: one honest, useful
  // reply — never raw JS/source errors, never undefined fields, and
  // the retry doors are working cities, not bare .weather.
  if (!c || c.temp_C === undefined || c.temp_C === null || c.temp_C === '')
    return R(`🌤️ Could not get weather for *${city}* — check the spelling ` +
      '(city name works best, e.g. Lagos, Abuja, London), or tap a city ' +
      'below and try yours again in a bit.\nUsage: .weather <city>',
      { buttons: doors, exactButtons: true });
  const place = [area?.areaName?.[0]?.value, area?.country?.[0]?.value]
    .filter(Boolean).join(', ') || city;
  const bits = [`${c.temp_C}°C`];
  if (c.FeelsLikeC !== undefined && c.FeelsLikeC !== c.temp_C)
    bits.push(`feels ${c.FeelsLikeC}°C`);
  const desc = c.weatherDesc?.[0]?.value;
  if (desc) bits.push(desc);
  if (c.humidity !== undefined) bits.push(`humidity ${c.humidity}%`);
  if (c.windspeedKmph !== undefined)
    bits.push(`wind ${c.windspeedKmph} km/h${c.winddir16Point ? ' ' + c.winddir16Point : ''}`);
  return R(`🌤️ *${place}*: ${bits.join(', ')}`, { buttons: doors });
}, { usage: '.weather <city>' });
cmd('wiki', 'search', 'Wikipedia summary', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .wiki <topic>');
  const j = await getJSON(ctx, `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(ctx.arg.replace(/ /g, '_'))}`);
  return R(`📖 *${j.title}*\n${j.extract?.slice(0, 600) || 'No summary.'}`);
}), { usage: '.wiki <topic>', aliases: ['wikipedia'] });
cmd('define', 'search', 'Dictionary definition', guarded(async ctx => {
  if (!ctx.args[0]) return R('Usage: .define <word>');
  const j = await getJSON(ctx, `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(ctx.args[0])}`);
  const m = j[0].meanings[0];
  return R(`📚 *${j[0].word}* (${m.partOfSpeech}): ${m.definitions[0].definition}`);
}), { usage: '.define <word>' });
cmd('translate', 'search', 'Translate text', guarded(async ctx => {
  const [lang, ...rest] = ctx.args;
  if (!lang || !rest.length) return R('Usage: .translate <lang> <text>  e.g. .translate yo hello');
  const j = await getJSON(ctx, `https://api.mymemory.translated.net/get?q=${encodeURIComponent(rest.join(' '))}&langpair=en|${lang}`);
  return R(`🌍 ${j.responseData.translatedText}`);
}), { usage: '.translate <lang> <text>', aliases: ['tr'] });
cmd('lyrics', 'search', 'Song lyrics', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .lyrics <artist - song>');
  const j = await getJSON(ctx, `https://lrclib.net/api/search?q=${encodeURIComponent(ctx.arg)}`);
  if (!j[0]?.plainLyrics) return R('Lyrics not found.');
  return R(`🎤 *${j[0].trackName} — ${j[0].artistName}*\n${j[0].plainLyrics.slice(0, 1500)}`);
}), { usage: '.lyrics <song>' });
cmd('crypto', 'trading', 'Live crypto price $/₦ + 24h — .crypto btc · desk: .desk', guarded(async ctx => {
  const id = coinId(ctx.args[0] || 'btc');
  if (!id) return R('🪙 *.crypto <coin>* — btc · eth · sol · bnb · xrp · doge…\nFull desk: .desk · portfolio: .portfolio add btc 0.01',
    { buttons: [{ label: '📈 Trading desk', id: '.desk' }, { label: '💼 Portfolio', id: '.portfolio' }] });
  const j = await getJSON(ctx, `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd,ngn&include_24hr_change=true`);
  if (!j[id]) return R(`🪙 Unknown coin “${ctx.args[0]}”. Try .crypto btc · .crypto eth · .crypto sol — or .desk for the board.`,
    { buttons: [{ label: '📈 Trading desk', id: '.desk' }, { label: '🪙 BTC price', id: '.crypto btc' }] });
  const c = j[id].usd_24h_change;
  const tick = SYM[id] || id.toUpperCase();
  return R(`🪙 *${tick}* ${fmtUsd(j[id].usd)} · ₦${Math.round(j[id].ngn).toLocaleString()} · 24h ${c >= 0 ? '🟢 +' : '🔴 '}${Number.isFinite(c) ? c.toFixed(2) : '0.00'}%\nPaper-trade it: .portfolio add ${tick.toLowerCase()} ${exampleQty(j[id].usd)} (≈$100) · board: .desk`,
    { buttons: [{ label: '📈 Trading desk', id: '.desk' }, { label: '💼 My portfolio', id: '.portfolio' },
      { label: '💱 FX rates', id: '.forex' }, { label: '🥇 Gold', id: '.goldprice' }] });
}), { usage: '.crypto <coin> — btc/eth/sol…', aliases: ['coin', 'coins', 'cryptoprice'] });
cmd('news', 'search', 'Top tech headlines', guarded(async ctx => {
  const j = await getJSON(ctx, 'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=5');
  return R('📰 *Headlines*\n' + j.hits.map((h, i) => `${i + 1}. ${h.title}`).join('\n'));
}));
cmd('ai', 'search', 'Ask the AI brain — embodied: knows Peace body/state, runs safe tools', guarded(async ctx => {
  if (!ctx.arg) return R('🤖 I am Peace-xmd itself — ask me about my systems, your state, or say what you need done. Usage: .ai <question>');
  const system = embodiedSystem(ctx, ctx.arg);
  const ask = prompt => aiComplete(prompt, { fetchImpl: ctx.peace.fetch,
    order: ctx.peace.db.settings?.aiProviders, system, maxTokens: 800 });
  let out = await ask(ctx.arg.slice(0, 2000));
  if (!out) return aiDownReply();
  // One validated safe tool round-trip through the real engine.
  const tool = parseToolRequest(out.text);
  if (tool) {
    const ran = await runSafeTool(ctx, tool);
    if (ran) {
      const explained = await ask(
        `User asked: ${ctx.arg.slice(0, 500)}\nI ran ${tool} for them. Result:\n${ran.text}\n` +
        'Answer the user using that real result. Do not request another tool.');
      const head = explained ? `🤖 ${explained.text.slice(0, 1500)}\n` : '';
      return { ...ran, text: head + ran.text, exactButtons: true,
        ...(ran.media?.caption
          ? { media: { ...ran.media, caption: head + ran.media.caption } } : {}) };
    }
    out = await ask(ctx.arg.slice(0, 2000) +
      '\n(That tool could not run — answer without it, name the real command.)');
    if (!out) return aiDownReply();
  }
  return R(`🤖 ${scrubEnvLeak(out.text).slice(0, 2000)}`);
}), { usage: '.ai <question>', aliases: ['gpt', 'ask'] });
cmd('calc', 'tools', 'Calculator', ctx => {
  if (ctx.arg.length > 100)
    return R(`🧮 That expression is ${ctx.arg.length} characters — over the 100 cap, nothing calculated. Shorten it and try again.`);
  if (!/^[\d+\-*/(). %]+$/.test(ctx.arg)) return R('Usage: .calc 2+3*4');
  try { const v = Function(`"use strict";return(${ctx.arg})`)();
    if (typeof v !== 'number' || !Number.isFinite(v))
      return R(`🧮 ${ctx.arg} is undefined — no finite answer (division by zero or overflow). Nothing calculated.`);
    return R(`🧮 ${ctx.arg} = *${v}*`); }
  catch { return R('Bad expression.'); }
}, { usage: '.calc <expr>' });
cmd('b64', 'tools', 'Base64 encode', ctx => [...ctx.arg].length > 1000
  ? R(`🔤 That text is ${[...ctx.arg].length} characters — over the 1000 cap, nothing encoded. Shorten it and try again.`)
  : R(Buffer.from(ctx.arg).toString('base64') || 'Usage: .b64 <text>'));
cmd('unb64', 'tools', 'Base64 decode', ctx => {
  const a = (ctx.arg || '').trim();
  if (a.length > 2000)
    return R(`🔤 That input is ${a.length} characters — over the 2000 cap, nothing decoded. Shorten it and try again.`);
  if (!a || !/^[A-Za-z0-9+/]+={0,2}$/.test(a) || a.length % 4 === 1)
    return R('⚠️ Not valid base64 — nothing decoded. Usage: .unb64 <base64>');
  return R(Buffer.from(a, 'base64').toString() || 'Usage: .unb64 <text>');
});
cmd('hash', 'tools', 'SHA-256 hash', ctx => ctx.arg
  ? R(createHash('sha256').update(ctx.arg).digest('hex'))
  : R('Usage: .hash <text> — nothing hashed.'), { usage: '.hash <text>' });
cmd('uuid', 'tools', 'Random UUID', () => R(randomUUID()));
cmd('password', 'tools', 'Strong password', ctx => {
  if (ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing generated. Usage: .password [length 8-64]`);
  if (ctx.args[0] && (!/^\d+$/.test(ctx.args[0]) || +ctx.args[0] < 8 || +ctx.args[0] > 64))
    return R('Usage: .password [length 8-64] — nothing generated.');
  const n = ctx.args[0] ? +ctx.args[0] : 16;
  return R(`🔐 ${randomBytes(n).toString('base64url').slice(0, n)}`);
});
cmd('time', 'tools', 'Current time (Lagos)', () => R(`🕐 ${new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })} WAT`));
cmd('runtime', 'tools', 'Bot uptime', ctx => {
  const s = Math.floor((Date.now() - ctx.peace.startedAt) / 1000);
  return R(`⏱️ Uptime ${Math.floor(s / 3600)}h ${Math.floor(s % 3600 / 60)}m ${s % 60}s · ${Object.keys(ctx.peace.db.users).length} users`);
}, { aliases: ['uptime'] });
cmd('owner', 'tools', 'Bot owner', ctx => R(`🥷 Peace-xmd by peacethefirst${ctx.peace.owner ? `\nOwner: @${ctx.peace.owner.split('@')[0]}` : ''}`,
  { mentions: ctx.peace.owner ? [ctx.peace.owner] : [] }));
cmd('pills', 'tools', 'Owner business vcard with interaction pills (DM)', ctx => {
  // Pills are DM-only: in a channel/broadcast/status chat there is
  // no sender DM to deliver to, so refuse in words and send no
  // action — the old reply claimed "tap a pill" into the channel
  // while the adapter silently refused behind it.
  if (/@(newsletter|broadcast)$/.test(String(ctx.chat || '')))
    return R('🪪 Business card pills work in DM only — message me directly for the card.',
      { buttons: [], exactButtons: true });
  // The card carries the OWNER's number: only the owner may name it.
  // A member naming it could dress the owner's number as a bank/support.
  // Clean before capping: control/bidi padding must not eat the
  // name budget, and a raw phone/JID never becomes the card name.
  const rawNamed = String(ctx.arg || '').trim();
  const named = cleanBizName(ctx.arg);
  const name = ctx.isOwner && named ? named : undefined;
  const note = rawNamed && !ctx.isOwner
    ? ' The card name is owner-only, so the default owner card was sent instead.'
    : rawNamed && !named
      ? ' That name could not be used on a card, so the default owner card was sent instead.' : '';
  // Neutral claim: delivery may land as the plain-card fallback
  // (pills unavailable, noted in the DM) — "tap a pill" would be
  // false then. The pills speak for themselves when present.
  return R((ctx.isGroup
    ? '📇 Business card sent to your DM.'
    : '📇 Business card sent.') + note,
    { action: { type: 'bizcard', name },
      buttons: ['.pills', '.menu tools', '.house'], exactButtons: true });
}, { aliases: ['bizcard', 'business', 'vcard'], usage: '.pills [name]' });
cmd('adminbadge', 'group', 'Admin badge + member label in this group (owner)', ctx => {
  const parsed = parseAdminBadge(ctx.arg);
  const db = ctx.peace?.db;
  const prev = readAdminBadge(db, ctx.chat);
  // Exact state-aware buttons: the generic filler used to add the
  // opposite toggle back, so an ON reply offered Badge off AND on.
  const doors = (on, last = '.adminbadge status') =>
    [on ? '.adminbadge off' : '.adminbadge on',
     '.adminbadge gold', '.adminbadge crown', last];
  if (parsed.status) {
    // No action: status reads state, it must not re-apply a label.
    return R(prev
      ? `🏅 *Admin badge ${prev.on ? 'ON' : 'OFF'}* in this group${prev.label ? ` · label: ${prev.label}` : ''}\n` +
        (prev.on ? 'Shows on the bot in the member list wherever it is admin.'
                 : 'Badge hidden. Tap Badge on to show it again with the same label.')
      : '🏅 *Admin badge* — nothing set in this group yet. Tap Badge on, or wear a gold label.',
      { buttons: doors(!!prev?.on, '.adminbadge clear'), exactButtons: true });
  }
  if (parsed.clear) {
    clearAdminBadge(db, ctx.chat);
    return R('🏅 *Admin badge cleared* — member label removed in this group.\nTap Badge on to wear it again.',
      { action: { type: 'adminbadge', on: false, label: '' },
        buttons: doors(false), exactButtons: true });
  }
  const on = parsed.on;
  // No label named: keep the label already worn in this group
  // (off -> on must not reset a gold/custom label to the default).
  const label = parsed.label ?? prev?.label;
  recordAdminBadge(db, ctx.chat, { on, label });
  return R(`🏅 *Admin badge ${on ? 'ON' : 'OFF'}*${label ? ` · label: ${label}` : ''}\n` +
    (on ? 'Shows on the bot in the member list wherever it is admin.'
        : 'Badge hidden. Tap Badge on to show it again with the same label.') +
    '\nGold label: .adminbadge gold · Crown: .adminbadge crown · Clear: .adminbadge clear',
    { action: { type: 'adminbadge', on, label },
      buttons: doors(on), exactButtons: true });
}, { aliases: ['badge', 'goldlabel'], usage: '.adminbadge on|off [label] · .adminbadge gold|crown|royal [name] · .adminbadge status|clear', ownerOnly: true, groupOnly: true });
cmd('repo', 'tools', 'Source code', () => R('💻 https://github.com/Oluwacutyp/Peace-xmd'));
cmd('afk', 'tools', 'Set AFK status', ctx => {
  // One line, capped: AFK text is echoed to anyone who mentions
  // you, so a wall / fake-owner line must never be stored.
  const clean = (ctx.arg || 'away').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ').trim() || 'away';
  if ([...clean].length > 200)
    return R(`💤 That AFK text is ${[...clean].length} characters — over the 200 cap, nothing was set. Shorten it and try again.`);
  ctx.u.afk = clean;
  return R(`💤 ${ctx.name} is AFK: ${ctx.u.afk}`);
});
cmd('remind', 'tools', 'Set a reminder', ctx => {
  const m = ctx.arg.match(/^(\d+)([smh])\s+(.+)$/);
  const ms = m ? +m[1] * { s: 1e3, m: 60e3, h: 3600e3 }[m[2]] : 0;
  if (!m || !(ms >= 1000) || ms > 30 * 24 * 3600e3)
    return R('Usage: .remind 10m <text> — between 1s and 30 days (720h). No reminder set.');
  if (m[3].length > 500)
    return R('⏰ Reminder text too long (max 500 chars) — no reminder set.');
  const gate = boundedQueuePush(ctx.peace.db, 'reminders',
    { at: Date.now() + ms, chat: ctx.chat, from: ctx.from, text: m[3] });
  if (gate !== 'ok')
    return R(gate === 'per-user'
      ? `⏰ Reminder limit reached (${QUEUE_PER_USER} pending) — no reminder set.`
      : '⏰ Reminder queue full — no reminder set, try again later.');
  return R(`⏰ Reminder in ${m[1]}${m[2]}: ${m[3]}`);
}, { usage: '.remind 10m <text>' });
const RESERVED_NOTE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
cmd('setnote', 'tools', 'Save a group note', ctx => {
  const [key, ...rest] = ctx.args;
  if (!key || !rest.length) return R('Usage: .setnote <key> <text>');
  if (RESERVED_NOTE_KEYS.has(key.toLowerCase()))
    return R(`📝 *${key}* is a reserved note name — nothing saved. Pick another key: .setnote <key> <text>`);
  if (key.length > NOTE_KEY_MAX)
    return R(`📝 Note key too long (max ${NOTE_KEY_MAX} chars) — nothing saved.`);
  const text = rest.join(' ');
  if (text.length > NOTE_TEXT_MAX)
    return R(`📝 Note text too long (max ${NOTE_TEXT_MAX} chars) — nothing saved.`);
  const notes = sanitizeNotes(gset(ctx));
  const k = key.toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(notes, k)
      && Object.keys(notes).length >= NOTE_MAX)
    return R(`📝 Note limit reached (${NOTE_MAX} per group) — nothing saved. Delete one: .delnote <key>`);
  notes[k] = text;
  return R(`📝 Note *${key}* saved.`);
}, { usage: '.setnote <key> <text>' });
cmd('getnote', 'tools', 'Read a group note', ctx => {
  if (!ctx.args[0]) return R('Usage: .getnote <key> — see keys with .notes');
  const notes = sanitizeNotes(gset(ctx));
  const key = ctx.args[0].toLowerCase();
  const note = Object.prototype.hasOwnProperty.call(notes, key) ? notes[key] : undefined;
  return R(typeof note === 'string' && note ? `📝 ${note}` : 'No such note. .notes');
}, { usage: '.getnote <key>' });
cmd('notes', 'tools', 'List notes', ctx => {
  const keys = Object.keys(sanitizeNotes(gset(ctx)));
  return R(keys.length ? `📝 Notes: ${keys.join(', ')}` : 'No notes yet. .setnote <key> <text>');
});
cmd('delnote', 'tools', 'Delete a note', ctx => {
  const notes = sanitizeNotes(gset(ctx));
  const key = (ctx.args[0] || '').toLowerCase();
  if (!key) return R('Usage: .delnote <key> — see keys with .notes');
  if (!Object.prototype.hasOwnProperty.call(notes, key)) return R('No such note.');
  delete notes[key];
  return R(`🗑️ Note *${key}* deleted.`);
}, { usage: '.delnote <key>' });

// ── Group admin ──────────────────────────────────────────────────────────
const act = (type, extra = {}) => ({ type, ...extra });
// Tag actions carry the message themselves; reply text '' so the
// group does not get the words twice (plain + mention wall).
const tagCmd = (name, label) => cmd(name, 'group', label, ctx =>
  [...ctx.arg].length > 700
    ? R(`📣 That message is ${[...ctx.arg].length} characters — over the 700 cap, nobody was tagged. Shorten it and try again.`)
    : R('', { action: act(name, { text: ctx.arg }) }),
  { groupOnly: true, adminOnly: true, usage: `.${name} <message>` });
tagCmd('tagall', 'Tag everyone');
tagCmd('hidetag', 'Hidden tag everyone');
for (const [name, type, label] of [['kick','remove','kicked'],['add','add','added'],
  ['promote','promote','promoted'],['demote','demote','demoted']]) {
  cmd(name, 'group', `${label} a member`, ctx => {
    // Live 2027-01-01: ".promote admin" digit-stripped a word into
    // the empty JID and hung the participants query. Targets now
    // resolve as mention → replied-to author → me/admin (promote/
    // demote) → typed number; a word alone names nobody.
    const { targets } = resolveGroupTargets(ctx,
      { selfWords: name === 'promote' || name === 'demote' });
    // Owner/bot are never kick/demote targets — a stray mention
    // used to fire a remove action at the owner themselves. The
    // sender is never a kick target either (mention, own typed
    // number, or quoting yourself): .fban/.kickall already refuse
    // self, and a claimed self-kick is a false success. Demote
    // keeps its deliberate .demote me door.
    const guarded = name === 'kick'
      ? targets.filter(t => t !== ctx.peace.owner && t !== ctx.botJid
          && t !== ctx.from)
      : name === 'demote'
        ? targets.filter(t => t !== ctx.peace.owner && t !== ctx.botJid)
        : targets;
    if (targets.length && !guarded.length) return R(
      name === 'kick'
        ? '🛡️ The owner, Peace itself and you yourself cannot be kicked — nothing changed.'
        : `🛡️ The owner and Peace itself cannot be ${label} — nothing changed.`,
      { buttons: ['.admins', '.groupinfo', '.menu group'], exactButtons: true });
    if (!guarded.length) return R(
      `👥 Who should be ${label}?\n` +
      `• .${name} @user — mention them\n` +
      `• reply to their message with .${name}\n` +
      (name === 'promote' || name === 'demote'
        ? `• .${name} me — yourself\n` : '') +
      `• .${name} 2348012345678 — by number`,
      { buttons: ['.admins', '.groupinfo', '.menu group'] });
    return R(`✅ ${guarded.map(t => '@' + t.split('@')[0]).join(' ')} ${label}.` +
      (guarded.length < targets.length ? ' (owner/bot/you skipped)' : ''),
      { mentions: guarded, action: act('participants', { op: type, targets: guarded }) });
  }, { groupOnly: true, adminOnly: true, usage: `.${name} @user` });
}
const settingCmd = (name, desc, setting, claim, opposite) =>
  cmd(name, 'group', desc, ctx => ctx.arg
    ? R(`⚠️ .${name} takes no target — it acts on the whole group. Nothing changed. To act on a person: .kick/.warn @user.`,
        { buttons: [`.${name}`, '.gcsettings', '.groupinfo'], exactButtons: true })
    : R(claim, { action: act('groupSetting', { setting }),
        buttons: [`.${opposite}`, '.gcsettings', '.groupinfo'], exactButtons: true }),
    { groupOnly: true, adminOnly: true });
settingCmd('mute', 'Only admins can send', 'announcement', '🔇 Group muted (admins only).', 'unmute');
settingCmd('unmute', 'Everyone can send', 'not_announcement', '🔊 Group unmuted.', 'mute');
settingCmd('lock', 'Lock group info edits', 'locked', '🔒 Group locked.', 'unlock');
settingCmd('unlock', 'Unlock group info edits', 'unlocked', '🔓 Group unlocked.', 'lock');
// WhatsApp caps: subject 25, description 512. Over-cap is refused
// in words here, never sent to fail (or silently truncate) there.
cmd('setname', 'group', 'Set group name', ctx => !ctx.arg
  ? R('Usage: .setname <name>')
  : [...ctx.arg].length > 25
    ? R(`✏️ That name is ${[...ctx.arg].length} characters — WhatsApp group names cap at 25, nothing changed.`)
    : R(`✏️ Group name → *${ctx.arg}*`, { action: act('groupSubject', { value: ctx.arg }),
        buttons: ['.groupinfo', '.gcsettings'], exactButtons: true }),
  { groupOnly: true, adminOnly: true, usage: '.setname <name>' });
cmd('setdesc', 'group', 'Set group description', ctx => !ctx.arg
  ? R('Usage: .setdesc <text>')
  : [...ctx.arg].length > 512
    ? R(`✏️ That description is ${[...ctx.arg].length} characters — WhatsApp caps it at 512, nothing changed.`)
    : R('✏️ Description updated.', { action: act('groupDescription', { value: ctx.arg }),
        buttons: ['.groupinfo', '.gcsettings'], exactButtons: true }),
  { groupOnly: true, adminOnly: true, usage: '.setdesc <text>' });
cmd('grouplink', 'group', 'Get invite link', () => R('', { action: act('groupLink') }),
  { groupOnly: true, adminOnly: true, aliases: ['link'] });
cmd('revoke', 'group', 'Reset invite link', ctx => ctx.arg
  ? R(`♻️ .revoke takes no target — it resets this group's invite link. Nothing changed. Bare .revoke resets it.`)
  : R('♻️ Invite link reset — old link is dead. New one: .grouplink', { action: act('groupRevoke') }),
  { groupOnly: true, adminOnly: true });
cmd('delete', 'group', 'Delete replied message', ctx => ctx.arg
  ? R(`🗑️ .delete takes no target — it deletes the message you reply to. Nothing changed. Reply to a message with bare .delete.`)
  : !ctx.quotedFrom
    ? R('🗑️ Reply to the message you want deleted with bare .delete — nothing was deleted.')
    : R('', { action: act('deleteQuoted') }),
  { groupOnly: true, adminOnly: true, aliases: ['del'] });
const reasonOf = ctx => ctx.arg.replace(/@\d+/g, '').trim().slice(0, 200);
cmd('warn', 'group', 'Warn a member (3 = kick)', ctx => {
  const all = resolveGroupTargets(ctx).targets;
  // Self-warns counted too: three .warn @self hit the limit and
  // kicked the sender. Sender is never a warn target.
  const targets = all.filter(t => t !== ctx.peace.owner && t !== ctx.botJid
    && t !== ctx.from);
  if (all.length && !targets.length)
    return R('🛡️ The owner, Peace itself and you yourself cannot be warned — nothing changed.');
  if (!targets.length) return R('⚠️ Who gets the warning? .warn @user, or reply to their message with .warn');
  const g = gset(ctx), limit = warnLimitOf(g), kicked = [], lines = [];
  for (const t of targets) {
    const n = bumpWarn(g, t);
    if (n >= limit) { clearWarn(g, t); kicked.push(t);
      lines.push(`🚫 @${t.split('@')[0]} hit ${limit} warnings — kicked.`); }
    else lines.push(`⚠️ @${t.split('@')[0]} warning ${n}/${limit}`);
  }
  const reason = reasonOf(ctx);
  return R(lines.join('\n') + (reason ? `\nReason: ${reason}` : '') +
    (targets.length < all.length ? '\n(owner/bot/you skipped)' : ''),
    { mentions: targets,
      ...(kicked.length ? { action: act('participants', { op: 'remove', targets: kicked }) } : {}) });
}, { groupOnly: true, adminOnly: true, usage: '.warn @user [reason]' });
cmd('warnings', 'group', 'Check warnings · moderation review queue (admin)', ctx => {
  const sub = (ctx.args[0] || '').toLowerCase();
  if (['queue', 'approve', 'dismiss'].includes(sub)) {
    if (!ctx.isAdmin && !ctx.isOwner)
      return R('🛡️ The moderation review queue is admin-only — it shows what the guards did and why.');
    const g = gset(ctx);
    if (sub === 'queue') {
      const pending = ensureModQueue(g).filter(e => e.status === 'pending');
      if (!pending.length)
        return R('🛡️ *Moderation review queue* — nothing pending. Every guard delete/warn/kick lands here for review.');
      return R('🛡️ *Moderation review queue* — ' + pending.length +
        ' pending\n' + pending.slice(-10).map(e =>
          `• ${e.id} · ${e.rule} → ${e.action} · @${String(e.from).split('@')[0]}` +
          `${e.warns ? ` · warn ${e.warns}` : ''}${e.snippet ? ` · “${e.snippet}”` : ''}`).join('\n') +
        '\n.warnings approve <id> (stands) · .warnings dismiss <id> (hands one warn back)',
        { mentions: pending.slice(-10).map(e => e.from) });
    }
    const e = reviewModEntry(g, ctx.args[1] || '',
      sub === 'approve' ? 'approved' : 'dismissed');
    if (!e) return R(`🛡️ No pending review “${String(ctx.args[1] || '').slice(0, 40)}” — .warnings queue lists ids. Nothing changed.`);
    return R(sub === 'approve'
      ? `✅ Review ${e.id} approved — ${e.rule} → ${e.action} stands.`
      : `↩️ Review ${e.id} dismissed — one warn handed back to @${String(e.from).split('@')[0]} (now ${warnCount(g, e.from)}/${warnLimitOf(g)}).`,
      { mentions: [e.from] });
  }
  if (ctx.arg && !ctx.mentions.length)
    return R(`⚠️ Unknown target *${ctx.arg.slice(0, 60)}* — warnings are checked by mention. Usage: .warnings [@user] (bare = yours)`);
  const targets = ctx.mentions.length ? [...new Set(ctx.mentions)] : [ctx.from];
  const g = gset(ctx);
  return R(targets.map(t =>
    `⚠️ @${t.split('@')[0]}: ${warnCount(g, t)}/${warnLimitOf(g)} warnings`).join('\n'),
    { mentions: targets });
}, { groupOnly: true });
cmd('resetwarn', 'group', 'Clear warnings', ctx => {
  const targets = resolveGroupTargets(ctx).targets;
  if (!targets.length) return R('✅ Whose warnings? .resetwarn @user, or reply to their message with .resetwarn');
  for (const t of targets) clearWarn(gset(ctx), t);
  return R(`✅ Warnings cleared for ${targets.map(t => '@' + t.split('@')[0]).join(' ')}`,
    { mentions: targets });
}, { groupOnly: true, adminOnly: true });
// Anti-link: ONE control, four modes. .deletelinks/.antilinkkick are
// aliases onto modes (see consolidation below) with old semantics kept.
cmd('antilink', 'group', 'Anti-link mode: off|warn|delete|kick', ctx => {
  const g = gset(ctx), invoked = ctx.cmd || 'antilink';
  const a = (ctx.args[0] || '').toLowerCase();
  const modeNow = antilinkMode(g);
  const card = head => { const cur = antilinkMode(g); return R(`${head}\n🛡️ Anti-link mode: *${cur}* — ${ANTILINK_MODE_DESC[cur]}` +
    `\nModes: ${ANTILINK_MODES.map(m => `.antilink ${m}`).join(' · ')}` +
    (cur === 'kick' ? `\nKick at ${warnLimitOf(g)} warnings (.setwarncount)` : ''),
    { buttons: ANTILINK_MODES.map(m => ({ label: `${m === cur ? '●' : '○'} ${m}`, id: `.antilink ${m}` })),
      exactButtons: true }); };
  if (invoked === 'deletelinks') {
    if (ctx.args.length > 1 || !['on', 'off', 'status'].includes(a))
      return R(`🛡️ Delete-links is ${modeNow === 'delete' ? 'on' : 'off'} (anti-link mode ${modeNow}) — nothing changed. Use .deletelinks on, .deletelinks off or .deletelinks status.`,
        { buttons: [modeNow === 'delete' ? '.deletelinks off' : '.deletelinks on', '.antilink'],
          exactButtons: true });
    if (a === 'status')
      return R(`🛡️ Delete-links: ${modeNow === 'delete' ? 'on' : 'off'} (anti-link mode ${modeNow}) — nothing changed.`,
        { buttons: [modeNow === 'delete' ? '.deletelinks off' : '.deletelinks on', '.antilink'],
          exactButtons: true });
    if (!['on', 'off'].includes(a))
      return R(`Usage: .deletelinks on|off (now: ${modeNow === 'delete' ? 'on' : 'off'} — anti-link mode ${modeNow})`);
    if (a === 'on') { setAntilinkMode(g, 'delete');
      return R('🛡️ Delete-links on — links are removed silently (anti-link mode: delete).'); }
    if (modeNow === 'delete') setAntilinkMode(g, 'warn');
    return R('⚪ Delete-links off — anti-link warning mode stays as set (.antilink).');
  }
  if (invoked === 'antilinkkick') {
    if (ctx.args.length > 1 || !['on', 'off', 'status'].includes(a))
      return R(`🛡️ Anti-link-kick is ${modeNow === 'kick' ? 'on' : 'off'} (kick at ${warnLimitOf(g)} warnings) — nothing changed. Use .antilinkkick on, .antilinkkick off or .antilinkkick status.`,
        { buttons: [modeNow === 'kick' ? '.antilinkkick off' : '.antilinkkick on', '.antilink'],
          exactButtons: true });
    if (a === 'status')
      return R(`🛡️ Anti-link-kick: ${modeNow === 'kick' ? 'on' : 'off'} (kick at ${warnLimitOf(g)} warnings) — nothing changed.`,
        { buttons: [modeNow === 'kick' ? '.antilinkkick off' : '.antilinkkick on', '.antilink'],
          exactButtons: true });
    if (!['on', 'off'].includes(a))
      return R(`Usage: .antilinkkick on|off (now: ${modeNow === 'kick' ? 'on' : 'off'}, kick at ${warnLimitOf(g)} warnings)`);
    if (a === 'on') { setAntilinkMode(g, 'kick');
      return R(`🛡️ Anti-link-kick on — link posters are warned, kicked at ${warnLimitOf(g)} warnings.`); }
    if (modeNow === 'kick') setAntilinkMode(g, g.antilink ? 'warn' : 'off');
    return R('⚪ Anti-link-kick off.');
  }
  if (!a || a === 'status') return card('🛡️ *Anti-link*');
  const mode = a === 'on' ? 'warn' : a; // legacy .antilink on = warn
  if (ctx.args.length > 1 || !ANTILINK_MODES.includes(mode))
    return R(`Usage: .antilink off|warn|delete|kick (now: ${modeNow}) — nothing changed.`);
  setAntilinkMode(g, mode);
  return card(mode === 'off' ? '⚪ Anti-link off.' : `🛡️ Anti-link ${mode} mode on.`);
}, { groupOnly: true, adminOnly: true, usage: '.antilink off|warn|delete|kick' });
for (const [name, label] of [['antibadword','Anti-badword'],
  ['welcome','Welcome messages'],['goodbye','Goodbye messages']]) {
  cmd(name, 'group', `${label} on/off`, ctx => {
    const g = gset(ctx), cur = !!g[name];
    const on = (ctx.args[0] || '').toLowerCase();
    const doors = [`.${name} ${cur ? 'off' : 'on'}`, `.${name} status`];
    if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
      return R(`${label} is ${cur ? 'on' : 'off'} — nothing changed. Use .${name} on, .${name} off or .${name} status.`,
        { buttons: doors, exactButtons: true });
    if (!on || on === 'status')
      return R(`${label}: ${cur ? 'on' : 'off'} — nothing changed.`,
        { buttons: [doors[0], '.gcsettings'], exactButtons: true });
    g[name] = on === 'on';
    return R(`${on === 'on' ? '🛡️' : '⚪'} ${label} ${on}.`,
      { buttons: [`.${name} ${on === 'on' ? 'off' : 'on'}`, `.${name} status`],
        exactButtons: true });
  }, { groupOnly: true, adminOnly: true, usage: `.${name} on|off|status` });
}
cmd('poll', 'group', 'Create a poll (--hide --add --ends 24h --multi 2 --quote image)', ctx => {
  const poll = parsePollArgs(ctx.arg);
  if (poll.error) return R(poll.error + '\nExample: .poll Best food? | Jollof | Suya --hide --ends 24h');
  return R('', { action: act('poll', { poll }) });
}, { groupOnly: true, usage: '.poll Q? | A | B [--hide] [--add] [--ends 24h] [--quote image]' });
cmd('groupinfo', 'group', 'Group information', () => R('', { action: act('groupInfo') }), { groupOnly: true });
cmd('admins', 'group', 'List group admins', () => R('', { action: act('groupAdmins') }), { groupOnly: true });

// ── Owner ────────────────────────────────────────────────────────────────
cmd('mode', 'owner', 'Bot mode public/self', ctx => {
  const cur = ctx.peace.db.settings.mode === 'self' ? 'self' : 'public';
  const doors = (m, except = '') => [`.mode ${m === 'self' ? 'public' : 'self'}`, ...(except === 'status' ? ['.house'] : ['.mode status']), '.menu'];
  const m = (ctx.args[0] || 'status').toLowerCase();
  if (ctx.args.length > 1 || !['public', 'self', 'status'].includes(m))
    return R(`⚙️ Mode is *${cur}* — nothing changed. Use .mode public (everyone may command) or .mode self (only owner commands run); .mode status reads it back.`,
      { buttons: doors(cur), exactButtons: true });
  if (m === 'status')
    return R(`⚙️ Mode: *${cur}*${cur === 'self' ? ' — only owner commands run' : ' — everyone may command'}. Tap below to switch, nothing changes until you do.`,
      { buttons: doors(cur, 'status'), exactButtons: true });
  ctx.peace.db.settings.mode = m;
  return R(`⚙️ Mode: *${m}*${m === 'self' ? ' — only owner commands run' : ' — everyone may command'}.`,
    { buttons: doors(m), exactButtons: true });
}, { ownerOnly: true, usage: '.mode public|self|status' });
// .ban is LOCAL to this group (admin act). Federation-wide is .fban —
// a separate deliberate command, never auto-escalated. Owner DM .ban is
// the bot-wide ban.
cmd('ban', 'group', 'Ban user from THIS group only (.fban = federation-wide)', ctx => {
  const all = resolveGroupTargets(ctx).targets;
  if (!all.length) return R('🚫 Who is banned from this group?\n' +
    '• .ban @user — mention them\n• reply to their message with .ban\n' +
    '• .ban 2348012345678 — by number\n' +
    'Local ban only; federation-wide is .fban @user <reason>. Usage: .ban @user — nothing done.',
    { buttons: ['.admins', '.menu group'] });
  const targets = all.filter(t => t !== ctx.peace.owner && t !== ctx.botJid
    && t !== ctx.from);
  if (!targets.length) return R('🛡️ The owner, Peace itself and you yourself cannot be banned — nothing changed.');
  const reason = reasonOf(ctx);
  const tail = (reason ? `\nReason: ${reason}` : '') +
    (targets.length < all.length ? '\n(owner/bot/you skipped)' : '');
  if (!ctx.isGroup) {
    if (!ctx.isOwner) return R('Owner only in DM. In a group, admins .ban locally.');
    ctx.peace.db.banned = jidList(ctx.peace.db.banned);
    for (const t of targets)
      if (!ctx.peace.db.banned.includes(t)) ctx.peace.db.banned.push(t);
    return R(`🚫 ${targets.map(t => '@' + t.split('@')[0]).join(' ')} banned from the bot.${tail}`,
      { mentions: targets });
  }
  if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only.');
  const g = gset(ctx); g.banned = jidList(g.banned);
  for (const t of targets) if (!g.banned.includes(t)) g.banned.push(t);
  return R(`🚫 ${targets.map(t => '@' + t.split('@')[0]).join(' ')} banned from this group (local only — other groups unaffected; .fban for federation-wide).${tail}`,
    { mentions: targets, action: act('participants', { op: 'remove', targets }) });
}, { usage: '.ban @user [reason]' });
cmd('unban', 'group', 'Lift local group ban (owner DM: bot-wide)', ctx => {
  const targets = resolveGroupTargets(ctx).targets;
  if (!targets.length) return R('✅ Who is unbanned? .unban @user, or reply to their message with .unban');
  if (!ctx.isGroup) {
    if (!ctx.isOwner) return R('Owner only in DM.');
    ctx.peace.db.banned = jidList(ctx.peace.db.banned);
    const before = ctx.peace.db.banned.length;
    ctx.peace.db.banned = ctx.peace.db.banned.filter(x => !targets.includes(x));
    return R(ctx.peace.db.banned.length < before
      ? `✅ ${targets.map(t => '@' + t.split('@')[0]).join(' ')} unbanned.`
      : `✅ ${targets.map(t => '@' + t.split('@')[0]).join(' ')} was not banned — nothing changed.`,
      { mentions: targets });
  }
  if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only.');
  const g = gset(ctx);
  g.banned = jidList(g.banned);
  const before = g.banned.length;
  g.banned = g.banned.filter(x => !targets.includes(x));
  return R(g.banned.length < before
    ? `✅ ${targets.map(t => '@' + t.split('@')[0]).join(' ')} unbanned in this group.`
    : `✅ ${targets.map(t => '@' + t.split('@')[0]).join(' ')} was not banned in this group — nothing changed.`,
    { mentions: targets });
}, { usage: '.unban @user' });
// Owner money doors: exactly one mention + one canonical amount.
// The old digit-scavenge (.addmoney junk 5000 extra, two amounts,
// 10^20) minted whatever number it found first.
const ownerMoneyDoor = (ctx, verb) => {
  const rest = ctx.args.filter(a => !/^@/.test(a));
  if (ctx.mentions.length !== 1 || rest.length !== 1
      || !/^[1-9]\d{0,11}$/.test(rest[0] || ''))
    return { error: R(`⚠️ Usage: .${verb} @user <amount> — one person, one amount (max ₦999,999,999,999). Nothing ${verb === 'addmoney' ? 'added' : 'taken'}.`) };
  // servercap31: owner doors read an existing operative only.
  // peace.user(@stranger) seeded a fresh ₦100k wallet, so
  // .takemoney drained a non-player's starting money before
  // first play and .addmoney @Peace created a bot wallet.
  const t = ctx.mentions[0], tu = pvpOperative(ctx, t);
  if (!tu) return { error: R(ctx.botJid && t === ctx.botJid
    ? `💸 Peace itself has no wallet — nothing ${verb === 'addmoney' ? 'added' : 'taken'}.`
    : `💸 That person has no account yet — they have not played, so nothing was ${verb === 'addmoney' ? 'added' : 'taken'}. Their own first command creates their account.`) };
  return { t, tu, amt: parseInt(rest[0]) };
};
cmd('addmoney', 'owner', 'Give user cash', ctx => {
  const { t, tu, amt, error } = ownerMoneyDoor(ctx, 'addmoney');
  if (error) return error;
  mintMoney(ctx.peace.db, tu, { from: t, amount: amt, role: 'owner', detail: 'addmoney' }); tu.tainted = (tu.tainted||0) + amt; tu.ownerGranted = true;
  return R(`💸 +₦${amt.toLocaleString()} → ${tu.name || 'user'} (wallet ₦${tu.wallet.toLocaleString()})`, { mentions: [t] });
}, { ownerOnly: true, usage: '.addmoney @user <amt>' });
cmd('takemoney', 'owner', 'Take user cash', ctx => {
  const { t, tu, amt, error } = ownerMoneyDoor(ctx, 'takemoney');
  if (error) return error;
  const before = (typeof tu.wallet === 'number' && Number.isFinite(tu.wallet) && tu.wallet > 0) ? Math.floor(tu.wallet) : 0;
  const taken = Math.min(before, amt); tu.wallet = before - taken;
  return R(`💸 -₦${taken.toLocaleString()} from ${tu.name || 'user'}${taken < amt ? ` (asked ₦${amt.toLocaleString()} — wallet only held ₦${before.toLocaleString()})` : ''} (wallet ₦${tu.wallet.toLocaleString()})`, { mentions: [t] });
}, { ownerOnly: true, usage: '.takemoney @user <amt>' });
cmd('setprefix', 'owner', 'Change command prefix', ctx => {
  const p = ctx.args[0];
  if (ctx.args.length > 1) return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — prefix unchanged. Usage: .setprefix <symbol>`);
  if (!p || p.length > 2) return R('Usage: .setprefix <symbol>');
  ctx.peace.db.settings.prefix = p;
  return R(`⚙️ Prefix is now *${p}* — try ${p}help`);
}, { ownerOnly: true, usage: '.setprefix <symbol>' });
cmd('anticall', 'owner', 'Reject incoming calls on/off', ctx => {
  const cur = ctx.peace.db.settings.anticall === true;
  const doors = (on, except = '') => [`.anticall ${on ? 'off' : 'on'}`, ...(except === 'status' ? ['.house'] : ['.anticall status']), '.menu'];
  const on = (ctx.args[0] || 'status').toLowerCase();
  if (ctx.args.length > 1 || !['on', 'off', 'status'].includes(on))
    return R(`📵 Anti-call is *${cur ? 'on' : 'off'}* — nothing changed. Use .anticall on to reject incoming calls, .anticall off to let them ring, or .anticall status to read it back.`,
      { buttons: doors(cur), exactButtons: true });
  if (on === 'status')
    return R(`📵 Anti-call: *${cur ? 'on' : 'off'}* — incoming calls are ${cur ? 'rejected' : 'allowed to ring'}. Tap below to switch, nothing changes until you do.`,
      { buttons: doors(cur, 'status'), exactButtons: true });
  ctx.peace.db.settings.anticall = on === 'on';
  return R(`📵 Anti-call ${on} — incoming calls will ${on === 'on' ? 'be rejected' : 'ring through'}.`,
    { buttons: doors(on === 'on'), exactButtons: true });
}, { ownerOnly: true, usage: '.anticall on|off|status' });
cmd('broadcast', 'owner', 'Broadcast to all groups', ctx => !ctx.arg
  ? R('Usage: .broadcast <message>')
  : [...ctx.arg].length > 700
    ? R(`📢 That message is ${[...ctx.arg].length} characters — over the 700 cap, nothing was broadcast. Shorten it and try again.`)
    : R('📢 Broadcasting…', { action: act('broadcast', { text: ctx.arg }) }),
  { ownerOnly: true, usage: '.broadcast <msg>', aliases: ['bc'] });
cmd('block', 'owner', 'Block a user', ctx => {
  const t = resolveGroupTargets(ctx).targets[0];
  if (!t) return R('🚫 Who? .block @user, reply to their message with .block, or .block 2348012345678 by number. Nothing done.');
  // A sudo sender could block the true owner; anyone could block
  // Peace itself or themselves. None of those is a real block.
  if (t === ctx.peace.owner || t === ctx.botJid || t === ctx.from)
    return R('🛡️ The owner, Peace itself and you yourself cannot be blocked — nothing changed.');
  return R(`🚫 Blocked @${t.split('@')[0]}`, { mentions: [t], action: act('block', { target: t, op: 'block' }) });
}, { ownerOnly: true, usage: '.block @user' });
cmd('unblock', 'owner', 'Unblock a user', ctx => {
  const t = resolveGroupTargets(ctx).targets[0];
  if (!t) return R('🚫 Who? .unblock @user, reply to their message with .unblock, or .unblock 2348012345678 by number. Nothing done.');
  return R(`✅ Unblocked @${t.split('@')[0]}`, { mentions: [t], action: act('block', { target: t, op: 'unblock' }) });
}, { ownerOnly: true, usage: '.unblock @user' });
const STATUS_TEXT_CAP = 700; // WhatsApp status text ceiling, code points
cmd('poststatus', 'owner', 'Post a WhatsApp status', ctx => {
  const text = String(ctx.arg || '').trim();
  if (!text) return R('Usage: .poststatus <text>');
  if ([...text].length > STATUS_TEXT_CAP)
    return R(`📸 Status text is ${[...text].length} characters — WhatsApp statuses cap at ${STATUS_TEXT_CAP}. Nothing posted; shorten it and retry.`);
  return R('📸 Status posted.', { action: act('status', { text }) });
}, { ownerOnly: true, usage: '.poststatus <text>', aliases: ['status'] });
cmd('statusreact', 'owner', 'Status with tap-emoji reaction sticker', ctx => {
  const p = parseStatusReactCommand(ctx.arg);
  if (!p) return R('Usage: .statusreact <emoji> [caption] — reply to an image to use it, else black card');
  if ([...p.caption].length > STATUS_TEXT_CAP)
    return R(`📸 Caption is ${[...p.caption].length} characters — WhatsApp statuses cap at ${STATUS_TEXT_CAP}. Nothing posted; shorten it and retry.`);
  return R(`📸 Reaction status posted — viewers tapping get flooded ${p.emoji}, reactions come to you privately.`,
    { action: act('statusreact', p) });
}, { ownerOnly: true, usage: '.statusreact <emoji> [caption]', aliases: ['reactstatus'] });
cmd('presence', 'owner', 'Set bot presence', ctx => {
  const STATES = ['online', 'typing', 'recording', 'unavailable'];
  const saved = ctx.peace.db.settings.presence;
  const cur = STATES.includes(saved?.value) ? saved.value : null;
  // Persisted scope is untrusted: only the two values Peace writes
  // may render (corrupt scope pasted 500 chars + a raw JID).
  const scope = ['a group', 'DM'].includes(saved?.scope) ? saved.scope : null;
  const doors = except => [...STATES.filter(x => x !== except).map(x => `.presence ${x}`),
    ...(except === 'status' ? [] : ['.presence status'])];
  const p = (ctx.args[0] || 'status').toLowerCase();
  if (ctx.args.length > 1 || ![...STATES, 'status'].includes(p))
    return R(`👁️ Presence ${cur ? `last set to *${cur}*` : 'has not been set yet'} — nothing changed. Use .presence online, typing, recording or unavailable; .presence status reads the last set state back.`,
      { buttons: doors(cur), exactButtons: true });
  if (p === 'status')
    return R(cur
      ? `👁️ Presence last set to *${cur}*${scope ? ` (from ${scope})` : ''}. Typing/recording presence expires on WhatsApp's side, so this is the last state Peace set, not a live read-back. Tap a state below to set it again.`
      : '👁️ Presence has not been set yet — Peace has not sent a presence state this install. Tap a state below to set one: online, typing, recording or unavailable.',
      { buttons: doors('status'), exactButtons: true });
  const prev = cur ? { value: cur, ...(scope ? { scope } : {}) } : null;
  ctx.peace.db.settings.presence = { value: p, scope: ctx.isGroup ? 'a group' : 'DM' };
  return R(`👁️ Presence: ${p} — sent for this ${ctx.isGroup ? 'group' : 'chat'}. Typing/recording expires on WhatsApp's side; .presence status reads the last set state.`,
    { action: act('presence', { value: p === 'online' ? 'available' : p, prev }),
      buttons: doors(p), exactButtons: true });
}, { ownerOnly: true, usage: '.presence online|typing|recording|unavailable|status' });
cmd('stats', 'owner', 'Bot statistics', ctx => R(
  `📊 Users ${Object.keys(ctx.peace.db.users).length} · Groups ${Object.keys(ctx.peace.db.groups).length}` +
  ` · Banned ${jidList(ctx.peace.db.banned).length} · Mode ${modeOf(ctx.peace.db)}` +
  ` · Economy ₦${Object.values(ctx.peace.db.users).reduce((s, u) => s + u.wallet + u.bank, 0).toLocaleString()}`),
  { ownerOnly: true });
cmd('restart', 'owner', 'Restart the bot process', () =>
  R('♻️ Restarting…', { action: act('restart') }), { ownerOnly: true });

cmd('house', 'tools', 'peacethefirst house — every product + links', ctx => {
  const parsed = ctx.args.length ? parseProductArgs(ctx.args) : null;
  if (parsed) return productReply(parsed.door, parsed.variant);
  if (ctx.args.length > 1)
    return R(`⚠️ Extra “${ctx.args.slice(1).join(' ').slice(0, 40)}” — nothing shown. Usage: .house [1|2|product] or .house <product> banner|square|architecture`);
  if (ctx.args[0] && !['1', '2'].includes(ctx.args[0]))
    return R(`🏠 Unknown page *${String(ctx.args[0]).slice(0, 40)}* — pages are .house 1 (products) and .house 2 (links).\n${productDoorLine()}`);
  return houseReply('house', ctx.args[0] ? +ctx.args[0] : 1);
}, { aliases: ['peacethefirst'], usage: '.house [1|2|devon|peace|goldenswing|arena|jobforge] [banner|square|architecture]' });
cmd('channel', 'tools', 'House channels — Telegram, GitHub, X', () => houseReply('channel'), { aliases: ['channels'] });
cmd('products', 'tools', 'Native product list — bot catalog if set up, else Peace showcase (pass/bot/credits)', ctx =>
  ctx.arg ? R(`🛍️ .products takes no argument — \"${ctx.arg.slice(0, 40)}\" was not searched. Tap below for the native product list.`,
      { buttons: [{ id: '.products', text: '🛍️ Product list' }, { id: '.house', text: '🏠 House' }], exactButtons: true })
    : R('', { action: { type: 'products' } }),
  { aliases: ['catalog', 'productlist'], usage: '.products' });
C.push(...JIANGHU_COMMANDS, ...LIVING_COMMANDS, ...WORK_COMMANDS, ...NOVEL_COMMANDS, ...NOVELGAP_COMMANDS, ...NOVELGAP2_COMMANDS, ...FEE_COMMANDS, ...AHMED_COMMANDS, ...XMD_COMMANDS, ...XMDALL_COMMANDS, ...XMDALL2_COMMANDS, ...XLICON_COMMANDS, ...ANIME_COMMANDS, ...CHANAUTO_COMMANDS, ...AIINTENT_COMMANDS, ...FUN_COMMANDS, ...CORE_COMMANDS, ...REALM_COMMANDS, ...CAREER_COMMANDS, ...PULSE_COMMANDS, ...USEFUL_COMMANDS, ...INVENT_COMMANDS, ...SMD_COMMANDS, ...SYNDICATE_COMMANDS, ...NUKE_COMMANDS, ...GEO_COMMANDS, ...MEDIAVAULT_COMMANDS, ...ENCCOMMENT_COMMANDS, ...AURABANNER_COMMANDS, ...ORISHA_COMMANDS, ...VOICEWAVE_COMMANDS, ...DOCTHUMB_COMMANDS, ...GROUPFOCUS_COMMANDS, ...RELIABILITY_COMMANDS, ...DISCOVERY_COMMANDS, ...ECONOMY_COMMANDS, ...WORLDSIM_COMMANDS, ...BATCH5_COMMANDS, ...OUTFIT_COMMANDS, ...NATIVEFORM_COMMANDS, ...TRADING_COMMANDS, ...JOBFORGE_COMMANDS);
// ── Consolidation: duplicate mechanisms are aliases, not commands ─────
// Each merged name keeps working (same handler, ctx.cmd = invoked name
// where semantics differ) but leaves the registry/menu/count. Adding a
// variant of an existing mechanism means a mode or an alias — never a
// new primary command.
const MERGED = {
  deletelinks: 'antilink', antilinkkick: 'antilink',
  antivv: 'antiviewonce', antionce: 'antiviewonce', antibad: 'antibadword',
  warncount: 'warnings', simage: 'toimg', img: 'imagesearch',
  checkupdate: 'update', alldl: 'download', resetlink: 'revoke',
  groupunmute: 'unmute', getpair: 'pair',
};
for (const [alias, primary] of Object.entries(MERGED)) {
  const dup = C.findIndex(c => c.name === alias);
  const host = C.find(c => c.name === primary);
  if (dup < 0 || !host) throw new Error(`consolidation: ${alias} -> ${primary} missing`);
  const [gone] = C.splice(dup, 1);
  host.aliases = [...new Set([...host.aliases, alias, ...gone.aliases])];
}
{ const host = C.find(c => c.name === 'channel');
  host.aliases = [...new Set([...host.aliases, 'links', 'socials'])]; }
// One command contract (Batch 1 item 1): validate every
// registration at boot — handler shape (handler: packs normalize
// to run: here, the orisha/mediavault live-snag seam), permission,
// cooldown, cost, buttons, fallback declared or defaulted.
// Malformed commands are quarantined with a named report; the bot
// boots and healthy commands run. Quarantined names stay known so
// invoking one answers honestly instead of "unknown command".
const _contract = validateCommands(C);
C.splice(0, C.length, ..._contract.ok);
export const CONTRACT_CENSUS = _contract.census;
export const QUARANTINED = _contract.quarantined;
if (QUARANTINED.length)
  console.error(contractReport(QUARANTINED, CONTRACT_CENSUS));
export const COMMANDS = C;
const byName = new Map();
for (const c of C) { byName.set(c.name, c); for (const a of c.aliases) byName.set(a, c); }
export const findCommand = name => byName.get(String(name).toLowerCase());
import { AHMED_COMMANDS } from './ahmedgaps.js';
