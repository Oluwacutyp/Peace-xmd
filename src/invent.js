// Originated WhatsApp-native mechanisms (owner 2026-12-31: invent, don't
// wait to be shown). Registry audit first: antidelete/viewonce/transcribe/
// schedule/welcome/remind already exist — these five did not:
//  .ghostpoll   poll that deletes itself at close + closing card
//  .announceat  scheduled group announcement with real buttons
//  .rsvp        event RSVP, buttons, change-your-mind, tally, close
//  .countdown   named countdowns saved per chat, exact remaining, refresh
//  .rollcall    attendance check-in, one tap, list, close
// State in db.invent (persisted by engine save); the adapter's 15s tick
// fires dueInvent() so schedules survive restarts.
import { randomBytes } from 'node:crypto';
import { doorReply } from './corepack.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const tag = jid => '@' + String(jid).split('@')[0];
const id6 = () => randomBytes(3).toString('hex');
// Persisted invent state is attacker-sized without bounds: any DM
// user could schedule unlimited 5k-char announces (1MB per 200),
// any group member unlimited RSVPs/rollcalls that never prune,
// votes grew forever, and a corrupt store internal-failed every
// door + threw the adapter tick. Sanitize on touch (scan-capped),
// cap pending/open per chat + global like ghostpoll already did.
const plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
const sstr = (v, n) => typeof v === 'string' && v ? v.slice(0, n) : null;
const fin = v => Number.isFinite(v) ? v : null;
const SCAN = 2000, PER_CHAT = 10, GLOBAL = 100, VOTE_CAP = 1000;
function cleanButtons(b) {
  if (!Array.isArray(b)) return [];
  return b.slice(0, 3).map(x => plain(x) && sstr(x.label, 40) &&
      sstr(x.id, 80)?.startsWith('.')
    ? { label: x.label.slice(0, 40), id: x.id.slice(0, 80) } : null)
    .filter(Boolean);
}
function cleanTimed(list, kind) {
  if (!Array.isArray(list)) return [];
  const out = [], perChat = new Map(); let pending = 0, done = 0;
  for (const x of list.slice(0, SCAN)) {
    if (!plain(x) || !sstr(x.id, 32) || !sstr(x.chat, 128) ||
        fin(x.at) === null) continue;
    const isDone = x.done === true;
    if (!isDone) {
      if (pending >= GLOBAL || (perChat.get(x.chat) || 0) >= PER_CHAT)
        continue;
      pending++; perChat.set(x.chat, (perChat.get(x.chat) || 0) + 1);
    } else if (++done > GLOBAL) continue;
    if (kind === 'announce') {
      if (!sstr(x.text, 500)) continue;
      out.push({ id: x.id.slice(0, 32), chat: x.chat.slice(0, 128),
        text: x.text.slice(0, 500), buttons: cleanButtons(x.buttons),
        at: x.at, done: isDone, by: sstr(x.by, 128),
        claimedAt: fin(x.claimedAt) || 0 });
    } else {
      if (!sstr(x.question, 255) || !Array.isArray(x.options)) continue;
      out.push({ id: x.id.slice(0, 32), chat: x.chat.slice(0, 128),
        question: x.question.slice(0, 255),
        options: x.options.filter(o => typeof o === 'string')
          .slice(0, 12).map(o => o.slice(0, 100)),
        at: x.at, done: isDone, msgId: sstr(x.msgId, 128),
        claimedAt: fin(x.claimedAt) || 0,
        retries: fin(x.retries) || 0,
        tallyUnavailable: x.tallyUnavailable === true,
        ...(Array.isArray(x.votes)
          ? { votes: x.votes.slice(-10000) } : {}) });
    }
  }
  return out;
}
function cleanEvents(map, kind) {
  if (!plain(map)) return {};
  const out = {}, perChat = new Map(); let open = 0, closed = 0;
  const now = Date.now();
  for (const [key, ev] of Object.entries(map).slice(0, SCAN)) {
    if (!plain(ev) || !sstr(ev.chat, 128) || !sstr(ev.title, 120) ||
        !sstr(ev.host, 128)) continue;
    const isClosed = ev.closed === true;
    const created = fin(ev.created) || 0;
    if (isClosed && created && now - created > 7 * 864e5) continue;
    if (!isClosed) {
      if (open >= GLOBAL || (perChat.get(ev.chat) || 0) >= PER_CHAT)
        continue;
      open++; perChat.set(ev.chat, (perChat.get(ev.chat) || 0) + 1);
    } else if (++closed > GLOBAL) continue;
    const raw = kind === 'rsvp' ? ev.votes : ev.here;
    const people = {};
    if (plain(raw)) for (const [j, v] of
        Object.entries(raw).slice(0, VOTE_CAP)) {
      if (kind === 'rsvp') {
        if (['going', 'maybe', 'no'].includes(v)) people[j.slice(0, 128)] = v;
      } else if (fin(v) !== null) people[j.slice(0, 128)] = v;
    }
    out[key.slice(0, 32)] = { id: key.slice(0, 32),
      chat: ev.chat.slice(0, 128), title: ev.title.slice(0, 120),
      host: ev.host.slice(0, 128), closed: isClosed, created,
      ...(kind === 'rsvp' ? { votes: people } : { here: people }) };
  }
  return out;
}
function cleanCountdowns(map) {
  if (!plain(map)) return {};
  const out = {};
  for (const [chat, list] of Object.entries(map).slice(0, 1000)) {
    if (!Array.isArray(list)) continue;
    const clean = list.filter(cd => plain(cd) && sstr(cd.title, 80) &&
        fin(cd.at) !== null).slice(-10)
      .map(cd => ({ title: cd.title.slice(0, 80), at: cd.at,
        by: sstr(cd.by, 128) }));
    if (clean.length) out[chat.slice(0, 128)] = clean;
  }
  return out;
}
export function store(db) {
  if (!plain(db)) return { announces: [], ghosts: [], rsvps: {},
    rollcalls: {}, countdowns: {} };
  if (!plain(db.invent)) db.invent = {};
  const st = db.invent;
  st.announces = cleanTimed(st.announces, 'announce');
  st.ghosts = cleanTimed(st.ghosts, 'ghost');
  st.rsvps = cleanEvents(st.rsvps, 'rsvp');
  st.rollcalls = cleanEvents(st.rollcalls, 'rollcall');
  st.countdowns = cleanCountdowns(st.countdowns);
  return st;
}
const openFull = (map, chat) => {
  const open = Object.values(map).filter(e => !e.closed);
  return open.length >= GLOBAL ||
    open.filter(e => e.chat === chat).length >= PER_CHAT;
};

