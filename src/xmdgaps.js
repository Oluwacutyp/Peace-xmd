// XMD-search gap lane — feature shapes mined from DULLAH-XMD, VORTEX-XMD
// and the GitHub "Xmd" repository search (2.3k results; sampled batch,
// see mining report). Reimplemented from scratch, no code copied; both
// named repos are remote-eval loaders, so only their feature names/shapes
// were mineable. No bug/crash/spam/NSFW commands.
import { friendlyError } from './replyquality.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';
import { boundedQueuePush, QUEUE_PER_USER, filterMap, setFilter, FILTER_MAX, FILTER_KW_MAX } from './defence.js';
import { existingOperative } from './geography.js';
import { sameIdentity, waitText, doorReply } from './corepack.js';
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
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

// ── Group activity / XP (DULLAH trackActivity+level, FEI/VENOM analytics) ──
const activity = ctx => {
  const g = gset(ctx);
  // Activity internals (next76): a string store counted its own
  // letters as members, count 1e12 rendered Lv316228, negative
  // count rendered LvNaN, junk last crashed .listinactive.
  // Exact generated shapes (touchActivity writes count/last/name);
  // junk entries drop, counts clamp, real kept.
  if (!g.activity || typeof g.activity !== 'object'
      || Array.isArray(g.activity)) g.activity = {};
  for (const [id, a] of Object.entries(g.activity)) {
    if (!a || typeof a !== 'object' || Array.isArray(a)
        || !Number.isFinite(a.count) || a.count < 0
        || !Number.isFinite(a.last) || a.last <= 0
        || a.last > Date.now() + 60000) { delete g.activity[id]; continue; }
    a.count = Math.min(1000000, Math.floor(a.count));
    if (typeof a.name !== 'string') a.name = '';
    else if (a.name.length > 40) a.name = a.name.slice(0, 40);
  }
  const ids = Object.keys(g.activity);
  if (ids.length > 1000)
    for (const id of ids.slice(0, ids.length - 1000))
      delete g.activity[id];
  return g.activity;
};
const ranked = ctx => Object.entries(activity(ctx))
  .filter(([, a]) => a && typeof a === 'object' && Number.isFinite(a.count))
  .sort((a, b) => b[1].count - a[1].count);
cmd('topmembers', 'group', 'Most active members in this group', ctx => {
  const rows = ranked(ctx).slice(0, 10);
  if (!rows.length) return R('📊 No activity tracked yet — chat a bit first.');
  return R('📊 *Top members*\n' + rows.map(([jid, a], i) =>
    `${i + 1}. ${tag(jid)} — ${a.count} msgs · Lv${1 + Math.floor(Math.sqrt(a.count / 10))}`).join('\n'),
    { mentions: rows.map(([jid]) => jid) });
}, { groupOnly: true, aliases: ['listactive', 'activity'] });
cmd('listinactive', 'group', 'Least active tracked members', ctx => {
  const rows = ranked(ctx).slice(-10).reverse();
  if (!rows.length) return R('📊 No activity tracked yet.');
  return R('💤 *Least active*\n' + rows.map(([jid, a]) =>
    `${tag(jid)} — ${a.count} msgs, last ${new Date(a.last).toISOString().slice(0, 10)}`).join('\n'),
    { mentions: rows.map(([jid]) => jid) });
}, { groupOnly: true, adminOnly: true, aliases: ['leastactive'] });
cmd('rankxp', 'group', 'Your group activity rank/XP', ctx => {
  const rows = ranked(ctx);
  const i = rows.findIndex(([jid]) => jid === ctx.from);
  if (i < 0) return R('📊 No activity yet — send some messages first. ' +
    'Your first messages put you on the board; .topmembers shows who you are chasing.',
    { buttons: ['.topmembers'], exactButtons: true });
  const a = rows[i][1];
  const lv = 1 + Math.floor(Math.sqrt(a.count / 10));
  const toNext = 10 * lv * lv - a.count; // msgs until Lv+1
  const above = i > 0 ? rows[i - 1] : null;
  const below = i + 1 < rows.length ? rows[i + 1] : null;
  const chase = above
    ? `👑 ${tag(above[0])} holds #${i} with ${above[1].count} msgs — ` +
      `${above[1].count - a.count} msgs behind them; every message closes the gap.`
    : `👑 You hold the crown here — nobody in this group out-talks you. ` +
      (below ? `${tag(below[0])} chases at ${below[1].count} msgs, ` +
        `${a.count - below[1].count} behind you.` : 'The board is yours alone.');
  const mentions = [ctx.from, ...(above ? [above[0]] : below ? [below[0]] : [])];
  return R(`📊 ${tag(ctx.from)} rank #${i + 1}/${rows.length} · ${a.count} msgs · ` +
    `Lv${lv} (${a.count * 5} XP)\n${chase}\n` +
    `⬆️ ${toNext} msgs to Lv${lv + 1} — keep talking and the level is yours.`,
    { mentions, buttons: ['.topmembers', '.totalmembers'], exactButtons: true,
      list: { title: '📊 Activity board', sections: [
        { title: 'Select a door', rows: [
          { id: '.topmembers', title: '🏆 Top members',
            description: 'The full board and who to chase' },
          { id: '.listinactive', title: '💤 Least active',
            description: 'Who has gone quiet in this group' },
          { id: '.totalmembers', title: '👥 Tracked members',
            description: 'How many voices this group holds' } ] } ] } });
}, { groupOnly: true, aliases: ['myrank', 'xprank'] });
cmd('totalmembers', 'group', 'Tracked member count', ctx =>
  R(`👥 ${Object.keys(activity(ctx)).length} members tracked in this group.`),
  { groupOnly: true });

