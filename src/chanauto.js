// Peace-xmd channel automation — WhatsApp Channels (newsletters) management.
// Owner-only, off by default, only channels the bot account admins (WhatsApp
// itself refuses posts otherwise; adapter surfaces that error honestly).
// Lightweight by design for free hosts: no deps, one persisted JSON blob in
// peace.json, scheduler rides the adapter's existing 15s tick, art is the
// already-shipped galaxy menu set. AI caption drafting is an optional rung:
// GROQ_API_KEY/GEMINI_API_KEY env -> draft, else house templates. No fake AI.
import { HOUSE } from './house.js';

export const CHAN_MIN_GAP_MS = 5 * 60e3;      // anti-spam floor between posts
export const CHAN_MAX_SCHEDULES = 20;
export const CHAN_ART = ['assets/menu/galaxy-ridge.jpg',
  'assets/menu/galaxy-planet.jpg', 'assets/menu/galaxy-portrait.jpg'];
const PILLARS = ['build log', 'teach', 'proof', 'Think Peace', 'house drop', 'recap'];
const isJid = s => /^\d{10,30}@newsletter$/.test(String(s || ''));

export function ensureChan(db) {
  db.chan ??= {};
  const c = db.chan;
  c.enabled ??= false;            // master switch, off default
  c.autoReact ??= false;          // react to own channel posts, off default
  c.aiDraft ??= false;            // AI caption rung, off default
  c.jid ??= process.env.PEACE_CHANNEL_JID || '';
  c.schedules ??= [];             // {id, jid, at, every:'daily'|null, topic, pillar}
  c.artIdx ??= 0; c.lastPostAt ??= 0; c.posted ??= 0; c.stats ??= [];
  return c;
}
export const nextArt = c => CHAN_ART[(c.artIdx++) % CHAN_ART.length];

export function templateCaption(topic = '', pillar = '') {
  const t = String(topic || 'building while others flex').slice(0, 300);
  return `✦ PEACETHEFIRST ✦\n${t}\nDevon · GoldenSwing · Peace-xmd — Think Creativity · Think Peace 🥷🏼` +
    (pillar ? `\n[${pillar}]` : '') +
    `\nTelegram ${HOUSE.links.telegram} · WhatsApp ${HOUSE.links.whatsapp}`;
}

// Optional AI rung. Returns {caption, source:'groq'|'gemini'|'template'}.
export async function draftCaption(topic, { env = process.env, fetchImpl = globalThis.fetch } = {}) {
  const prompt = `Write a short WhatsApp channel post (max 400 chars) for peacethefirst ` +
    `(Devon, GoldenSwing, Peace-xmd; Think Creativity Think Peace) about: ${topic}. ` +
    `No profit/signal claims, end with a question.`;
  try {
    if (env.GROQ_API_KEY) {
      const res = await fetchImpl('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST', signal: AbortSignal.timeout(20000),
        headers: { 'content-type': 'application/json', authorization: `Bearer ${env.GROQ_API_KEY}` },
        body: JSON.stringify({ model: env.GROQ_MODEL || 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: prompt }] }) });
      const j = await res.json().catch(() => ({}));
      const text = j.choices?.[0]?.message?.content?.trim();
      if (res.ok && text) return { caption: text.slice(0, 900), source: 'groq' };
    } else if (env.GEMINI_API_KEY) {
      const res = await fetchImpl(
        `https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL || 'gemini-2.0-flash'}:generateContent`,
        { method: 'POST', signal: AbortSignal.timeout(20000),
          headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
      const j = await res.json().catch(() => ({}));
      const text = j.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (res.ok && text) return { caption: text.slice(0, 900), source: 'gemini' };
    }
  } catch { /* fall through to template — honest fallback */ }
  return { caption: templateCaption(topic), source: 'template' };
}

