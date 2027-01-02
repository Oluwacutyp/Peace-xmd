// XLICON-V2-MD gap lane — feature shapes mined from
// ahmmikun/XLICON-V2-MD (owner-shared 2026-12-30). Reimplemented from
// scratch in Peace's engine/action architecture; no code copied.
// Rejected shapes: hosted session-ID pairing (creds handed to a third
// party), runtime monkeypatching of Baileys (their chat-theme plugin),
// rival-bot private APIs (abztech clip/textpro/ai-search/aivoice/flag),
// full-message logger (theirs leaks bodies + stacks listeners), and
// name->gender guessing. Peace already beat ~half their plugin list
// (bible, carbon, warn, poll, tts, viewonce, autoreact, setprefix...).
import { HOUSE, frame } from './house.js';
import { jidList } from './settings.js';
import { friendlyError } from './replyquality.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    trueOwnerOnly: !!opts.trueOwnerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const gset = ctx => (ctx.peace.db.groups[ctx.chat] ??= {});
const guarded = fn => async ctx => {
  try { return await fn(ctx); }
  catch (e) { return R(friendlyError(e)); }
};
async function getJSON(ctx, url) {
  const res = await ctx.peace.fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`source returned ${res.status}`);
  return readBoundedJson(res, 2 * 1024 * 1024);
}
const tag = jid => '@' + String(jid).split('@')[0];
const media = (type, url, caption) => R(caption || '', { media: { type, url, caption } });

// ── Age calculator (detailed breakdown, pure math) ─────────────────────
const ZODIAC = [[1,19,'Capricorn'],[2,18,'Aquarius'],[3,20,'Pisces'],[4,19,'Aries'],
  [5,20,'Taurus'],[6,20,'Gemini'],[7,22,'Cancer'],[8,22,'Leo'],[9,22,'Virgo'],
  [10,22,'Libra'],[11,21,'Scorpio'],[12,21,'Sagittarius'],[12,31,'Capricorn']];
export function ageBreakdown(birth, today = new Date()) {
  const b = new Date(birth.getFullYear(), birth.getMonth(), birth.getDate());
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (b > t) return null;
  let years = t.getFullYear() - b.getFullYear();
  let months = t.getMonth() - b.getMonth();
  let days = t.getDate() - b.getDate();
  if (days < 0) { months--; days += new Date(t.getFullYear(), t.getMonth(), 0).getDate(); }
  if (months < 0) { years--; months += 12; }
  const totalDays = Math.floor((t - b) / 86400e3);
  let next = new Date(t.getFullYear(), b.getMonth(), b.getDate());
  if (next <= t) next = new Date(t.getFullYear() + 1, b.getMonth(), b.getDate());
  const zodiac = ZODIAC.find(([m, d]) =>
    b.getMonth() + 1 < m || (b.getMonth() + 1 === m && b.getDate() <= d))[2];
  return { years, months, days, totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    nextBirthdayIn: Math.round((next - t) / 86400e3), zodiac,
    weekday: b.toLocaleDateString('en-GB', { weekday: 'long' }) };
}
cmd('agecalculator', 'tools', 'Age breakdown from birth date', ctx => {
  const m = ctx.arg.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/) ||
    ctx.arg.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (!m) return R('Usage: .agecalculator YYYY-MM-DD (or DD/MM/YYYY)');
  const [y, mo, d] = m[1].length === 4 ? [+m[1], +m[2], +m[3]] : [+m[3], +m[2], +m[1]];
  const birth = new Date(y, mo - 1, d);
  if (birth.getFullYear() !== y || birth.getMonth() !== mo - 1 || birth.getDate() !== d)
    return R('⚠️ That is not a real calendar date.');
  const a = ageBreakdown(birth);
  if (!a) return R('⚠️ Birth date is in the future.');
  return R(`🎂 *Age calculator*\nBorn: ${birth.toDateString()} (${a.weekday})\n` +
    `Age: ${a.years}y ${a.months}m ${a.days}d\n` +
    `Alive: ${a.totalDays.toLocaleString()} days · ${a.totalWeeks.toLocaleString()} weeks\n` +
    `Next birthday: in ${a.nextBirthdayIn} day(s) · ♈ ${a.zodiac}`);
}, { aliases: ['calcage'], usage: '.agecalculator YYYY-MM-DD' });

// ── Channel ID from invite link (adapter runs the mex query) ───────────
export function parseChannelInvite(input = '') {
  // Whole-string only, code 10-64: a 3-char code, a code embedded
  // in prose, or trailing path junk used to resolve anyway.
  const s = String(input).trim();
  const m = s.match(/^(?:https?:\/\/)?(?:www\.)?whatsapp\.com\/channel\/([A-Za-z0-9]{10,64})\/?$/)
    || s.match(/^([A-Za-z0-9]{10,64})$/);
  return m ? m[1] : null;
}
cmd('channelid', 'tools', 'WhatsApp channel JID from invite link/code', ctx => {
  const code = ctx.args.length === 1 ? parseChannelInvite(ctx.args[0]) : null;
  if (!code) return R('Usage: .channelid <whatsapp.com/channel/... link or invite code> — nothing resolved.');
  return R('📡 Resolving channel…', { action: { type: 'channelId', code } });
}, { aliases: ['chid'], usage: '.channelid <channel link>' });