// ── Extra protection toggles (DULLAH bdd/ shapes) ─────────────────────────
for (const [name, label, guard, exposed] of [
  ['antibot', 'Anti-bot (other bots\' messages deleted)',
    'other bots\' messages are deleted before they clutter the floor',
    'other bots post freely beside Peace'],
  ['antisticker', 'Anti-sticker (stickers deleted)',
    'stickers are deleted as they land',
    'sticker floods stand until an admin sweeps'],
  ['antispam', 'Anti-spam flood control (6 msgs/10s = delete+warn)',
    '6 msgs in 10s earns delete+warn, so a flood dies young',
    'a flood stands and buries every real message'],
  ['antitagadmin', 'Anti tag-admin (tagging admins deleted)',
    'tagging admins is deleted, so their phones stay quiet',
    'anyone can ping every admin at will'],
  ['onlyadmin', 'Only admins may use the bot here',
    'only admins may use the bot here; members are turned away',
    'every member can command Peace here'],
  ['bangroup', 'Bot disabled in this group',
    'Peace is disabled here and answers nobody',
    'Peace answers and commands run in this group'],
]) {
  cmd(name, 'group', `${label} on/off`, ctx => {
    const g = gset(ctx), cur = g[name] === true;
    const on = (ctx.args[0] || '').toLowerCase();
    const doors = [`.${name} ${cur ? 'off' : 'on'}`, '.gcsettings'];
    if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
      return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — nothing changed. Usage: .${name} on|off|status (now: ${cur ? 'on' : 'off'})`,
        { buttons: doors, exactButtons: true });
    if (!on || on === 'status')
      return R(cur
        ? `🛡️ *${label}* — on, guarding this group.\nWhile it stands: ${guard}.\nTurn it off and ${exposed}.`
        : `⚪ *${label}* — off, this group is exposed.\nRight now ${exposed}.\nTurn it on and ${guard}.`,
        { buttons: doors, exactButtons: true });
    g[name] = on === 'on';
    return R(on === 'on'
      ? `🛡️ *${label}* on — from now ${guard}.`
      : `⚪ *${label}* off — the guard steps down: ${exposed}.`,
      { buttons: [`.${name} ${on === 'on' ? 'off' : 'on'}`, `.${name} status`],
        exactButtons: true });
  }, { groupOnly: true, adminOnly: true, usage: `.${name} on|off|status`,
    aliases: name === 'antispam' ? ['antiflood'] : [] });
}

// ── Keyword filters (XBOT cfilter/dfilter/gfilter) ────────────────────────
const parseFilter = arg => {
  const m = String(arg).match(/^(.+?)\s*=>\s*(.+)$/s);
  return m ? [m[1].trim().toLowerCase(), m[2].trim()] : null;
};
const filterGate = (map, p) => {
  const gate = setFilter(map, p[0], p[1]);
  if (gate === 'ok') return null;
  if (gate === 'too-long')
    return R(`⚠️ Keyword too long (max ${FILTER_KW_MAX}) — nothing set.`);
  if (gate === 'full')
    return R(`⚠️ Filter limit reached (${FILTER_MAX} here) — delete one first (.listfilters). Nothing set.`);
  return R('⚠️ That keyword is reserved — nothing set.');
};
cmd('cfilter', 'group', 'Auto-reply trigger in this chat: .cfilter hi => hello', ctx => {
  const p = parseFilter(ctx.arg);
  if (!p) return R('Usage: .cfilter <keyword> => <reply>');
  const bad = filterGate(filterMap(ctx.peace.db, 'chat', ctx.chat), p);
  if (bad) return bad;
  return R(`🔑 Filter set: "${p[0]}" → "${p[1].slice(0, 80)}"`);
}, { groupOnly: true, adminOnly: true, usage: '.cfilter <kw> => <reply>' });
cmd('groupfilter', 'owner', 'Auto-reply trigger in all groups', ctx => {
  const p = parseFilter(ctx.arg);
  if (!p) return R('Usage: .groupfilter <keyword> => <reply>');
  const bad = filterGate(filterMap(ctx.peace.db, 'group'), p);
  if (bad) return bad;
  return R(`🔑 Global group filter set: "${p[0]}"`);
}, { ownerOnly: true, usage: '.gfilter <kw> => <reply>' });
cmd('dfilter', 'owner', 'Auto-reply trigger in all DMs', ctx => {
  const p = parseFilter(ctx.arg);
  if (!p) return R('Usage: .dfilter <keyword> => <reply>');
  const bad = filterGate(filterMap(ctx.peace.db, 'dm'), p);
  if (bad) return bad;
  return R(`🔑 DM filter set: "${p[0]}"`);
}, { ownerOnly: true, usage: '.dfilter <kw> => <reply>' });
cmd('listfilters', 'group', 'List keyword filters', ctx => {
  const rows = [
    ...Object.keys(filterMap(ctx.peace.db, 'chat', ctx.chat)).map(k => `chat: ${k}`),
    ...Object.keys(filterMap(ctx.peace.db, 'group')).map(k => `groups: ${k}`),
    ...Object.keys(filterMap(ctx.peace.db, 'dm')).map(k => `dm: ${k}`)];
  return R(rows.length ? '🔑 *Filters*\n' + rows.join('\n') : '🔑 No filters set. .cfilter hi => hello');
}, { groupOnly: true, aliases: ['filters'] });
cmd('delfilter', 'group', 'Delete a keyword filter', ctx => {
  const kw = ctx.arg.trim().toLowerCase();
  const hit = [filterMap(ctx.peace.db, 'chat', ctx.chat),
    filterMap(ctx.peace.db, 'group'), filterMap(ctx.peace.db, 'dm')]
    .some(m => Object.hasOwn(m, kw) && delete m[kw]);
  return R(hit ? `🗑️ Filter "${kw.slice(0, 60)}" deleted.` : `No filter "${kw.slice(0, 60)}". .listfilters`);
}, { groupOnly: true, adminOnly: true, usage: '.delfilter <keyword>' });

// ── Scheduled messages (XBOT setschedule; Peace remind is self-only) ──────
cmd('setschedule', 'tools', 'Schedule a message here: .setschedule 30m <text>', ctx => {
  const m = ctx.arg.match(/^(\d+)([mh])\s+(.+)$/s);
  if (!m) return R('Usage: .setschedule 30m|2h <message>');
  const ms = (+m[1]) * (m[2] === 'h' ? 3600e3 : 60e3);
  if (!(ms >= 60e3) || ms > 30 * 24 * 3600e3)
    return R('Usage: .setschedule 30m|2h <message> — between 1m and 30 days (720h). Nothing scheduled.');
  const gate = boundedQueuePush(ctx.peace.db, 'schedules',
    { at: Date.now() + ms, chat: ctx.chat, from: ctx.from, text: m[3].slice(0, 1000) });
  if (gate !== 'ok')
    return R(gate === 'per-user'
      ? `🗓️ Schedule limit reached (${QUEUE_PER_USER} pending) — nothing scheduled.`
      : '🗓️ Schedule queue full — nothing scheduled, try again later.');
  return R(`🗓️ Scheduled in ${m[1]}${m[2]}: "${m[3].slice(0, 80)}"`);
}, { usage: '.setschedule <30m|2h> <message>' });
cmd('getschedule', 'tools', 'Your scheduled messages here', ctx => {
  const rows = (ctx.peace.db.schedules || []).filter(s => s.chat === ctx.chat);
  if (!rows.length)
    return doorReply('🗓️ *Nothing scheduled here* — no message is waiting ' +
      'to fire in this chat. Set one and it lands on the exact second.',
      [{ label: '🗓️ Schedule hello (30m)', id: '.setschedule 30m hello',
         why: 'fires in exactly 30m' },
       { label: '🗓️ Schedule in 2h', id: '.setschedule 2h hello',
         why: 'fires in exactly 2h' }],
      'Schedules — applied at once');
  return doorReply('🗓️ *Scheduled*\n' + rows.map((s, i) =>
    `${i + 1}. in ${waitText(s.at - Date.now())} — ${s.text.slice(0, 60)}`).join('\n') +
    '\nEach fires on its exact second; delete by number.',
    [{ label: '🗑️ Delete #1', id: '.delschedule 1',
       why: 'cancel the first waiting message' },
     { label: '🗓️ Schedule hello (30m)', id: '.setschedule 30m hello',
       why: 'add another, fires in exactly 30m' }],
    'Schedules — applied at once');
});
cmd('delschedule', 'tools', 'Delete scheduled message by number', ctx => {
  const n = parseInt(ctx.args[0]) - 1;
  const all = ctx.peace.db.schedules || [];
  const mine = all.filter(s => s.chat === ctx.chat);
  // Empty/out-of-range is a state, not a usage loop: the Try button
  // (.delschedule 1) landed back on the same Usage forever.
  if (!mine.length) return R('🗓️ Nothing scheduled here — nothing to delete. Schedule one: .setschedule 30m hello',
    { buttons: [{ id: '.setschedule 30m hello', text: '🗓️ Schedule hello' },
      { id: '.getschedule', text: '🗓️ My schedules' }] });
  if (!mine[n]) return R(`🗓️ No schedule #${String(ctx.args[0] ?? '').slice(0, 20) || '?'} here — you have ${mine.length} (1–${mine.length}). List: .getschedule`,
    { buttons: [{ id: '.getschedule', text: '🗓️ My schedules' }] });
  ctx.peace.db.schedules = all.filter(s => s !== mine[n]);
  return R('🗑️ Schedule deleted.');
}, { usage: '.delschedule <n>' });