const DUR = { s: 1e3, m: 6e4, h: 36e5, d: 864e5 };
export function parseDuration(s = '') {
  const m = String(s).trim().match(/^(\d+)([smhd])$/i);
  return m ? +m[1] * DUR[m[2].toLowerCase()] : null;
}
// Exact clock (scenedelta13): the old fmtDur rounded to the second,
// dropped seconds entirely past the hour (2d4h30m30s read "2d 4h
// 30m") and padded zero units ("2h 0m"). Remaining time never
// understates: ceil to the second, every nonzero unit named.
const fmtDur = ms => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600),
    m = Math.floor(s % 3600 / 60), sec = s % 60;
  return [d && `${d}d`, h && `${h}h`, m && `${m}m`, sec && `${sec}s`]
    .filter(Boolean).join(' ') || '0s';
};

// ── .ghostpoll ───────────────────────────────────────────────────────────
const GHOST_BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const ghostClean = x => String(x ?? '').replace(GHOST_BAD, '')
  .replace(/\s+/g, ' ').trim();
export function parseGhostPoll(arg = '') {
  const usage = { error: '👻 *Ghost poll* — a poll that deletes itself when it closes.\n' +
    '▶ .ghostpoll Best food? | Jollof | Suya --for 10m\n' +
    'Vote in the poll; at close it vanishes and a closing card lands.' };
  // --for lives after the question, as a standalone token: a
  // "--for 10m" inside the question is words, and malformed or
  // unknown flags are named instead of glued onto an option.
  const raw = String(arg);
  const bar = raw.indexOf('|');
  const head = bar < 0 ? raw : raw.slice(0, bar);
  let tail = bar < 0 ? '' : raw.slice(bar);
  if ((tail.match(/--for\b/g) || []).length > 1)
    return { error: '👻 Duplicate --for — give the ghost poll one lifetime.' };
  let forMs = 10 * 6e4;
  tail = tail.replace(/--for\s+(\d+[smhd])(?=$|[\s|])/i,
    (_, d) => (forMs = parseDuration(d), ''));
  const unknown = tail.match(/--[a-z]+/i);
  if (unknown) return { error:
    `👻 Unknown ghost poll flag ${unknown[0]}. Only --for 10m (30s–7d).` };
  const [rawQ, ...rawOpts] = (head + tail).split('|');
  const question = ghostClean(rawQ);
  const options = rawOpts.map(ghostClean).filter(Boolean);
  if (!question || options.length < 2) return usage;
  if ([...question].length > 255)
    return { error: '👻 Ghost poll question too long: max 255 characters.' };
  if (options.length > 12)
    return { error: `👻 Too many ghost poll options: ${options.length} given, max 12.` };
  if (options.some(o => [...o].length > 100))
    return { error: '👻 Ghost poll option too long: max 100 characters each.' };
  if (new Set(options).size !== options.length)
    return { error: '👻 Duplicate ghost poll options — each option must be different.' };
  return { question, options, forMs:
    Math.min(Math.max(forMs, 3e4), 7 * 864e5) };
}
cmd('ghostpoll', 'group', 'Disappearing poll: deletes itself at close + closing card',
  ctx => {
    // A channel/status/broadcast post cannot carry a votable
    // poll: refuse in words, record nothing, claim no close.
    if (/@(newsletter|broadcast)$/.test(String(ctx.chat || '')))
      return R('👻 Ghost polls need a group or DM — a channel/status ' +
        'post cannot carry a votable poll. Nothing was scheduled.');
    const p = parseGhostPoll(ctx.arg);
    if (p.error) return R(p.error);
    const st = store(ctx.peace.db);
    const pending = st.ghosts.filter(g => !g.done);
    if (pending.filter(g => g.chat === ctx.chat).length >= 10 ||
        pending.length >= 100)
      return R('👻 Too many ghost polls still open here — let one ' +
        'close first, then start another. Nothing was scheduled.');
    const rec = { id: id6(), chat: ctx.chat, question: p.question,
      options: p.options, at: Date.now() + p.forMs, done: false, msgId: null };
    st.ghosts.push(rec);
    return R(`👻 *Ghost poll* closes in ${fmtDur(p.forMs)} — then the poll deletes itself and a closing card lands with the final tally. Vote now 👇`,
      { action: { type: 'ghostpoll', recId: rec.id, poll:
        { question: p.question, options: p.options, selectable: 1,
          endsMs: p.forMs } } });
  }, { usage: '.ghostpoll Question? | A | B [--for 10m]' });