// ── Squid Game: lobby -> red/green -> quiz -> glass bridge ─────────────
// Command-driven state machine (persisted), no timers: host flips the
// light and advances rounds, so it survives restarts and is testable.
const SQUID_QUIZ = [
  ['What colour do you get mixing blue and yellow paint?', 'green'],
  ['How many sides does a hexagon have?', '6'],
  ['Chemical symbol for gold?', 'au'],
  ['Which planet is the Red Planet?', 'mars'],
  ['What is 15 + 27?', '42'],
  ['Capital of Nigeria?', 'abuja'],
  ['How many minutes in 2.5 hours?', '150'],
  ['Largest ocean on Earth?', 'pacific'],
];
const squidOf = ctx => (ctx.peace.db.games[ctx.chat] ??= {}).squid;
const aliveList = g => g.players.filter(p => g.alive.includes(p));
function squidEnd(ctx, g, why) {
  const alive = aliveList(g);
  delete ctx.peace.db.games[ctx.chat].squid;
  if (alive.length === 1) {
    const w = ctx.peace.db.users[alive[0]];
    if (w) w.wallet += 250000;
    return R(`🦑 ${why}\n🏆 ${tag(alive[0])} is the last one standing — ₦250,000 prize!`,
      { mentions: alive });
  }
  return R(`🦑 ${why}\n💀 Nobody survived. The house wins.`);
}
cmd('squidgame', 'games', 'Squid Game: lobby, red/green light, quiz, glass bridge', ctx => {
  const sub = (ctx.args[0] || '').toLowerCase();
  const games = (ctx.peace.db.games[ctx.chat] ??= {});
  let g = games.squid;
  if (sub === 'start') {
    if (g) return R('🦑 A Squid Game is already running here. .squidgame players');
    games.squid = g = { host: ctx.from, phase: 'lobby', players: [ctx.from],
      alive: [], light: 'green', steps: {}, correct: [], quiz: null, bridge: [], glassStep: {} };
    return R(`🦑 *SQUID GAME LOBBY OPEN* 🦑\n${tag(ctx.from)} hosts. Type *.squidjoin* to enter (2+ players).\nHost starts with *.squidgame play* · prize ₦250,000`,
      { mentions: [ctx.from], buttons: ['.squidjoin', '.squidgame play'] });
  }
  if (!g) return R('🦑 No Squid Game here. .squidgame start opens a lobby.');
  if (sub === 'players')
    return R(`🦑 Phase: ${g.phase}\nPlayers (${g.players.length}): ${g.players.map(tag).join(' ')}` +
      (g.alive.length ? `\nAlive: ${aliveList(g).map(tag).join(' ')}` : ''),
      { mentions: g.players });
  if (sub === 'stop') {
    if (ctx.from !== g.host && !ctx.isOwner && !ctx.isAdmin) return R('🦑 Host/admin only.');
    delete games.squid; return R('🦑 Squid Game cancelled.');
  }
  if (sub === 'play') {
    if (ctx.from !== g.host) return R('🦑 Only the host starts the game.');
    if (g.phase !== 'lobby') return R('🦑 Already playing.');
    if (g.players.length < 2) return R('🦑 Need 2+ players. .squidjoin');
    g.phase = 'rlgl'; g.alive = [...g.players]; g.light = 'green';
    g.steps = Object.fromEntries(g.players.map(p => [p, 0]));
    return R('🟢 *GREEN LIGHT* — Round 1!\nPlayers: *.squidgame move* to advance (5 moves = safe). Host flips with *.squidgame flip* — move on 🔴 RED and you are out!',
      { mentions: g.alive, buttons: ['.squidgame move'] });
  }
  if (sub === 'flip') {
    if (ctx.from !== g.host || g.phase !== 'rlgl') return R('🦑 Host flips during Round 1 only.');
    g.light = g.light === 'green' ? 'red' : 'green';
    return R(g.light === 'red' ? '🔴 *RED LIGHT!* Freeze!' : '🟢 *GREEN LIGHT!* Move!',
      { buttons: ['.squidgame move'] });
  }
  if (sub === 'move') {
    if (g.phase !== 'rlgl' || !g.alive.includes(ctx.from)) return R('🦑 You are not alive in Round 1.');
    if ((g.steps[ctx.from] || 0) >= 5) return R('✅ Already across. Wait for the host: .squidgame next');
    if (g.light === 'red') {
      g.alive = g.alive.filter(p => p !== ctx.from);
      if (aliveList(g).length <= 1) return squidEnd(ctx, g, `🔴 ${tag(ctx.from)} moved on red — eliminated!`);
      return R(`🔴 ${tag(ctx.from)} moved on RED LIGHT — eliminated! Alive: ${aliveList(g).length}`,
        { mentions: [ctx.from] });
    }
    g.steps[ctx.from]++;
    return R(`🟢 ${tag(ctx.from)} advances ${g.steps[ctx.from]}/5${g.steps[ctx.from] >= 5 ? ' — across! ✅' : ''}`,
      { mentions: [ctx.from] });
  }
  if (sub === 'next') {
    if (ctx.from !== g.host) return R('🦑 Only the host advances rounds.');
    if (g.phase === 'rlgl') {
      g.alive = g.alive.filter(p => (g.steps[p] || 0) >= 5);
      if (aliveList(g).length <= 1) return squidEnd(ctx, g, 'Round 1 over.');
      g.phase = 'quiz'; g.correct = [];
      g.quiz = SQUID_QUIZ[Math.floor(ctx.peace.rng() * SQUID_QUIZ.length)];
      return R(`🧠 *Round 2 — Quiz*\n${g.quiz[0]}\nAnswer: *.squidgame answer <your answer>* — wrong/no answer when host advances = out.`,
        { mentions: aliveList(g) });
    }
    if (g.phase === 'quiz') {
      g.alive = g.alive.filter(p => g.correct.includes(p));
      if (aliveList(g).length <= 1) return squidEnd(ctx, g, 'Quiz over.');
      g.phase = 'glass';
      g.bridge = Array.from({ length: 5 }, () => ctx.peace.rng() < 0.5 ? 'l' : 'r');
      g.glassStep = Object.fromEntries(g.alive.map(p => [p, 0]));
      return R('🌉 *Round 3 — Glass Bridge*\n5 panels, one side holds. *.squidgame step l* or *.squidgame step r* — wrong panel = fall!',
        { mentions: aliveList(g), buttons: ['.squidgame step l', '.squidgame step r'] });
    }
    if (g.phase === 'glass') {
      g.alive = g.alive.filter(p => (g.glassStep[p] || 0) >= 5);
      return squidEnd(ctx, g, 'Glass Bridge over.');
    }
    return R('🦑 Host: .squidgame play first.');
  }
  if (sub === 'answer') {
    if (g.phase !== 'quiz' || !g.alive.includes(ctx.from)) return R('🦑 No quiz for you right now.');
    const ans = ctx.args.slice(1).join(' ').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
    if (ans === g.quiz[1]) {
      if (!g.correct.includes(ctx.from)) g.correct.push(ctx.from);
      return R(`✅ ${tag(ctx.from)} correct — survives the quiz.`, { mentions: [ctx.from] });
    }
    return R(`❌ ${tag(ctx.from)} wrong. One more try before the host advances.`, { mentions: [ctx.from] });
  }
  if (sub === 'step') {
    if (g.phase !== 'glass' || !g.alive.includes(ctx.from)) return R('🦑 You are not on the bridge.');
    const side = (ctx.args[1] || '').toLowerCase()[0];
    if (!['l', 'r'].includes(side)) return R('Usage: .squidgame step l|r');
    const at = g.glassStep[ctx.from] || 0;
    if (at >= 5) return R('✅ Already across the bridge.');
    if (g.bridge[at] !== side) {
      g.alive = g.alive.filter(p => p !== ctx.from);
      if (aliveList(g).length <= 1) return squidEnd(ctx, g, `🌉 ${tag(ctx.from)} fell through panel ${at + 1}!`);
      return R(`🌉 ${tag(ctx.from)} fell through panel ${at + 1} — eliminated! Alive: ${aliveList(g).length}`,
        { mentions: [ctx.from] });
    }
    g.glassStep[ctx.from] = at + 1;
    return R(`🌉 ${tag(ctx.from)} panel ${at + 1}/5 holds${at + 1 >= 5 ? ' — across! ✅' : ''}`,
      { mentions: [ctx.from] });
  }
  return R('🦑 *SQUID GAME*\n.squidgame start · .squidjoin · .squidgame play (host)\nRounds: 🔴 Red/Green (.squidgame move, host .squidgame flip) → 🧠 Quiz (.squidgame answer) → 🌉 Glass (.squidgame step l|r)\nHost: .squidgame next advances · .squidgame stop cancels · prize ₦250,000',
    { buttons: ['.squidgame start', '.squidjoin'] });
}, { groupOnly: true, aliases: ['squid', 'sg'],
  usage: '.squidgame start|play|move|flip|next|answer|step|players|stop' });