// ── Social layer (DULLAH relationship/friends/respect) ────────────────────
// servercap28: social doors read existing operatives only. peace.user()
// seeds a fresh 100,000 account, so .propose/.addfriend/.respect @bot or
// @stranger minted a wallet for Peace / someone who never played, a
// corrupt proposalFrom partnered a person to Peace, a corrupt friends
// shape crashed addfriend, string respect concatenated (9 -> 91), and
// the friend list grew without bound. A proposal to a person who has
// not played is stored pending (bounded map) and seeds nobody; their
// own accept is the act that creates their account.
const FRIEND_CAP = 500;
const isPeace = (ctx, id) => {
  const bot = ctx.botJid || ctx.peace?.botJid;
  return !!bot && sameIdentity(ctx.peace?.db || {}, id, bot);
};
const friendList = u => {
  const raw = Array.isArray(u.friends) ? u.friends : [];
  const clean = [...new Set(raw.filter(f =>
    /^\d{3,20}@(s\.whatsapp\.net|lid)$/.test(f)))]
    .slice(0, FRIEND_CAP);
  u.friends = clean;
  return clean;
};
// next82: proposals junk-value pending-block. A junk pending
// ('banana', an object, self, Peace) blocked every real .propose
// forever — the target never got a real proposal and nothing told
// them to reject. Exact generated shape only: JID -> JID, never
// self, never Peace; junk keys/values drop, real pending kept.
const JID_RE = /^\d{3,20}@(s\.whatsapp\.net|lid)$/;
const validProposal = (ctx, from, to) =>
  typeof from === 'string' && JID_RE.test(from) &&
  typeof to === 'string' && JID_RE.test(to) &&
  from !== to && !isPeace(ctx, from) && !isPeace(ctx, to) &&
  !sameIdentity(ctx.peace?.db || {}, from, to);
