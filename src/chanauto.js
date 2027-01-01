// Peace-xmd channel automation — WhatsApp Channels (newsletters) management.
// Owner-only, off by default, only channels the bot account admins (WhatsApp
// itself refuses posts otherwise; adapter surfaces that error honestly).
// Lightweight by design for free hosts: no deps, one persisted JSON blob in
// peace.json, scheduler rides the adapter's existing 15s tick, art is the
// already-shipped galaxy menu set. AI caption drafting is an optional rung:
// GROQ/GEMINI/OPENROUTER env ladder -> draft, else house templates. No fake AI.
import { HOUSE } from './house.js';
import { aiComplete } from './aiintent.js';
import { boldSans, smallCaps } from './unicode.js';
import { parseChanPollArgs } from './chanpoll.js';

export const CHAN_MIN_GAP_MS = 5 * 60e3;      // anti-spam floor between posts
export const CHAN_MAX_SCHEDULES = 20;
export const CHAN_ART = ['assets/menu/galaxy-ridge.jpg',
  'assets/menu/galaxy-planet.jpg', 'assets/menu/galaxy-portrait.jpg'];
const PILLARS = ['build log', 'teach', 'proof', 'Think Peace', 'house drop', 'recap'];
const isJid = s => /^\d{10,30}@newsletter$/.test(String(s || ''));
export const isChannelJid = isJid;
// Code-point cap: slice() split emoji into lone surrogates.
const capCp = (v, n) => [...String(v ?? '')].slice(0, n).join('');
const cleanTopic = v => capCp(String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim(), 300);

export function ensureChan(db) {
  if (!db.chan || typeof db.chan !== 'object' || Array.isArray(db.chan)) db.chan = {};
  const c = db.chan;
  // Persisted state is untrusted: a corrupt blob used to throw in
  // the tick (null schedule), post art+caption to a group JID
  // stored as a schedule target, count posted=NaN, and rotate
  // artIdx=-5 to undefined art. Sanitize every field, bounded.
  c.autoReact = c.autoReact === true;
  c.aiDraft = c.aiDraft === true;
  const envJid = process.env.PEACE_CHANNEL_JID || '';
  c.jid = isJid(c.jid) ? c.jid : (isJid(envJid) ? envJid : '');
  c.schedules = (Array.isArray(c.schedules) ? c.schedules : [])
    .filter(x => x && typeof x === 'object' && Number.isFinite(x.at) && x.at > 0)
    .map(x => ({ id: capCp(x.id || '', 40) || String(Math.trunc(x.at)),
      jid: isJid(x.jid) ? x.jid : c.jid, at: x.at,
      every: x.every === 'daily' ? 'daily' : null,
      topic: cleanTopic(x.topic), pillar: capCp(x.pillar || '', 40) }))
    .filter(x => isJid(x.jid))
    .slice(0, CHAN_MAX_SCHEDULES);
  c.enabled = c.enabled === true && (isJid(c.jid) || c.schedules.length > 0);
  c.artIdx = Number.isFinite(c.artIdx) ? Math.abs(Math.trunc(c.artIdx)) % CHAN_ART.length : 0;
  c.lastPostAt = Number.isFinite(c.lastPostAt) && c.lastPostAt > 0 ? c.lastPostAt : 0;
  c.posted = Number.isFinite(c.posted) && c.posted > 0 ? Math.trunc(c.posted) : 0;
  c.stats = (Array.isArray(c.stats) ? c.stats : [])
    .filter(x => x && typeof x === 'object' && Number.isFinite(x.at) && isJid(x.jid))
    .map(x => ({ at: x.at, jid: x.jid,
      subscribers: Number.isFinite(x.subscribers) ? x.subscribers : null,
      name: typeof x.name === 'string' ? capCp(x.name, 120) : null }))
    .slice(-50);
  return c;
}
export const nextArt = c => CHAN_ART[(c.artIdx++) % CHAN_ART.length];

export function templateCaption(topic = '', pillar = '') {
  const t = cleanTopic(topic) || 'building while others flex';
  return `✦ ${boldSans('PEACETHEFIRST')} ✦\n${t}\nDevon · GoldenSwing · Peace-xmd — Think Creativity · Think Peace 🥷🏼` +
    (pillar ? `\n[${smallCaps(pillar)}]` : '') +
    `\nTelegram ${HOUSE.links.telegram} · WhatsApp ${HOUSE.links.whatsapp}`;
}