cmd('squidjoin', 'games', 'Join the Squid Game lobby', ctx => {
  const g = squidOf(ctx);
  if (!g || g.phase !== 'lobby') return R('🦑 No lobby open. .squidgame start');
  if (g.players.includes(ctx.from)) return R('✅ Already in. Wait for the host.');
  g.players.push(ctx.from);
  return R(`🦑 ${tag(ctx.from)} joined! Players: ${g.players.length}`, { mentions: [ctx.from] });
}, { groupOnly: true, aliases: ['sjoin'] });

// ── Group status (groupStatusMessageV2) + anti group-status ───────────
const GST_COLORS = { green: 0xFF25D366, purple: 0xFF7C3AED, gold: 0xFFD4AF37,
  red: 0xFFFF0000, blue: 0xFF0000FF, black: 0xFF000000, white: 0xFFFFFFFF };
cmd('groupstatus', 'group', 'Post a silent group status (text or quoted media)', ctx => {
  let chat = ctx.chat, text = ctx.arg, color = GST_COLORS.purple;
  const last = ctx.args[ctx.args.length - 1]?.toLowerCase();
  if (GST_COLORS[last] && ctx.args.length > 1) {
    color = GST_COLORS[last]; text = ctx.args.slice(0, -1).join(' ');
  }
  if (!ctx.isGroup) { // DM: first arg is the group JID
    // Real group JIDs only: 123@g.us relayed into the void under a
    // "Posting…" claim.
    if (!/^\d{10,20}(-\d{6,})?@g\.us$/.test(ctx.args[0] || ''))
      return R('Usage: in-group .groupstatus <text> [colour] · DM .groupstatus <groupJid> <text> [colour]. Reply to media to post it.');
    chat = ctx.args[0];
    text = ctx.args.slice(1, GST_COLORS[last] && ctx.args.length > 2 ? -1 : undefined).join(' ');
    if (GST_COLORS[last] && ctx.args.length > 2) color = GST_COLORS[last];
  }
  if (!String(text || '').trim() && !ctx.quotedFrom)
    return R('Usage: in-group .groupstatus <text> [colour] · DM .groupstatus <groupJid> <text> [colour]. Reply to media to post it.',
      { buttons: [{ id: '.groupstatus Galaxy rising purple', text: '📣 Try a status' }] });
  if ([...String(text || '')].length > 700)
    return R(`📣 Group status text is ${[...String(text)].length} characters — statuses cap at 700. Nothing posted; shorten it and retry.`);
  return R('📣 Group status posted.',
    { action: { type: 'groupStatus', chat, text, color } });
}, { ownerOnly: true, aliases: ['gstatus'],
  usage: '.groupstatus <text> [green|purple|gold|red|blue|black|white]' });