const proposalsOf = ctx => {
  const db = ctx.peace.db;
  if (!db.proposals || typeof db.proposals !== 'object' || Array.isArray(db.proposals))
    db.proposals = {};
  for (const [to, from] of Object.entries(db.proposals))
    if (!validProposal(ctx, from, to)) delete db.proposals[to];
  const keys = Object.keys(db.proposals);
  if (keys.length > 5000)
    for (const k of keys.slice(0, keys.length - 5000)) delete db.proposals[k];
  return db.proposals;
};
const pendingOf = (ctx, u, to) => {
  if (u && !validProposal(ctx, u.proposalFrom, to)) delete u.proposalFrom;
  return u?.proposalFrom || proposalsOf(ctx)[to];
};
cmd('propose', 'fun', 'Propose to a user', ctx => {
  const t = ctx.mentions[0];
  if (!t || t === ctx.from) return R('Usage: .propose @user');
  if (isPeace(ctx, t)) return R('💍 Peace itself cannot be proposed to — nothing stored. Name a person: .propose @user');
  if (ctx.u.partner && !isPeace(ctx, ctx.u.partner))
    return R(`💍 You already have a partner: ${tag(ctx.u.partner)}`);
  const tu = existingOperative(ctx.peace, t);
  if (tu?.partner) return R(`💍 ${tag(t)} already has a partner — nothing stored.`);
  const pending = pendingOf(ctx, tu, t);
  if (pending && pending !== ctx.from)
    return R(`💍 ${tag(t)} already has a pending proposal — nothing stored.`);
  if (tu) tu.proposalFrom = ctx.from;
  else proposalsOf(ctx)[t] = ctx.from;
  return R(`💍 ${tag(ctx.from)} proposed to ${tag(t)}! ${tag(t)}: .acceptpartner or .rejectpartner`,
    { mentions: [ctx.from, t] });
}, { usage: '.propose @user' });
cmd('acceptpartner', 'fun', 'Accept a proposal', ctx => {
  const proposals = proposalsOf(ctx);
  const from = pendingOf(ctx, ctx.u, ctx.from);
  delete ctx.u.proposalFrom; delete proposals[ctx.from];
  if (!from || typeof from !== 'string' || isPeace(ctx, from) ||
      sameIdentity(ctx.peace?.db || {}, from, ctx.from))
    return R('💍 No pending proposal.');
  const proposer = existingOperative(ctx.peace, from);
  if (!proposer) return R('💍 No pending proposal — that operative has no account here.');
  if (ctx.u.partner && !isPeace(ctx, ctx.u.partner))
    return R(`💍 You already have a partner: ${tag(ctx.u.partner)}`);
  if (proposer.partner && proposer.partner !== ctx.from)
    return R('💍 That proposal is stale — they already have a partner.');
  ctx.u.partner = from; proposer.partner = ctx.from;
  return R(`💞 ${tag(from)} + ${tag(ctx.from)} are now partners!`, { mentions: [from, ctx.from] });
});
cmd('rejectpartner', 'fun', 'Reject a proposal', ctx => {
  const proposals = proposalsOf(ctx);
  if (!pendingOf(ctx, ctx.u, ctx.from)) return R('💍 No pending proposal.');
  delete ctx.u.proposalFrom; delete proposals[ctx.from];
  return R('💔 Proposal rejected.');
});
cmd('partner', 'fun', 'Your partner', ctx =>
  R(ctx.u.partner && !isPeace(ctx, ctx.u.partner)
    ? `💞 Partner: ${tag(ctx.u.partner)}` : '💍 Single. .propose @user',
    ctx.u.partner && !isPeace(ctx, ctx.u.partner) ? { mentions: [ctx.u.partner] } : {}));