// Optional AI rung via provider ladder. Returns {caption, source}.
export async function draftCaption(topic, { env = process.env, fetchImpl = globalThis.fetch, order } = {}) {
  const prompt = `Write a short WhatsApp channel post (max 400 chars) for peacethefirst ` +
    `(Devon, GoldenSwing, Peace-xmd; Think Creativity Think Peace) about: ${topic}. ` +
    `No profit/signal claims, end with a question.`;
  const out = await aiComplete(prompt, { env, fetchImpl, order, maxTokens: 300 });
  if (out) return { caption: capCp(out.text, 900), source: out.provider };
  return { caption: templateCaption(topic), source: 'template' };
}

// "18:05" (WAT) -> next epoch ms; "+2h"/"+30m" relative; else null.
export function parseWhen(spec, nowMs = Date.now()) {
  const s = String(spec || '').trim().toLowerCase();
  const rel = s.match(/^\+(\d+)(m|h|d)$/);
  if (rel) {
    const n = +rel[1], cap = { m: 43200, h: 720, d: 30 }[rel[2]];
    // +0m fired instantly; +99999d scheduled centuries out.
    if (!n || n > cap) return null;
    return nowMs + n * { m: 60e3, h: 3600e3, d: 86400e3 }[rel[2]];
  }
  const hm = s.match(/^(\d{1,2}):(\d{2})$/);
  // 99:99 / 24:00 / 18:60 used to roll over into another day.
  if (!hm || +hm[1] > 23 || +hm[2] > 59) return null;
  const wat = new Date(nowMs + 3600e3); // Africa/Lagos = UTC+1, no DST
  let at = Date.UTC(wat.getUTCFullYear(), wat.getUTCMonth(), wat.getUTCDate(),
    +hm[1] - 1, +hm[2]);
  if (at <= nowMs) at += 86400e3;
  return at;
}

// Called from adapter tick. PEEK only: the old version consumed
// the schedule and counted posted++ before the adapter posted, so
// a refused post was lost forever and still counted. The adapter
// calls completeChanPost on success (roll/remove + count + art
// rotation) or noteChanPostFailure (schedule stays, retry paced
// by the anti-spam floor). At most one post per tick.
export function dueChanPosts(db, nowMs = Date.now()) {
  const c = ensureChan(db);
  if (!c.enabled) return [];
  if (nowMs - c.lastPostAt < CHAN_MIN_GAP_MS) return [];
  const s = c.schedules.find(x => x.at <= nowMs);
  if (!s) return [];
  return [{ scheduleId: s.id, jid: s.jid, topic: s.topic, pillar: s.pillar,
    caption: templateCaption(s.topic, s.pillar),
    art: CHAN_ART[c.artIdx % CHAN_ART.length],
    autoReact: c.autoReact, aiDraft: c.aiDraft }];
}
export function completeChanPost(db, scheduleId, nowMs = Date.now()) {
  const c = ensureChan(db);
  const s = c.schedules.find(x => x.id === scheduleId);
  c.lastPostAt = nowMs; c.posted++; c.artIdx = (c.artIdx + 1) % CHAN_ART.length;
  if (!s) return;
  if (s.every === 'daily') { s.at += 86400e3; if (s.at <= nowMs) s.at = nowMs + 86400e3; }
  else c.schedules = c.schedules.filter(x => x !== s);
}
export function noteChanPostFailure(db, nowMs = Date.now()) {
  // Pace the retry by the floor; the schedule itself stays queued.
  ensureChan(db).lastPostAt = nowMs;
}

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, desc, run, usage) => C.push({ name, category: 'owner', desc, run,
  usage: usage || `.${name}`, aliases: [], ownerOnly: true, groupOnly: false, adminOnly: false });