// ── .announceat ──────────────────────────────────────────────────────────
export function parseAnnounceAt(arg = '') {
  const [head, ...btnParts] = String(arg).split('|').map(x => x.trim());
  const m = head.match(/^(\d+[smhd])\s+(.+)$/i);
  if (!m) return { error: '📣 *Scheduled announcement* with buttons.\n' +
    '▶ .announceat 10m Game night starts! | Join game:.season | Menu:.menu\n' +
    '▶ .announceat list · .announceat cancel <id>' };
  if (m[2].length > 500)
    return { error: '📣 Announcement text too long: max 500 characters — nothing scheduled.' };
  const buttons = btnParts.slice(0, 3).map(part => {
    const i = part.lastIndexOf(':');
    return i > 0 ? { label: part.slice(0, i).trim().slice(0, 40),
        id: part.slice(i + 1).trim().slice(0, 80) }
      : { label: part.slice(0, 40), id: '.menu' };
  }).filter(b => b.label && b.id.startsWith('.'));
  return { forMs: Math.min(Math.max(parseDuration(m[1]), 1e4), 30 * 864e5),
    text: m[2], buttons };
}
cmd('announceat', 'group', 'Schedule a group announcement with buttons (.announceat 10m text | Label:.cmd)',
  ctx => {
    const st = store(ctx.peace.db);
    const sub = (ctx.args[0] || '').toLowerCase();
    if (sub === 'list') {
      const mine = st.announces.filter(a => a.chat === ctx.chat && !a.done);
      if (!mine.length)
        return R('📣 Nothing scheduled here. ▶ .announceat 10m Game night! | Join:.season');
      return doorReply('📣 *Scheduled here* — each fires by itself at its clock:\n' +
        mine.map(a => `• ${a.id} in ${fmtDur(a.at - Date.now())} — ${a.text.slice(0, 60)}`).join('\n'),
        mine.slice(0, 3).map(a => ({ label: `🗑️ Cancel ${a.id}`,
          id: `.announceat cancel ${a.id}`,
          why: `stops “${a.text.slice(0, 40)}” before it fires` })),
        'Scheduled announcements — applied at once');
    }
    if (sub === 'cancel') {
      const a = st.announces.find(x => x.id === ctx.args[1] && x.chat === ctx.chat);
      if (!a || a.done) return R('📣 No pending announcement with that id here. .announceat list');
      a.done = true;
      return R(`🗑️ Cancelled: “${a.text.slice(0, 60)}”`);
    }
    if (ctx.isGroup && !ctx.isAdmin && !ctx.isOwner)
      return R('🛡️ Group admins schedule announcements here — ask an admin, or use it in my DM.');
    const p = parseAnnounceAt(ctx.arg);
    if (p.error) return R(p.error);
    const pending = st.announces.filter(a => !a.done);
    if (pending.length >= GLOBAL ||
        pending.filter(a => a.chat === ctx.chat).length >= PER_CHAT)
      return R('📣 Too many announcements still scheduled here — let one ' +
        'fire or cancel one first. Nothing was scheduled.');
    const rec = { id: id6(), chat: ctx.chat, text: p.text, buttons: p.buttons,
      at: Date.now() + p.forMs, done: false, by: ctx.from };
    st.announces.push(rec);
    return doorReply(`📣 Scheduled in ${fmtDur(p.forMs)}: “${p.text.slice(0, 80)}”` +
      (p.buttons.length ? `\nButtons: ${p.buttons.map(b => b.label).join(' · ')}` : '') +
      `\nIt fires by itself at that clock, restart or not. Id ${rec.id}.`,
      [{ label: '📣 Scheduled', id: '.announceat list',
         why: 'every pending announcement here' },
       { label: `🗑️ Cancel ${rec.id}`, id: `.announceat cancel ${rec.id}`,
         why: 'stops it before it fires' }],
      'Announcement scheduled — applied at once');
  }, { usage: '.announceat <10m|2h> <text> [| Label:.command] · list · cancel <id>' });