cmd('breakup', 'fun', 'Break up with your partner', ctx => {
  if (!ctx.u.partner) return R('💍 No partner to break up with.');
  const p = ctx.u.partner;
  delete ctx.u.partner;
  const pu = existingOperative(ctx.peace, p);
  if (pu && pu.partner === ctx.from) delete pu.partner;
  return R(`💔 ${tag(ctx.from)} broke up with ${tag(p)}.`, { mentions: [ctx.from, p] });
});
cmd('addfriend', 'fun', 'Add a friend', ctx => {
  const t = ctx.mentions[0];
  if (!t || t === ctx.from) return R('Usage: .addfriend @user');
  if (isPeace(ctx, t)) return R('🤝 Peace itself cannot be friended — nothing stored. Name a person: .addfriend @user');
  const tu = existingOperative(ctx.peace, t);
  if (!tu) return R(`🤝 ${tag(t)} has no account here yet — never played, nothing stored. They can start with .wallet`);
  const f = friendList(ctx.u), tf = friendList(tu);
  if (!f.includes(t) && f.length >= FRIEND_CAP)
    return R(`🤝 Friend list full (${FRIEND_CAP}) — nothing added.`);
  if (!tf.includes(ctx.from) && tf.length >= FRIEND_CAP)
    return R(`🤝 ${tag(t)}'s friend list is full (${FRIEND_CAP}) — nothing added.`);
  if (!f.includes(t)) f.push(t);
  if (!tf.includes(ctx.from)) tf.push(ctx.from);
  return R(`🤝 ${tag(ctx.from)} + ${tag(t)} are friends.`, { mentions: [ctx.from, t] });
}, { usage: '.addfriend @user' });
cmd('friends', 'fun', 'Your friends list', ctx => {
  const f = friendList(ctx.u);
  return R(f.length ? '🤝 *Friends*\n' + f.map(tag).join('\n') : '🤝 No friends yet. .addfriend @user',
    { mentions: f });
});
cmd('respect', 'fun', 'Give respect to a user (daily)', ctx => {
  const t = ctx.mentions[0];
  if (!t || t === ctx.from) return R('Usage: .respect @user');
  if (isPeace(ctx, t)) return R('🫡 Peace itself collects no respect — nothing stored. Name a person: .respect @user');
  const tu = existingOperative(ctx.peace, t);
  if (!tu) return R(`🫡 ${tag(t)} has no account here yet — never played, nothing stored.`);
  const left = ctx.peace.cool(ctx.u, 'respect', 20 * 3600e3);
  if (left) return doorReply(`⏳ *Respect already given today* — one salute per 20h, ` +
    `so respect cannot be farmed into a number. Yours refills in ${waitText(left)}; ` +
    `${tag(t)} keeps the one you gave. Meanwhile:`,
    [{ label: '🤝 Friends', id: '.friends', why: 'Your people, one tap' },
     { label: '🏆 Leaderboard', id: '.leaderboard', why: 'Who is actually ahead' }],
    '🫡 Respect doors');
  ctx.u.last.respect = Date.now();
  const cur = typeof tu.respect === 'number' && Number.isFinite(tu.respect) && tu.respect > 0
    ? Math.min(Math.floor(tu.respect), 1e9) : 0;
  tu.respect = cur + 1;
  return R(`🫡 ${tag(t)} now has ${tu.respect} respect.`, { mentions: [t] });
}, { usage: '.respect @user' });