cmd('antigst', 'group', 'Auto-delete group-status messages here on/off', ctx => {
  const g = gset(ctx);
  const on = (ctx.args[0] || '').toLowerCase();
  const cur = g.antigst === true; // junk 'banana' is not on
  if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
    return R(`🛡️ Anti group-status is ${cur ? 'on' : 'off'} here — nothing changed. Use .antigst on, off or status.`,
      { buttons: [`.antigst ${cur ? 'off' : 'on'}`, '.antigst status'],
        exactButtons: true });
  if (!on || on === 'status')
    return R(`🛡️ Anti group-status: ${cur ? 'on' : 'off'} here — nothing changed.`,
      { buttons: [`.antigst ${cur ? 'off' : 'on'}`], exactButtons: true });
  g.antigst = on === 'on';
  return R(`${on === 'on' ? '🛡️' : '⚪'} Anti group-status ${on}.`,
    { buttons: [`.antigst ${on === 'on' ? 'off' : 'on'}`, '.antigst status'],
      exactButtons: true });
}, { groupOnly: true, adminOnly: true, aliases: ['agst'], usage: '.antigst on|off|status' });

// ── Football scores (public livescore feed, defensive parse) ───────────
export function parseScores(j) {
  const rows = [];
  const walk = v => {
    if (!v || typeof v !== 'object' || rows.length >= 15) return;
    if (Array.isArray(v)) return v.forEach(walk);
    const home = v.homeTeam?.name || v.home?.name || v.homeName || v.team1;
    const away = v.awayTeam?.name || v.away?.name || v.awayName || v.team2;
    if (home && away) {
      const hs = v.homeScore?.current ?? v.homeScore ?? v.score?.home ?? '';
      const as = v.awayScore?.current ?? v.awayScore ?? v.score?.away ?? '';
      const st = v.status?.description || v.status || v.minute || '';
      rows.push(`⚽ ${home} ${hs}–${as} ${away}${st ? ` (${st})` : ''}`);
      return;
    }
    Object.values(v).forEach(walk);
  };
  walk(j);
  return rows;
}
cmd('scores', 'search', 'Football livescores/fixtures today|tomorrow|yesterday', guarded(async ctx => {
  const when = (ctx.args[0] || 'today').toLowerCase();
  const off = { yesterday: -1, today: 0, tomorrow: 1 }[when];
  if (off === undefined && !/^\d{8}$/.test(when))
    return R('Usage: .scores today|tomorrow|yesterday|YYYYMMDD');
  const date = /^\d{8}$/.test(when)
    ? `${when.slice(0, 4)}-${when.slice(4, 6)}-${when.slice(6)}`
    : new Date(Date.now() + off * 86400e3).toISOString().slice(0, 10);
  const j = await getJSON(ctx,
    `https://prod-cdn-mev-api.lsmedia1.com/api/v2/date/soccer/${date}/1?countryCode=NG&locale=en`);
  const rows = parseScores(j);
  return R(rows.length ? `⚽ *Scores ${date}*\n${rows.join('\n')}`
    : `⚽ No fixtures found for ${date}.`);
}), { aliases: ['livescore', 'fixtures'], usage: '.scores [today|tomorrow|yesterday]' });