// ── .rsvp ────────────────────────────────────────────────────────────────
const nameList = jids => jids.slice(0, 20).map(tag).join(' ') +
  (jids.length > 20 ? ` …and ${jids.length - 20} more` : '');
export function rsvpCard(ev) {
  const v = Object.values(ev.votes || {});
  const n = k => v.filter(x => x === k).length;
  const names = k => nameList(Object.entries(ev.votes || {})
    .filter(([, x]) => x === k).map(([j]) => j));
  return `🎟️ *RSVP — ${ev.title}*${ev.closed ? ' (closed)' : ''}\n` +
    `✅ Going ${n('going')} · 🤔 Maybe ${n('maybe')} · ❌ No ${n('no')}` +
    (names('going') ? `\nGoing: ${names('going')}` : '') +
    `\nTap below, or .rsvp vote ${ev.id} going|maybe|no` +
    (ev.closed ? '' : `\nHost closes: .rsvp close ${ev.id}`);
}
const rsvpButtons = id => [
  { id: `.rsvp vote ${id} going`, label: '✅ Going' },
  { id: `.rsvp vote ${id} maybe`, label: '🤔 Maybe' },
  { id: `.rsvp vote ${id} no`, label: '❌ No' }];
cmd('rsvp', 'group', 'Event RSVP with buttons: going/maybe/no, tally, close',
  ctx => {
    const st = store(ctx.peace.db);
    const [sub, a, b] = ctx.args;
    if (sub === 'vote' || sub === 'close' || sub === 'show') {
      const ev = st.rsvps[a];
      if (!ev || ev.chat !== ctx.chat)
        return R('🎟️ No RSVP with that id here. Start one: .rsvp Game night Friday');
      if (sub === 'close') {
        if (ev.host !== ctx.from && !ctx.isAdmin && !ctx.isOwner)
          return R('👑 Only the host or an admin closes this RSVP.');
        ev.closed = true;
        return R(rsvpCard(ev) + '\n🔒 RSVP closed — final list above.',
          { mentions: Object.keys(ev.votes).slice(0, 100) });
      }
      if (sub === 'vote') {
        if (ev.closed) return R(rsvpCard(ev) + '\n🔒 This RSVP is closed.');
        if (!['going', 'maybe', 'no'].includes(b))
          return R(`🎟️ Pick one: .rsvp vote ${ev.id} going|maybe|no`,
            { buttons: rsvpButtons(ev.id) });
        if (!(ctx.from in ev.votes) &&
            Object.keys(ev.votes).length >= VOTE_CAP)
          return R(`🎟️ This RSVP is full (${VOTE_CAP} voters) — your vote was not recorded.`);
        ev.votes[ctx.from] = b;
      }
      return R(rsvpCard(ev), { buttons: ev.closed ? [] : rsvpButtons(ev.id),
        mentions: Object.keys(ev.votes).slice(0, 100) });
    }
    if (!ctx.arg) return R('🎟️ *RSVP* — who is actually coming?\n' +
      '▶ .rsvp Game night Friday 8pm\nButtons land for Going / Maybe / No; ' +
      'tap again to change your mind.');
    if (openFull(st.rsvps, ctx.chat))
      return R('🎟️ Too many RSVPs still open here — close one first. Nothing was started.');
    const ev = { id: id6(), chat: ctx.chat, title: ctx.arg.slice(0, 120),
      host: ctx.from, votes: {}, closed: false, created: Date.now() };
    st.rsvps[ev.id] = ev;
    return R(rsvpCard(ev), { buttons: rsvpButtons(ev.id) });
  }, { usage: '.rsvp <event> · vote <id> going|maybe|no · close <id>' });