// ── Scripture / reference (4+ repos) ──────────────────────────────────────
cmd('bible', 'search', 'Bible verse lookup', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .bible john 3:16');
  const j = await getJSON(ctx, `https://bible-api.com/${encodeURIComponent(ctx.arg)}`);
  return R(`📖 *${j.reference}*\n${j.text.trim().slice(0, 1500)}`);
}), { usage: '.bible <reference>' });
cmd('quran', 'search', 'Quran verse lookup (surah:ayah)', guarded(async ctx => {
  const m = ctx.arg.match(/^(\d{1,3})[:\s](\d{1,3})$/);
  if (!m) return R('Usage: .quran 2:255');
  const j = await getJSON(ctx, `https://api.alquran.cloud/v1/ayah/${m[1]}:${m[2]}/en.asad`);
  return R(`📖 *Quran ${m[1]}:${m[2]}* (${j.data.surah.englishName})\n${j.data.text.slice(0, 1500)}`);
}), { usage: '.quran <surah:ayah>' });
cmd('urban', 'search', 'Urban Dictionary lookup', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .urban <word>');
  const j = await getJSON(ctx,
    `https://api.urbandictionary.com/v0/define?term=${encodeURIComponent(ctx.arg)}`);
  const d = j.list?.[0];
  return R(d ? `📚 *${d.word}*\n${d.definition.replace(/[\[\]]/g, '').slice(0, 1000)}`
    : `No definition for "${ctx.arg}".`);
}), { usage: '.urban <word>' });
cmd('countryinfo', 'search', 'Country information', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .countryinfo nigeria');
  const j = await getJSON(ctx,
    `https://restcountries.com/v3.1/name/${encodeURIComponent(ctx.arg)}?fields=name,capital,population,region,currencies,languages,flag`);
  const c = j[0];
  return R(`${c.flag} *${c.name.common}*\nCapital: ${c.capital?.[0] || '-'} · Region: ${c.region}\n` +
    `Population: ${c.population.toLocaleString()}\nCurrency: ${Object.values(c.currencies || {}).map(x => x.name).join(', ')}\n` +
    `Languages: ${Object.values(c.languages || {}).join(', ')}`);
}), { usage: '.countryinfo <country>' });
cmd('iplookup', 'search', 'IP address lookup', guarded(async ctx => {
  const ip = ctx.args[0];
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip || '')) return R('Usage: .iplookup 8.8.8.8');
  const j = await getJSON(ctx, `http://ip-api.com/json/${ip}`);
  return R(j.status === 'success'
    ? `🌐 ${ip}\n${j.city}, ${j.regionName}, ${j.country}\nISP: ${j.isp}\nTZ: ${j.timezone}`
    : `No data for ${ip}.`);
}), { usage: '.iplookup <ip>' });
cmd('domainwhois', 'search', 'Domain registration lookup', guarded(async ctx => {
  const d = (ctx.args[0] || '').replace(/^https?:\/\//, '').split('/')[0];
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(d)) return R('Usage: .domainwhois example.com');
  const j = await getJSON(ctx, `https://rdap.org/domain/${d}`);
  const ev = Object.fromEntries((j.events || []).map(e => [e.eventAction, e.eventDate?.slice(0, 10)]));
  return R(`🌐 *${d}*\nStatus: ${(j.status || []).join(', ') || '-'}\nRegistered: ${ev.registration || '-'}\nExpires: ${ev.expiration || '-'}`);
}), { usage: '.domainwhois <domain>' });