// ── Anime extras (same public-source pattern as waifu/neko) ────────────
cmd('kitsune', 'anime', 'Random kitsune (fox girl) image', guarded(async ctx => {
  const j = await getJSON(ctx, 'https://nekos.best/api/v2/kitsune');
  const url = j.results?.[0]?.url;
  if (!url) throw new Error('no image returned');
  return media('image', url, '🦊 Kitsune');
}), { aliases: ['foxgirl'] });
cmd('bluearchive', 'anime', 'Random Blue Archive image', guarded(async ctx => {
  const j = await getJSON(ctx, 'https://api-rebix.zone.id/api/bluearchive');
  const url = j.url || j.result || j.data?.url;
  if (!url) throw new Error('no image returned');
  return media('image', url, '🎌 Blue Archive');
}), { aliases: ['ba'] });
cmd('couplepp', 'anime', 'Random anime couple profile pictures (pair)', guarded(async ctx => {
  const j = await getJSON(ctx,
    'https://raw.githubusercontent.com/KazukoGans/database/main/anime/ppcouple.json');
  const list = Array.isArray(j) ? j : j.result || [];
  const pair = list[Math.floor(ctx.peace.rng() * list.length)];
  const male = pair?.male || pair?.cowok, female = pair?.female || pair?.cewek;
  if (!male || !female) throw new Error('no couple pair returned');
  return R('💞 Couple PP — pair 1/2', { media: { type: 'image', url: male, caption: '💞 Couple PP 1/2' },
    actions: [{ type: 'sendMediaUrl', url: female, caption: '💞 Couple PP 2/2' }] });
}), { aliases: ['ppcp'] });

// ── OCR / resize / tweet maker (adapter executes media work) ───────────
cmd('ocr', 'tools', 'Extract text from a quoted image (OCR)', () =>
  R('🔤 Reading image…', { action: { type: 'ocr' } }),
  { aliases: ['readtext'], usage: '.ocr (reply to image)' });
cmd('resize', 'makers', 'Resize quoted image: .resize 800x600', ctx => {
  const m = ctx.arg.match(/^(\d{2,4})x(\d{2,4})$/i);
  if (!m) return R('Usage: .resize <width>x<height> (reply to image), e.g. .resize 800x600');
  return R(`🖼️ Resizing to ${m[1]}x${m[2]}…`,
    { action: { type: 'imgResize', width: +m[1], height: +m[2] } });
}, { aliases: ['imgresize'], usage: '.resize <WxH>' });
cmd('tweet', 'makers', 'Tweet-card image from your text', ctx => {
  if (!ctx.arg) return R('Usage: .tweet <text>');
  return R('🐦 Making tweet card…',
    { action: { type: 'tweetCard', text: ctx.arg.slice(0, 240), name: ctx.name } });
}, { usage: '.tweet <text>' });

// ── Tag helpers / group rules ──────────────────────────────────────────
cmd('tagme', 'group', 'Tag yourself', ctx =>
  R(`🏷️ ${tag(ctx.from)}`, { mentions: [ctx.from] }), { groupOnly: true });
cmd('retag', 'group', 'Re-tag the first mentioned user', ctx => {
  const t = ctx.mentions[0];
  if (!t) return R('Usage: .retag @user');
  return R(`🏷️ ${tag(t)}`, { mentions: [t] });
}, { groupOnly: true, aliases: ['rt'], usage: '.retag @user' });
cmd('rules', 'group', 'Group rules — view, or admin: .rules set <text>', ctx => {
  const g = gset(ctx);
  if ((ctx.args[0] || '').toLowerCase() === 'set') {
    if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only.');
    const text = ctx.args.slice(1).join(' ');
    if (!text) return R('Usage: .rules set <rules text>');
    if ([...text].length > 2000)
      return R(`📜 Those rules are ${[...text].length} characters — over the 2000 cap, nothing was set. Shorten them and try again.`);
    g.rules = text;
    return R('📜 Group rules set. .rules to view.');
  }
  if ((ctx.args[0] || '').toLowerCase() === 'clear') {
    if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only.');
    if (ctx.args.length > 1)
      return R('📜 .rules clear takes no extra words — rules were not cleared. Bare .rules clear clears them.');
    if (!g.rules) return R('📜 No rules are set — nothing to clear.');
    delete g.rules; return R('📜 Group rules cleared.');
  }
  if (ctx.args.length)
    return R(`📜 Unknown .rules door *${ctx.args[0].slice(0, 40)}* — nothing changed. Use .rules, .rules set <text> or .rules clear.`);
  const rules = typeof g.rules === 'string' ? g.rules.slice(0, 2000) : '';
  return R(rules ? `📜 *Group rules*\n${rules}`
    : '📜 No rules set. Admin: .rules set <text>');
}, { groupOnly: true, aliases: ['setrules'], usage: '.rules [set <text>|clear]' });