// ── .rollcall ────────────────────────────────────────────────────────────
export function rollcallCard(rc) {
  const here = Object.keys(rc.here || {});
  return `🙋 *Roll call — ${rc.title}*${rc.closed ? ' (closed)' : ''}\n` +
    `${here.length} checked in` +
    (here.length ? `: ${nameList(here)}` : ' — be first') +
    (rc.closed ? '' : `\nTap below or .rollcall here ${rc.id}` +
      `\nHost closes: .rollcall close ${rc.id}`);
}
cmd('rollcall', 'group', 'Attendance check-in: tap I am here, list, close',
  ctx => {
    const st = store(ctx.peace.db);
    const [sub, a] = ctx.args;
    if (sub === 'here' || sub === 'close' || sub === 'show') {
      const rc = st.rollcalls[a];
      if (!rc || rc.chat !== ctx.chat)
        return R('🙋 No roll call with that id here. Start: .rollcall Morning check');
      if (sub === 'close') {
        if (rc.host !== ctx.from && !ctx.isAdmin && !ctx.isOwner)
          return R('👑 Only the host or an admin closes this roll call.');
        rc.closed = true;
        return R(rollcallCard(rc) + '\n🔒 Roll call closed.',
          { mentions: Object.keys(rc.here).slice(0, 100) });
      }
      if (sub === 'here') {
        if (rc.closed) return R(rollcallCard(rc) + '\n🔒 This roll call is closed.');
        if (rc.here[ctx.from])
          return R(`🙋 ${tag(ctx.from)} already checked in.\n` + rollcallCard(rc),
            { mentions: [ctx.from] });
        if (Object.keys(rc.here).length >= VOTE_CAP)
          return R(`🙋 This roll call is full (${VOTE_CAP} checked in) — you were not added.`);
        rc.here[ctx.from] = Date.now();
      }
      return R(rollcallCard(rc), { mentions: Object.keys(rc.here).slice(0, 100),
        buttons: rc.closed ? [] :
          [{ id: `.rollcall here ${rc.id}`, label: '🙋 I am here' }] });
    }
    if (!ctx.arg) return R('🙋 *Roll call* — who is present, one tap.\n' +
      '▶ .rollcall Morning check\nMembers tap “I am here”; host closes for the final list.');
    if (openFull(st.rollcalls, ctx.chat))
      return R('🙋 Too many roll calls still open here — close one first. Nothing was started.');
    const rc = { id: id6(), chat: ctx.chat, title: ctx.arg.slice(0, 120),
      host: ctx.from, here: {}, closed: false, created: Date.now() };
    st.rollcalls[rc.id] = rc;
    return R(rollcallCard(rc),
      { buttons: [{ id: `.rollcall here ${rc.id}`, label: '🙋 I am here' }] });
  }, { usage: '.rollcall <title> · here <id> · close <id>' });