// ── Money / units / age (DULLAH conversion/age; currency in 4+ repos) ─────
cmd('currency', 'tools', 'Convert currency: .currency 100 USD NGN', guarded(async ctx => {
  const [amt, from, to] = [parseFloat(ctx.args[0]),
    (ctx.args[1] || '').toUpperCase(), (ctx.args[2] || '').toUpperCase()];
  if (!amt || !/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to))
    return R('Usage: .currency 100 USD NGN');
  const j = await getJSON(ctx,
    `https://api.frankfurter.app/latest?amount=${amt}&from=${from}&to=${to}`);
  const out = j.rates?.[to];
  return R(out ? `💱 ${amt} ${from} = *${out.toLocaleString()} ${to}* (rate ${j.date})`
    : `No rate ${from}→${to}.`);
}), { usage: '.currency <amt> <FROM> <TO>', aliases: ['convertcurrency', 'fx'] });
const UNITS = { km: ['m', 1000], m: ['km', 0.001], mi: ['km', 1.60934], kg: ['lb', 2.20462],
  lb: ['kg', 0.453592], cm: ['in', 0.393701], in: ['cm', 2.54], l: ['gal', 0.264172],
  gal: ['l', 3.78541], gb: ['mb', 1024], mb: ['gb', 1 / 1024] };