// ── Guide / menu2 / creator (registry-derived, never hand-listed) ──────
cmd('guide', 'tools', 'Complete bot guide: categories, counts, house links', ctx => {
  const all = ctx.peace.allCommands();
  const cats = {};
  for (const c of all) cats[c.category] = (cats[c.category] || 0) + 1;
  const rows = Object.entries(cats).sort((a, b) => b[1] - a[1])
    .map(([c, n]) => `• .menu ${c} — ${n} commands`);
  return R(frame('PEACE-XMD GUIDE', [
    `${all.length} commands · prefix . · every command a real handler`,
    '', ...rows, '',
    'Start: .menu · .daily · .wallet · .squidgame start · .house',
    `Telegram ${HOUSE.links.telegram}`,
    HOUSE.links.whatsapp ? `WhatsApp ${HOUSE.links.whatsapp}` : '',
    HOUSE.signature,
  ].filter(Boolean)), { buttons: ['.menu', '.house'] });
}, { aliases: ['tutorial'] });
cmd('menu2', 'tools', 'Compact menu: every category, top commands', ctx => {
  const all = ctx.peace.allCommands();
  const cats = [...new Set(all.map(c => c.category))];
  const lines = cats.map(cat => {
    const names = all.filter(c => c.category === cat).slice(0, 8)
      .map(c => `.${c.name}`).join(' ');
    return `*${cat}* (${all.filter(c => c.category === cat).length})\n${names} …`;
  });
  return R(`🥷 *PEACE-XMD* — ${all.length} commands\n\n${lines.join('\n\n')}\n\nFull list: .menu <category> · Guide: .guide`,
    { buttons: ['.menu', '.guide'] });
}, { aliases: ['allmenu'] });
cmd('creator', 'tools', 'Creator / owner card — peacethefirst house', () =>
  R(frame('CREATOR · peacethefirst', [
    '🥷🏼 peacethefirst — Think Creativity · Think Peace',
    'Devon · GoldenSwing · Peace-xmd · Devon Canary · Devon Arena',
    `Telegram ${HOUSE.links.telegram}`,
    HOUSE.links.whatsapp ? `WhatsApp ${HOUSE.links.whatsapp}` : '',
    `GitHub ${HOUSE.links.github}`,
    `X ${HOUSE.links.x}`,
    HOUSE.tagline,
  ].filter(Boolean)), { buttons: ['.house', '.channel'] }));

// ── Unicode text styler (numbered styles, computed alphabets) ──────────
const SMALLCAPS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
const SUPER = 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ';
function mathAlpha(baseUpper, baseLower) {
  return ch => {
    const c = ch.codePointAt(0);
    if (c >= 65 && c <= 90) return String.fromCodePoint(baseUpper + c - 65);
    if (c >= 97 && c <= 122) return String.fromCodePoint(baseLower + c - 97);
    return ch;
  };
}
export const TEXT_STYLES = [
  ['small caps', ch => SMALLCAPS['abcdefghijklmnopqrstuvwxyz'.indexOf(ch.toLowerCase())] || ch],
  ['circled', ch => /[a-z]/i.test(ch)
    ? String.fromCodePoint(0x24B6 + ch.toUpperCase().codePointAt(0) - 65) : ch],
  ['bold', mathAlpha(0x1D400, 0x1D41A)],
  ['italic', mathAlpha(0x1D434, 0x1D44E)],
  ['bold italic', mathAlpha(0x1D468, 0x1D482)],
  ['script', mathAlpha(0x1D49C, 0x1D4B6)],
  ['fraktur', mathAlpha(0x1D504, 0x1D51E)],
  ['double struck', mathAlpha(0x1D538, 0x1D552)],
  ['sans', mathAlpha(0x1D5A0, 0x1D5BA)],
  ['sans bold', mathAlpha(0x1D5D4, 0x1D5EE)],
  ['monospace', mathAlpha(0x1D670, 0x1D68A)],
  ['fullwidth', ch => /[a-z]/i.test(ch)
    ? String.fromCodePoint((ch === ch.toUpperCase() ? 0xFF21 : 0xFF41) +
        ch.toUpperCase().codePointAt(0) - 65) : ch],
  ['superscript', ch => SUPER['abcdefghijklmnopqrstuvwxyz'.indexOf(ch.toLowerCase())] || ch],
  ['squared', ch => /[a-z]/i.test(ch)
    ? String.fromCodePoint(0x1F130 + ch.toUpperCase().codePointAt(0) - 65) : ch],
];
export const styleText = (text, n) =>
  [...String(text)].map(TEXT_STYLES[n - 1][1]).join('');