const CHAN_USAGE = '📡 Usage: .chanauto on <id@newsletter> | off | react [on|off] | ai [on|off] | status | poll … — nothing changed.';
cmd('chanauto', 'Channel automation on|off|react|ai|status|poll vote/tally/mine', ctx => {
  const c = ensureChan(ctx.peace.db), sub = (ctx.args[0] || 'status').toLowerCase();
  if (sub === 'poll') {
    const p = parseChanPollArgs(ctx.args.slice(1), c.jid);
    if (p.error) return R('🗳️ ' + p.error);
    return R(`🗳️ Channel poll ${p.op} on post ${p.serverId}…`,
      { action: { type: 'chanPoll', ...p } });
  }
  // Strict subs: bogus words used to read as status, `on bogusjid`
  // enabled with no channel, `react bogus` toggled anyway.
  if (sub === 'on') {
    if (ctx.args.length > 2 || (ctx.args[1] && !isJid(ctx.args[1])))
      return R(CHAN_USAGE);
    if (!ctx.args[1] && !c.jid)
      return R('📡 No channel set yet — .chanauto on <id@newsletter> (.channelid <link> finds it). Nothing enabled.');
    if (ctx.args[1]) c.jid = ctx.args[1];
    c.enabled = true;
  } else if (sub === 'off' || sub === 'status') {
    if (ctx.args.length > 1) return R(CHAN_USAGE);
    if (sub === 'off') c.enabled = false;
  } else if (sub === 'react' || sub === 'ai') {
    const v = (ctx.args[1] || '').toLowerCase();
    if (ctx.args.length > 2 || (v && v !== 'on' && v !== 'off')) return R(CHAN_USAGE);
    const key = sub === 'react' ? 'autoReact' : 'aiDraft';
    c[key] = v ? v === 'on' : !c[key];
  } else if (isJid(ctx.args[0])) {
    if (ctx.args.length > 1) return R(CHAN_USAGE);
    c.jid = ctx.args[0];
  } else return R(CHAN_USAGE);
  return R(`📡 *CHANNEL AUTOMATION* ${c.enabled ? 'ON' : 'OFF (default)'}\n` +
    `Channel: ${c.jid || 'not set — .chanauto on <id@newsletter> (.channelid <link> finds it)'}\n` +
    `Schedules: ${c.schedules.length} · posted: ${c.posted} · auto-react own posts: ${c.autoReact ? 'on' : 'off'} · AI draft: ${c.aiDraft ? 'on' : 'off'}\n` +
    `Only channels this account admins can be posted to. Rate floor ${CHAN_MIN_GAP_MS / 60000}m between posts.\n` +
    `.chanpost · .chansched · .chanstats · .chanpin · .chanfollow\n` +
    `🗳️ Polls: .chanauto poll vote <jid> <serverId> <option> · tally · mine`);
}, '.chanauto on|off|react|ai|status|poll [jid]');

cmd('chanpost', 'Post galaxy art + caption to a channel you admin now', ctx => {
  const c = ensureChan(ctx.peace.db);
  // A malformed JID attempt must not become topic words posted to
  // the configured channel.
  if (ctx.args[0]?.includes('@') && !isJid(ctx.args[0]))
    return R('📡 That is not a channel JID (<id>@newsletter) — nothing posted. .chanpost [jid] <topic>');
  const jid = isJid(ctx.args[0]) ? ctx.args[0] : c.jid;
  const topic = cleanTopic((isJid(ctx.args[0]) ? ctx.args.slice(1) : ctx.args).join(' '));
  if (!isJid(jid)) return R('📡 Need a channel JID (<id>@newsletter). Find it: .channelid <channel link>, then .chanauto on <jid>');
  if (Date.now() - c.lastPostAt < CHAN_MIN_GAP_MS)
    return R(`📡 Rate limit: one channel post per ${CHAN_MIN_GAP_MS / 60000}m (anti-spam floor). Try again shortly.`);
  // Reserve the floor only; posted++ waits for adapter success
  // (a refused post used to count and block its own retry).
  const reservedAt = Date.now(); c.lastPostAt = reservedAt;
  return R(`📡 Posting to ${jid}…`, { action: { type: 'chanPost', jid, topic,
    caption: templateCaption(topic), art: CHAN_ART[c.artIdx % CHAN_ART.length],
    autoReact: c.autoReact, aiDraft: c.aiDraft, reservedAt } });
}, '.chanpost [jid] <topic>');