cmd('conversion', 'tools', 'Unit conversion: .conversion 5 km', ctx => {
  const amt = parseFloat(ctx.args[0]), unit = (ctx.args[1] || '').toLowerCase();
  if (ctx.args[1] === 'c' || ctx.args[1] === 'f') {
    const f = ctx.args[1] === 'c';
    return R(`🌡️ ${amt}°${f ? 'C' : 'F'} = ${(f ? amt * 9 / 5 + 32 : (amt - 32) * 5 / 9).toFixed(1)}°${f ? 'F' : 'C'}`);
  }
  const u = UNITS[unit];
  if (!amt || !u) return R(`Usage: .conversion 5 <${Object.keys(UNITS).join('|')}|c|f>`);
  return R(`📐 ${amt} ${unit} = ${(amt * u[1]).toLocaleString(undefined, { maximumFractionDigits: 4 })} ${u[0]}`);
}, { usage: '.conversion <amt> <unit>', aliases: ['unitconvert'] });
cmd('agecalc', 'tools', 'Age from birthdate', ctx => {
  if (ctx.args.length > 1) return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — nothing calculated. Usage: .age <YYYY-MM-DD>`);
  const d = new Date(ctx.args[0] || '');
  if (isNaN(d)) return R('Usage: .age 2000-01-15');
  const now = new Date();
  if (d > now) return R('🎂 That birthdate is in the future — nothing calculated. Usage: .age 2000-01-15');
  if (now.getFullYear() - d.getFullYear() > 150)
    return R('🎂 That birthdate is over 150 years ago — not a living age, nothing calculated. Usage: .age 2000-01-15');
  let years = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) years--;
  const days = Math.floor((now - d) / 86400e3);
  return R(`🎂 Age: *${years} years* (${days.toLocaleString()} days)`);
}, { usage: '.age <YYYY-MM-DD>', aliases: ['agefrom'] });

// ── Word Chain multiplayer (FEI wcg) ──────────────────────────────────────
cmd('wcg', 'games', 'Word chain: next word starts with last letter', ctx => {
  const g = (ctx.peace.db.games[ctx.chat] ??= {});
  const sub = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1)
    return R(`⚠️ Extra "${ctx.args[1]}" — nothing changed. Usage: .wcg <word>|start|stop`);
  if (!g.wcg && sub && sub !== 'start')
    return R(`⚠️ No live Word Chain — "${sub.slice(0, 40)}" is not a start. Usage: .wcg start, then .wcg <word>`);
  if (sub === 'start' || !g.wcg) {
    g.wcg = { last: 'peace', used: ['peace'], players: {}, alive: true };
    return R('🔤 *Word Chain* started! Last word: *peace* — next word starts with *E*. .wcg <word>');
  }
  if (sub === 'stop') { delete g.wcg; return R('🔤 Word Chain stopped.'); }
  const word = sub.replace(/[^a-z]/g, '');
  if (word.length < 3) return R('Usage: .wcg <word 3+ letters> | start | stop');
  const need = g.wcg.last.slice(-1);
  if (word[0] !== need)
    return R(`❌ Must start with *${need.toUpperCase()}* (last: ${g.wcg.last}).`);
  if (g.wcg.used.includes(word)) return R(`❌ "${word}" already used.`);
  g.wcg.used.push(word); g.wcg.last = word;
  g.wcg.players[ctx.from] = (g.wcg.players[ctx.from] || 0) + 1;
  ctx.u.wallet += 1000;
  return R(`✅ *${word}* (+₦1,000) — next starts with *${word.slice(-1).toUpperCase()}*. Chain: ${g.wcg.used.length}`);
}, { usage: '.wcg <word>|start|stop', aliases: ['wordchain'] });

// ── Football table (DULLAH league tables, one command) ────────────────────
const LEAGUES = { epl: '4328', laliga: '4335', seriea: '4332', bundesliga: '4331',
  ligue1: '4334', eredivisie: '4337' };
// Season derives from the date (Aug-Jul), never hard-coded: the
// frozen 2026-2027 would serve last season's table forever after
// Aug 2027. WAT month decides the boundary.
export function tableSeason(now = new Date()) {
  const wat = new Date(now.getTime() + 3600e3);
  const y = wat.getUTCFullYear();
  return wat.getUTCMonth() >= 7 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
}
cmd('table', 'search', 'Football league table', guarded(async ctx => {
  const league = (ctx.args[0] || 'epl').toLowerCase();
  if (!LEAGUES[league]) return R(`Usage: .table <${Object.keys(LEAGUES).join('|')}>`);
  const j = await getJSON(ctx,
    `https://www.thesportsdb.com/api/v1/json/3/lookuptable.php?l=${LEAGUES[league]}&s=${tableSeason()}`);
  const rows = (j.table || []).slice(0, 10);
  if (!rows.length) return R(`No table data for ${league} yet.`);
  return R(`⚽ *${league.toUpperCase()}*\n` + rows.map(t =>
    `${t.intRank}. ${t.strTeam} — ${t.intPoints}pts (${t.intWin}W ${t.intDraw}D ${t.intLoss}L)`).join('\n'));
}), { usage: '.table <epl|laliga|seriea|bundesliga|ligue1|eredivisie>',
  aliases: ['epl', 'laliga', 'seriea', 'bundesliga'] });

export const XMD_COMMANDS = C;