// "18:05" (WAT) -> next epoch ms; "+2h"/"+30m" relative; else null.
export function parseWhen(spec, nowMs = Date.now()) {
  const s = String(spec || '').trim().toLowerCase();
  const rel = s.match(/^\+(\d+)(m|h|d)$/);
  if (rel) return nowMs + (+rel[1]) * { m: 60e3, h: 3600e3, d: 86400e3 }[rel[2]];
  const hm = s.match(/^(\d{1,2}):(\d{2})$/);
  if (!hm) return null;
  const wat = new Date(nowMs + 3600e3); // Africa/Lagos = UTC+1, no DST
  let at = Date.UTC(wat.getUTCFullYear(), wat.getUTCMonth(), wat.getUTCDate(),
    +hm[1] - 1, +hm[2]);
  if (at <= nowMs) at += 86400e3;
  return at;
}

// Called from adapter tick. Returns due posts, rolls daily schedules forward,
// enforces the anti-spam gap (deferred posts stay queued, never burst).
export function dueChanPosts(db, nowMs = Date.now()) {
  const c = ensureChan(db);
  if (!c.enabled) return [];
  const out = [];
  for (const s of c.schedules) {
    if (s.at > nowMs) continue;
    if (nowMs - c.lastPostAt < CHAN_MIN_GAP_MS) continue; // defer, no burst
    out.push({ jid: s.jid || c.jid, topic: s.topic, pillar: s.pillar,
      caption: templateCaption(s.topic, s.pillar), art: nextArt(c),
      autoReact: c.autoReact, aiDraft: c.aiDraft });
    c.lastPostAt = nowMs; c.posted++;
    if (s.every === 'daily') { s.at += 86400e3; if (s.at <= nowMs) s.at = nowMs + 86400e3; }
    else s.at = Infinity;
  }
  c.schedules = c.schedules.filter(s => s.at !== Infinity);
  return out;
}

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, desc, run, usage) => C.push({ name, category: 'owner', desc, run,
  usage: usage || `.${name}`, aliases: [], ownerOnly: true, groupOnly: false, adminOnly: false });

cmd('chanauto', 'Channel automation settings on|off|react|ai|status [channelJid]', ctx => {
  const c = ensureChan(ctx.peace.db), sub = (ctx.args[0] || 'status').toLowerCase();
  if (sub === 'on') { c.enabled = true; if (isJid(ctx.args[1])) c.jid = ctx.args[1]; }
  else if (sub === 'off') c.enabled = false;
  else if (sub === 'react') c.autoReact = !c.autoReact;
  else if (sub === 'ai') c.aiDraft = !c.aiDraft;
  else if (isJid(sub)) c.jid = sub;
  return R(`📡 *CHANNEL AUTOMATION* ${c.enabled ? 'ON' : 'OFF (default)'}\n` +
    `Channel: ${c.jid || 'not set — .chanauto on <id@newsletter> (.channelid <link> finds it)'}\n` +
    `Schedules: ${c.schedules.length} · posted: ${c.posted} · auto-react own posts: ${c.autoReact ? 'on' : 'off'} · AI draft: ${c.aiDraft ? 'on' : 'off'}\n` +
    `Only channels this account admins can be posted to. Rate floor ${CHAN_MIN_GAP_MS / 60000}m between posts.\n` +
    `.chanpost · .chansched · .chanstats · .chanpin · .chanfollow`);
}, '.chanauto on|off|react|ai|status [jid]');

cmd('chanpost', 'Post galaxy art + caption to a channel you admin now', ctx => {
  const c = ensureChan(ctx.peace.db);
  const jid = isJid(ctx.args[0]) ? ctx.args[0] : c.jid;
  const topic = (isJid(ctx.args[0]) ? ctx.args.slice(1) : ctx.args).join(' ');
  if (!isJid(jid)) return R('📡 Need a channel JID (<id>@newsletter). Find it: .channelid <channel link>, then .chanauto on <jid>');
  if (Date.now() - c.lastPostAt < CHAN_MIN_GAP_MS)
    return R(`📡 Rate limit: one channel post per ${CHAN_MIN_GAP_MS / 60000}m (anti-spam floor). Try again shortly.`);
  c.lastPostAt = Date.now(); c.posted++;
  return R(`📡 Posting to ${jid}…`, { action: { type: 'chanPost', jid, topic,
    caption: templateCaption(topic), art: nextArt(c),
    autoReact: c.autoReact, aiDraft: c.aiDraft } });
}, '.chanpost [jid] <topic>');