cmd('style', 'makers', 'Unicode text styler: .style <n> <text>', ctx => {
  const m = ctx.arg.match(/^(\d{1,2})[, ]+(.+)$/s);
  if (!m || !TEXT_STYLES[+m[1] - 1])
    return R('💫 *Text styler* — .style <n> <text>\n' +
      TEXT_STYLES.map(([name], i) => `${i + 1}. ${styleText('Peace', i + 1)} (${name})`).join('\n'));
  return R(styleText(m[2].slice(0, 500), +m[1]));
}, { aliases: ['font', 'textstyle', 'styler'], usage: '.style <1-14> <text>' });

// ── Guess the flag (embedded dataset, no rival API) ────────────────────
const FLAGS = [['🇳🇬','Nigeria','Abuja'],['🇬🇭','Ghana','Accra'],['🇰🇪','Kenya','Nairobi'],
  ['🇿🇦','South Africa','Pretoria'],['🇪🇬','Egypt','Cairo'],['🇲🇦','Morocco','Rabat'],
  ['🇺🇸','United States','Washington'],['🇬🇧','United Kingdom','London'],['🇫🇷','France','Paris'],
  ['🇩🇪','Germany','Berlin'],['🇮🇹','Italy','Rome'],['🇪🇸','Spain','Madrid'],
  ['🇵🇹','Portugal','Lisbon'],['🇳🇱','Netherlands','Amsterdam'],['🇧🇷','Brazil','Brasilia'],
  ['🇦🇷','Argentina','Buenos Aires'],['🇲🇽','Mexico','Mexico City'],['🇨🇦','Canada','Ottawa'],
  ['🇯🇵','Japan','Tokyo'],['🇰🇷','South Korea','Seoul'],['🇨🇳','China','Beijing'],
  ['🇮🇳','India','New Delhi'],['🇵🇰','Pakistan','Islamabad'],['🇧🇩','Bangladesh','Dhaka'],
  ['🇮🇩','Indonesia','Jakarta'],['🇹🇭','Thailand','Bangkok'],['🇻🇳','Vietnam','Hanoi'],
  ['🇵🇭','Philippines','Manila'],['🇦🇺','Australia','Canberra'],['🇳🇿','New Zealand','Wellington'],
  ['🇷🇺','Russia','Moscow'],['🇹🇷','Turkey','Ankara'],['🇸🇦','Saudi Arabia','Riyadh'],
  ['🇦🇪','UAE','Abu Dhabi'],['🇮🇱','Israel','Jerusalem'],['🇬🇷','Greece','Athens'],
  ['🇸🇪','Sweden','Stockholm'],['🇳🇴','Norway','Oslo'],['🇩🇰','Denmark','Copenhagen'],
  ['🇫🇮','Finland','Helsinki'],['🇵🇱','Poland','Warsaw'],['🇺🇦','Ukraine','Kyiv'],
  ['🇨🇲','Cameroon','Yaounde'],['🇨🇮','Ivory Coast','Yamoussoukro'],['🇸🇳','Senegal','Dakar'],
  ['🇪🇹','Ethiopia','Addis Ababa'],['🇹🇿','Tanzania','Dodoma'],['🇺🇬','Uganda','Kampala'],
  ['🇦🇴','Angola','Luanda'],['🇿🇲','Zambia','Lusaka'],['🇯🇲','Jamaica','Kingston']];
cmd('guessflag', 'games', 'Guess the country from its flag', ctx => {
  const games = (ctx.peace.db.games[ctx.chat] ??= {});
  if (games.flag) return R(`🏳️ Flag game running: ${games.flag[0]} — .flagans <country> · .hintflag`);
  games.flag = FLAGS[Math.floor(ctx.peace.rng() * FLAGS.length)];
  return R(`🏳️ *Guess the flag*\n\n${games.flag[0]}\n\nAnswer: .flagans <country> · Hint: .hintflag`,
    { buttons: ['.hintflag'] });
}, { aliases: ['flag'] });
cmd('hintflag', 'games', 'Hint for the flag game', ctx => {
  const f = ctx.peace.db.games[ctx.chat]?.flag;
  if (!f) return R('🏳️ No flag game. .guessflag');
  return R(`💡 ${f[0]} Capital: ${f[2]} · starts with ${f[1][0]}`);
});
cmd('flagans', 'games', 'Answer the flag game', ctx => {
  const games = ctx.peace.db.games[ctx.chat] || {};
  const f = games.flag;
  if (!f) return R('🏳️ No flag game. .guessflag');
  if (ctx.arg.trim().toLowerCase() === f[1].toLowerCase()) {
    delete games.flag;
    const u = ctx.peace.db.users[ctx.from];
    if (u) { u.wallet += 5000; ctx.peace.gain?.(u, 10); }
    return R(`✅ ${tag(ctx.from)} correct — ${f[0]} ${f[1]}! +₦5,000`, { mentions: [ctx.from] });
  }
  return R(`❌ Not ${ctx.arg || 'that'}. .hintflag`);
}, { usage: '.flagans <country>' });