// ── .countdown ───────────────────────────────────────────────────────────
export function countdownCard(cd, now = Date.now()) {
  const left = cd.at - now;
  return left <= 0
    ? `⏳ *${cd.title}* — time reached! 🎉`
    : `⏳ *${cd.title}*\n${fmtDur(left)} to go · ` +
      `${new Date(cd.at).toLocaleString('en-GB', { timeZone: 'Africa/Lagos' })} WAT`;
}
// Example dates must stay in the future forever: hard-coded
// 2027-01-01/2026-12-31 examples rotted into past dates the door
// itself refuses, so every help/refusal reply suggested a dead
// command. Derive both from WAT today: +7 days, next crossover.
export function countdownExamples(now = Date.now()) {
  const wat = new Date(now + 3600e3); // WAT = UTC+1, no DST
  const iso = d => d.toISOString().slice(0, 10);
  const soon = new Date(Date.UTC(wat.getUTCFullYear(),
    wat.getUTCMonth(), wat.getUTCDate() + 7));
  let cross = Date.UTC(wat.getUTCFullYear(), 11, 31, 22, 59);
  if (cross <= now) cross = Date.UTC(wat.getUTCFullYear() + 1, 11, 31, 22, 59);
  return { soon: `.countdown ${iso(soon)} Galaxy Party`,
    cross: `.countdown ${iso(new Date(cross + 3600e3))} 23:59 Crossover` };
}
cmd('countdown', 'tools', 'Named countdowns saved per chat (.countdown YYYY-MM-DD Title)',
  ctx => {
    const st = store(ctx.peace.db);
    const mine = st.countdowns[ctx.chat] ??= [];
    const ex = countdownExamples();
    if ((ctx.args[0] || '').toLowerCase() === 'list' || !ctx.arg)
      return R(mine.length ? '⏳ *Countdowns here*\n' +
          mine.map(cd => countdownCard(cd)).join('\n\n') +
          `\nAdd: ${ex.soon}`
        : '⏳ *Countdown* — saved here, refresh any time.\n' +
          `▶ ${ex.soon}\n▶ ${ex.cross}`);
    const m = ctx.arg.match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}))?\s+(.+)$/);
    if (!m) return R(`⏳ Give a date and a name:\n▶ ${ex.soon}\n` +
      `▶ ${ex.cross} · .countdown list`);
    // Date.parse rolls impossible dates over (2027-02-31 became
    // 03/03, 24:00 became tomorrow) and saved them as real.
    // Validate the calendar itself; past/absurd dates are named
    // and never saved (they evicted real countdowns at the cap).
    const [yy, mo, dd] = m[1].split('-').map(Number);
    const [hh, mi] = (m[2] || '00:00').split(':').map(Number);
    const daysIn = [31, (yy % 4 === 0 && yy % 100 !== 0) || yy % 400 === 0
      ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1];
    if (!daysIn || dd < 1 || dd > daysIn || hh > 23 || mi > 59)
      return R('⏳ That date does not exist on the calendar — use a real YYYY-MM-DD date. Nothing saved.');
    // Date-only means end of that day WAT: midnight made
    // ".countdown <tomorrow> Party" refuse as already passed
    // for most of the day before it.
    const at = Date.parse(m[2] ? `${m[1]}T${m[2]}:00+01:00`
      : `${m[1]}T23:59:59+01:00`); // WAT
    if (!Number.isFinite(at)) return R('⏳ That date did not parse — use YYYY-MM-DD. Nothing saved.');
    if (at <= Date.now())
      return R(`⏳ That date has already passed — nothing saved. Give a future date: ${ex.soon}`);
    if (at - Date.now() > 10 * 366 * 864e5)
      return R('⏳ That date is too far away (over 10 years) — nothing saved. Countdowns cap at 10 years.');
    const title = m[3].replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]+/g, ' ')
      .trim().slice(0, 80) || 'Countdown';
    const cd = { title, at, by: ctx.from };
    mine.push(cd); if (mine.length > 10) mine.splice(0, mine.length - 10);
    return R(countdownCard(cd),
      { buttons: [{ id: '.countdown list', label: '⏳ All countdowns' }] });
  }, { usage: '.countdown YYYY-MM-DD [HH:MM] <title> · list' });