cmd('chansched', 'Schedule channel posts: daily HH:MM WAT | +2h | list | clear', ctx => {
  const c = ensureChan(ctx.peace.db), sub = (ctx.args[0] || 'list').toLowerCase();
  if (sub === 'list') {
    if (ctx.args.length > 1) return R('🗓️ Usage: .chansched list — nothing changed.');
    return R(c.schedules.length
      ? '🗓️ *Channel schedules*\n' + c.schedules.map((s, i) =>
        `${i + 1}. ${s.every || 'once'} ${new Date(s.at).toISOString()} — ${s.topic}`).join('\n')
      : '🗓️ No channel schedules. Add: .chansched daily 18:05 <topic>');
  }
  if (sub === 'clear') {
    if (ctx.args.length > 1) return R('🗓️ Usage: .chansched clear — schedules kept.');
    c.schedules = []; return R('🗓️ Channel schedules cleared.');
  }
  if (!isJid(c.jid)) return R('📡 Set channel first: .chanauto on <id@newsletter>');
  if (c.schedules.length >= CHAN_MAX_SCHEDULES) return R(`🗓️ Max ${CHAN_MAX_SCHEDULES} schedules (free-host light).`);
  const every = sub === 'daily' ? 'daily' : null;
  const at = parseWhen(every ? ctx.args[1] : ctx.args[0]);
  const topic = cleanTopic(ctx.args.slice(every ? 2 : 1).join(' '))
    || PILLARS[c.schedules.length % PILLARS.length];
  if (!at) return R('🗓️ Usage: .chansched daily 18:05 <topic> · .chansched +2h <topic> · list · clear — nothing scheduled.');
  c.schedules.push({ id: Date.now().toString(36) + c.schedules.length,
    jid: c.jid, at, every, topic,
    pillar: PILLARS[c.schedules.length % PILLARS.length] });
  if (!c.enabled) c.enabled = true;
  return R(`🗓️ Scheduled ${every || 'once'} at ${new Date(at).toISOString()} WAT-rotating galaxy art: ${topic}`);
}, '.chansched daily 18:05 <topic>');

cmd('chanstats', 'Channel analytics snapshot (subscribers/metadata)', ctx => {
  const c = ensureChan(ctx.peace.db);
  // A bogus arg used to fetch the configured channel instead.
  if (ctx.args.length > 1 || (ctx.args[0] && !isJid(ctx.args[0])))
    return R('📊 Usage: .chanstats [id@newsletter] — nothing fetched.');
  const jid = ctx.args[0] || c.jid;
  if (!isJid(jid)) return R('📊 Need channel JID: .chanstats <id@newsletter>');
  return R(`📊 Fetching ${jid}…`, { action: { type: 'chanStats', jid } });
}, '.chanstats [jid]');

cmd('chanpin', 'Welcome/house pinned-post content generator', ctx =>
  ctx.args.length
    ? R('📌 Usage: .chanpin — it takes no words; nothing generated.')
    : R(`✦ ${boldSans('PEACETHEFIRST')} ✦\nThink Creativity · Think Peace — building while others flex 🥷🏼\n` +
      `Devon · GoldenSwing · Peace-xmd\n` +
      `Connect: Telegram ${HOUSE.links.telegram} · WhatsApp ${HOUSE.links.whatsapp}\n` +
      `GitHub ${HOUSE.links.github} · X ${HOUSE.links.x}\n` +
      `Post this with galaxy art, then pin it in the channel.`));

cmd('chanfollow', 'Follow/unfollow/mute/unmute a channel', ctx => {
  // Exactly <jid> <op>: a bogus op used to default to FOLLOW, and
  // two ops silently took the first.
  const ops = ['follow', 'unfollow', 'mute', 'unmute'];
  const [a, b] = ctx.args;
  const jid = isJid(a) ? a : isJid(b) ? b : null;
  const op = (isJid(a) ? b : a)?.toLowerCase();
  if (ctx.args.length !== 2 || !jid || !ops.includes(op))
    return R('📡 Usage: .chanfollow <id@newsletter> follow|unfollow|mute|unmute — nothing changed.');
  return R(`📡 ${op} ${jid}…`, { action: { type: 'chanFollow', jid, op } });
}, '.chanfollow <jid> follow|unfollow|mute|unmute');

export const CHANAUTO_COMMANDS = C;