// ── Owner: safe logger toggle, ytsearch, addowner, self ────────────────
cmd('logger', 'owner', 'Message metadata logger on/off (no bodies logged)', ctx => {
  const s = (ctx.peace.db.settings ??= {});
  const on = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1 || (on && !['on', 'off'].includes(on)))
    return R(`📝 Logger is ${s.logger ? 'on' : 'off'} — nothing changed. Usage: .logger [on|off]`);
  s.logger = on === 'on' ? true : on === 'off' ? false : !s.logger;
  return R(`📝 Logger ${s.logger ? 'on — chat/from/kind/length to console' : 'off'}.`);
}, { ownerOnly: true, aliases: ['log'], usage: '.logger [on|off]' });
cmd('ytsearch', 'downloaders', 'Search YouTube: top 5 results with links', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .ytsearch <query>');
  const rows = await ctx.peace.searcher(ctx.arg, 5);
  if (!rows.length) return R('🔎 No results.');
  return R(`🔎 *YouTube: ${ctx.arg}*\n` + rows.map((r, i) =>
    `${i + 1}. ${r.title}${r.duration ? ` (${r.duration})` : ''}\nhttps://youtu.be/${r.id}`).join('\n') +
    '\n\nDownload: .play <title> · .video <link>');
}), { usage: '.ytsearch <query>' });
cmd('addowner', 'owner', 'Owner list: .addowner @user | del @user | list', ctx => {
  const sudo = (ctx.peace.db.sudo = jidList(ctx.peace.db.sudo));
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'list' || (!ctx.mentions[0] && sub !== 'del'))
    return R(`👑 Owners: ${[ctx.peace.owner, ...sudo].filter(Boolean).map(tag).join(' ') || 'none set'}`,
      { mentions: [ctx.peace.owner, ...sudo].filter(Boolean) });
  const t = ctx.mentions[0];
  if (!t) return R('Usage: .addowner @user · .addowner del @user · .addowner list');
  if (sub === 'del') {
    ctx.peace.db.sudo = sudo.filter(x => x !== t);
    return R(`👑 ${tag(t)} removed from owners.`, { mentions: [t] });
  }
  if (!sudo.includes(t)) sudo.push(t);
  return R(`👑 ${tag(t)} is now an owner (sudo).`, { mentions: [t] });
}, { ownerOnly: true, trueOwnerOnly: true,
  aliases: ['delowner', 'removeowner', 'owners', 'listowner'],
  usage: '.addowner @user|del @user|list' });
cmd('self', 'owner', 'Self mode on/off (only owner/sudo can use bot)', ctx => {
  const s = (ctx.peace.db.settings ??= {});
  const on = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1 || !['on', 'off'].includes(on))
    return R(`⚙️ Self mode: ${s.mode === 'self' ? 'on' : 'off'} — nothing changed · .self on|off`);
  s.mode = on === 'on' ? 'self' : 'public';
  return R(`⚙️ Self mode ${on}${on === 'on' ? ' — owner/sudo only' : ' — everyone'}.`);
}, { ownerOnly: true, aliases: ['selfmode'], usage: '.self on|off' });

// ── Write: text -> .docx document (stored-zip OOXML, own writer) ───────
const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
export function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
export function buildDocx(text) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const paras = String(text).split(/\n+/).map(p =>
    `<w:p><w:r><w:t xml:space="preserve">${esc(p)}</w:t></w:r></w:p>`).join('');
  const files = {
    '[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    '_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    'word/document.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      `<w:body>${paras}</w:body></w:document>`,
  };
  const local = [], central = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const nameBuf = Buffer.from(name), data = Buffer.from(content);
    const crc = crc32(data);
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4);
    head.writeUInt32LE(crc, 14); head.writeUInt32LE(data.length, 18);
    head.writeUInt32LE(data.length, 22); head.writeUInt16LE(nameBuf.length, 26);
    local.push(head, nameBuf, data);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6);
    cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(data.length, 24); cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += 30 + nameBuf.length + data.length;
  }
  const cenBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(cenBuf.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, cenBuf, end]);
}
cmd('write', 'makers', 'Write text into a .docx document', ctx => {
  if (!ctx.arg) return R('Usage: .write <text> — sends a Word document');
  return R('📄 Document ready', { media: { type: 'document',
    buffer: buildDocx(ctx.arg.slice(0, 20000)),
    mimetype: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileName: 'peace-write.docx', caption: '📄 peace-write.docx' } });
}, { aliases: ['docx'], usage: '.write <text>' });

export const XLICON_COMMANDS = C;