// ── Adapter tick: due announces + ghost closures, each fires once ───────
// Due-lease, not done-mark: marking done before the adapter sends/
// deletes loses the job if the process dies in between (restart
// never refires). Claim with claimedAt; completeDue() after the
// send/delete lands; a stale lease (>2m) refires after restart.
export function dueInvent(db, now = Date.now()) {
  const st = store(db), out = [];
  for (const a of st.announces)
    if (!a.done && a.at <= now && (!a.claimedAt || now - a.claimedAt > 120000)) { a.claimedAt = now; out.push({ kind: 'announce', ...a }); }
  for (const g of st.ghosts)
    if (!g.done && g.at <= now && (!g.claimedAt || now - g.claimedAt > 120000)) { g.claimedAt = now; out.push({ kind: 'ghost', ...g }); }
  // Prune long-dead records so the save file stays lean.
  st.announces = st.announces.filter(a => !a.done || now - a.at < 864e5);
  st.ghosts = st.ghosts.filter(g => !g.done || now - g.at < 864e5);
  return out;
}
// Ghost vote tally: decrypted pollUpdates are captured beside the
// ghost record (restart-safe with db.invent). Latest update per
// voter wins; an empty selection is a retraction. Aggregate only —
// voter ids never leave tallyGhostVotes. updates not an array =
// tally genuinely unavailable (null), never invented zeros.
export function tallyGhostVotes(options, updates) {
  if (!Array.isArray(options) || options.length === 0)
    return { error: 'ghost_tally_no_options' };
  if (!Array.isArray(updates)) return null;
  const opts = options.slice(0, 12).map(o =>
    [...String(o ?? '').trim()].slice(0, 80).join('') || '(unnamed option)');
  const latest = new Map(); let ignored = 0;
  for (const u of updates) {
    if (!u || typeof u !== 'object' || u.voter == null ||
        !Array.isArray(u.selected)) { ignored++; continue; }
    const voter = String(u.voter);
    const ts = Number.isFinite(u.ts) ? u.ts : 0;
    const prev = latest.get(voter);
    if (prev && prev.ts > ts) continue;
    if (!prev && latest.size >= 10000) { ignored++; continue; }
    const sel = new Set();
    for (const i of u.selected) {
      if (Number.isInteger(i) && i >= 0 && i < opts.length) sel.add(i);
      else ignored++;
    }
    latest.set(voter, { selected: sel, ts });
  }
  const counts = opts.map(() => 0); let voters = 0;
  for (const { selected } of latest.values()) {
    if (selected.size === 0) continue;
    voters++;
    for (const i of selected) counts[i]++;
  }
  const total = counts.reduce((a, b) => a + b, 0);
  const rows = opts.map((label, i) => ({ label, count: counts[i],
    pct: total ? Math.round((counts[i] / total) * 100) : 0 }));
  const top = total ? Math.max(...counts) : 0;
  return { rows, voters, total, ignored,
    winners: total ? rows.filter(r => r.count === top).map(r => r.label) : [] };
}
// Capture one decrypted vote for the ghost owning msgId. selected
// is option names (baileys aggregate shape); unknown names drop.
// Phone/LID forms of one voter are one voter: the phone form wins
// as the canonical key when either side carries it.
const phoneForm = j => /@s\.whatsapp\.net$/.test(String(j || '')) ? String(j) : null;
export function recordGhostVote(db, msgId, voter, selected, ts = Date.now(),
  altVoter = null) {
  const g = store(db).ghosts.find(x => x.msgId && x.msgId === msgId && !x.done);
  if (!g || voter == null || !Array.isArray(selected)) return false;
  const idx = selected.map(name => g.options.indexOf(name)).filter(i => i >= 0);
  (g.votes ??= []).push({ voter: phoneForm(voter) || phoneForm(altVoter) ||
      String(voter), selected: idx,
    ts: Number.isFinite(ts) ? ts : Date.now() });
  if (g.votes.length > 10000) g.votes.splice(0, g.votes.length - 10000);
  return true;
}
// A vote update that could not be decrypted/read (creation proto
// missing, aggregate failed) means the tally is genuinely
// unavailable — never a false "no votes were cast".
export function noteGhostVoteUnavailable(db, msgId) {
  const g = store(db).ghosts.find(x => x.msgId && x.msgId === msgId && !x.done);
  if (!g) return false;
  g.tallyUnavailable = true;
  return true;
}
// Poll send failed: the record dies with it, so no closing card
// later claims a poll that never existed may still be visible.
export function cancelGhost(db, id) {
  const st = store(db);
  const i = st.ghosts.findIndex(x => x.id === id && !x.done);
  if (i < 0) return false;
  st.ghosts.splice(i, 1);
  return true;
}
export const ghostCloseCard = (g, deleted = true) => {
  const tally = g.tallyUnavailable ? null
    : tallyGhostVotes(g.options, Array.isArray(g.votes) ? g.votes : null);
  const tallyText = tally == null || tally.error
    ? 'Vote tally unavailable — votes could not be read before closing.'
    : tally.total === 0 ? 'No votes were cast.'
    : tally.rows.map(r => `• ${r.label} — ${r.count} (${r.pct}%)`).join('\n') +
      '\n' + (tally.winners.length === 1 ? `Winner: ${tally.winners[0]}`
        : `Tie: ${tally.winners.join(' / ')}`) +
      ` · ${tally.voters} voter${tally.voters === 1 ? '' : 's'}`;
  return `👻 *Ghost poll closed* — “${g.question}”\n${tallyText}\n` +
    (deleted ? 'The poll deleted itself as promised.'
      : "I couldn't delete the poll message — it may still be visible above.") +
    ' New one: .ghostpoll Question? | A | B --for 10m';
};
// Delete failed at close: requeue for a bounded retry instead of
// claiming deletion. Returns false once retries are exhausted.
export function requeueGhost(db, id, now = Date.now()) {
  const g = store(db).ghosts.find(x => x.id === id);
  if (!g || (g.retries || 0) >= 3) return false;
  g.retries = (g.retries || 0) + 1;
  g.done = false; g.claimedAt = 0; g.at = now + 60000;
  return true;
}

export const INVENT_COMMANDS = C;

export function completeDue(db, kind, id) {
  const st = store(db);
  const rec = (kind === 'ghost' ? st.ghosts : st.announces).find(x => x.id === id);
  if (!rec) return false;
  rec.done = true; rec.claimedAt = 0;
  return true;
}