cmd('chansched', 'Schedule channel posts: daily HH:MM WAT | +2h | list | clear', ctx => {
  const c = ensureChan(ctx.peace.db), sub = (ctx.args[0] || 'list').toLowerCase();
  if (sub === 'list') return R(c.schedules.length
    ? '🗓️ *Channel schedules*\n' + c.schedules.map((s, i) =>
      `${i + 1}. ${s.every || 'once'} ${new Date(s.at).toISOString()} — ${s.topic}`).join('\n')
    : '🗓️ No channel schedules. Add: .chansched daily 18:05 <topic>');
  if (sub === 'clear') { c.schedules = []; return R('🗓️ Channel schedules cleared.'); }
  if (!isJid(c.jid)) return R('📡 Set channel first: .chanauto on <id@newsletter>');
  if (c.schedules.length >= CHAN_MAX_SCHEDULES) return R(`🗓️ Max ${CHAN_MAX_SCHEDULES} schedules (free-host light).`);
  const every = sub === 'daily' ? 'daily' : null;
  const at = parseWhen(every ? ctx.args[1] : ctx.args[0]);
  const topic = ctx.args.slice(every ? 2 : 1).join(' ') || PILLARS[c.schedules.length % PILLARS.length];
  if (!at) return R('🗓️ Usage: .chansched daily 18:05 <topic> · .chansched +2h <topic> · list · clear');
  c.schedules.push({ id: Date.now().toString(36), jid: c.jid, at, every, topic,
    pillar: PILLARS[c.schedules.length % PILLARS.length] });
  if (!c.enabled) c.enabled = true;
  return R(`🗓️ Scheduled ${every || 'once'} at ${new Date(at).toISOString()} WAT-rotating galaxy art: ${topic}`);
}, '.chansched daily 18:05 <topic>');

cmd('chanstats', 'Channel analytics snapshot (subscribers/metadata)', ctx => {
  const c = ensureChan(ctx.peace.db);
  const jid = isJid(ctx.args[0]) ? ctx.args[0] : c.jid;
  if (!isJid(jid)) return R('📊 Need channel JID: .chanstats <id@newsletter>');
  return R(`📊 Fetching ${jid}…`, { action: { type: 'chanStats', jid } });
}, '.chanstats [jid]');

cmd('chanpin', 'Welcome/house pinned-post content generator', () =>
  R(`✦ PEACETHEFIRST ✦\nThink Creativity · Think Peace — building while others flex 🥷🏼\n` +
    `Devon · GoldenSwing · Peace-xmd · Devon Canary · Devon Arena\n` +
    `Connect: Telegram ${HOUSE.links.telegram} · WhatsApp ${HOUSE.links.whatsapp}\n` +
    `GitHub ${HOUSE.links.github} · X ${HOUSE.links.x}\n` +
    `Post this with galaxy art, then pin it in the channel.`));

cmd('chanfollow', 'Follow/unfollow/mute/unmute a channel', ctx => {
  const jid = ctx.args.find(isJid), op = (ctx.args.find(a =>
    ['follow', 'unfollow', 'mute', 'unmute'].includes(a.toLowerCase())) || 'follow').toLowerCase();
  if (!jid) return R('📡 Usage: .chanfollow <id@newsletter> follow|unfollow|mute|unmute');
  return R(`📡 ${op} ${jid}…`, { action: { type: 'chanFollow', jid, op } });
}, '.chanfollow <jid> follow|unfollow|mute|unmute');

export const CHANAUTO_COMMANDS = C;
