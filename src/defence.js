// Defence detection (Stephanie direction 2027-01-01): own server-side,
// zero-token (pure deterministic, no AI call), name-not-JID display.
// Existing guards (antilink/antitag/antisticker/antipromote…) stay;
// this adds what was missing: flood warns that actually reach the
// kick limit, command-flood counting, coordinated-raid detection
// (many accounts, each under the per-user limit), and admin-event
// decisions that never silently trust an unknown author.
// Scale law (scale-flood proof): defence state is attacker-sized
// input — distinct-sender floods must not grow it unbounded or make
// every message scan it (20k senders was 47s CPU + 663KB persisted).
// Users capped LRU, sweep amortized, corrupt state sanitized.
const BIDI = /[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const CTRL = /[\u0000-\u001f\u007f]/g;
const RESERVED = new Set(['__proto__', 'constructor', 'prototype']);
export const DEFENCE_MAX_USERS = 1000;
export const GROUP_STATE_MAX = 1000; // activity/warns per group

// Display name for defence text: the person's name, never their
// JID/number. Garbage (digits-only, @-address, controls) -> 'member'.
export function defenceName(name) {
  const s = Array.from(String(name ?? '').replace(BIDI, '')
    .replace(CTRL, ' ').replace(/[*~`]/g, ' ')
    .replace(/\s+/g, ' ').trim()).slice(0, 40).join('').trim();
  if (!s || /^\+?[\d\s()-]+$/.test(s) || s.includes('@')) return 'member';
  return s;
}

export const FLOOD_LIMIT = 6;        // msgs per user per window
export const FLOOD_WINDOW_MS = 10000;
export const RAID_DISTINCT = 5;      // distinct senders…
export const RAID_TOTAL = 15;        // …sending this many in window
export const RAID_COOLDOWN_MS = 60000;

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const fin = v => (Number.isFinite(v) ? v : 0);
// Sanitized defence state: corrupt/legacy persisted shapes never
// throw and never poison; future timestamps are dropped, not kept
// forever by a negative age.
function state(g) {
  if (!isObj(g)) return null;
  if (!isObj(g.defence)) g.defence = { users: {}, events: [], lastRaid: 0 };
  const d = g.defence;
  if (!isObj(d.users)) d.users = {};
  if (!Array.isArray(d.events)) d.events = [];
  d.lastRaid = fin(d.lastRaid);
  return d;
}
const inWin = (t, now, ms) =>
  Number.isFinite(t) && now - t >= 0 && now - t < ms;

// Track one message in group defence state (mutates g.defence,
// migrates legacy g.flood). Returns {kind:'flood'|'raid'|null, …}.
// Bounded: users LRU-capped, events capped, sweep only when over
// cap — per-message cost stays flat under a distinct-sender flood.
export function trackDefence(g, from, now = Date.now()) {
  const d = state(g);
  if (!d || typeof from !== 'string' || !from || from.length > 128 ||
      RESERVED.has(from)) return { kind: null, distinct: 0, total: 0 };
  if (!Number.isFinite(now)) now = Date.now();
  if (isObj(g.flood) && !d.migrated) { d.migrated = true;
    for (const [k, v] of Object.entries(g.flood).slice(0, DEFENCE_MAX_USERS))
      if (Array.isArray(v) && !RESERVED.has(k))
        d.users[k] = v.filter(t => inWin(t, now, 60000)).slice(-FLOOD_LIMIT); }
  const prev = Array.isArray(d.users[from]) ? d.users[from] : [];
  const win = prev.filter(t => inWin(t, now, FLOOD_WINDOW_MS));
  win.push(now);
  delete d.users[from];            // LRU: reinsert as most-recent
  d.users[from] = win;
  d.events = d.events.filter(e => Array.isArray(e) &&
    typeof e[0] === 'string' && inWin(e[1], now, FLOOD_WINDOW_MS));
  d.events.push([from, now]);
  if (d.events.length > 300) d.events = d.events.slice(-300);
  const keys = Object.keys(d.users);
  if (keys.length > DEFENCE_MAX_USERS) {
    for (const k of keys)
      if (k !== from && !(Array.isArray(d.users[k]) &&
          d.users[k].some(t => inWin(t, now, 60000)))) delete d.users[k];
    const left = Object.keys(d.users);
    for (let i = 0; i < left.length - DEFENCE_MAX_USERS; i++)
      if (left[i] !== from) delete d.users[left[i]];
  }
  if (win.length >= FLOOD_LIMIT) { d.users[from] = [];
    return { kind: 'flood', count: win.length }; }
  const distinct = new Set(d.events.map(e => e[0])).size;
  if (distinct >= RAID_DISTINCT && d.events.length >= RAID_TOTAL &&
      now - d.lastRaid >= RAID_COOLDOWN_MS) {
    d.lastRaid = now;
    return { kind: 'raid', distinct, total: d.events.length };
  }
  return { kind: null, distinct, total: d.events.length };
}

export const JOIN_LIMIT = 8;         // joins per window…
export const JOIN_WINDOW_MS = 30000; // …in 30s = join flood

// Track group 'add' events (join flood was the named residual:
// raid joins were invisible and each earned a welcome message —
// the welcome itself became the spam). Bounded state, garbage
// participants ignored, 60s alert cooldown. Caller suppresses
// per-joiner welcomes while kind==='joinflood'; ban/foreign
// security checks still run per participant.
export function trackJoins(g, participants, now = Date.now()) {
  const d = state(g);
  if (!d) return { kind: null, count: 0 };
  if (!Number.isFinite(now)) now = Date.now();
  d.joins = (Array.isArray(d.joins) ? d.joins : [])
    .filter(t => inWin(t, now, JOIN_WINDOW_MS));
  const list = Array.isArray(participants) ? participants : [];
  // Scan bounded: a giant batch is already a flood at the cap.
  for (let i = 0; i < list.length && i < 1000 && d.joins.length < 100; i++)
    if (typeof list[i] === 'string' && list[i].includes('@'))
      d.joins.push(now);
  d.lastJoinAlert = fin(d.lastJoinAlert);
  if (d.joins.length >= JOIN_LIMIT &&
      (!d.lastJoinAlert || now - d.lastJoinAlert >= RAID_COOLDOWN_MS)) {
    d.lastJoinAlert = now;
    return { kind: 'joinflood', count: d.joins.length };
  }
  return { kind: null, count: d.joins.length };
}

// Admin-change decision. Unknown author is NOT silently trusted
// (old law): alert, do not revert what we cannot attribute —
// reverting an unattributed owner change would itself be the attack.
export function adminEventDecision({ action, author, trusted = [],
    antipromote = false, antidemote = false } = {}) {
  const guarded = (action === 'promote' && antipromote) ||
    (action === 'demote' && antidemote);
  if (!guarded) return { revert: false, alert: false, reason: 'unguarded' };
  if (!author || typeof author !== 'string')
    return { revert: false, alert: true, reason: 'author_unknown' };
  if (Array.isArray(trusted) && trusted.includes(author))
    return { revert: false, alert: false, reason: 'trusted' };
  return { revert: true, alert: true, reason: 'unauthorised' };
}

// Zero-token defence reply: named person, honest counts, tap doors
// (existing commands only — no census move). Garbage counts are
// named 'several', never NaN/Infinity/5000-char echoes.
const cnt = v => (Number.isFinite(v) && v >= 0
  ? String(Math.min(Math.floor(v), 100000)) : 'several');
export function defenceReply(kind, { name, warns, limit, distinct, total, count } = {}) {
  const who = defenceName(name);
  const buttons = [
    { label: '🛡️ Anti-spam', id: '.antispam on' },
    { label: '⚠️ Warnings', id: '.warnings' },
    { label: '🎒 Sticker packs', id: '.stickerpack' }];
  if (kind === 'joinflood') return { buttons,
    text: `🚨 *Join flood detected* — ${cnt(count)} people joined in 30s. Welcome messages paused for this wave; ban checks still running. Admins: check new joiners before they post.` };
  if (kind === 'raid') return { buttons,
    text: `🚨 *Raid pattern detected* — ${cnt(distinct)} accounts sent ${cnt(total)} messages in 10s. Admins: check new joiners; flood guard is counting every sender.` };
  if (Number.isFinite(warns) && Number.isFinite(limit) && warns >= limit)
    return { buttons,
      text: `🌊 *${who}* hit ${cnt(limit)} flood warnings — removed. Slow down next time.` };
  return { buttons,
    text: `🌊 *${who}*, slow down — flood warning ${cnt(warns)}/${cnt(limit)}.` };
}

// Engine group-state scale law: g.activity (every group message)
// and g.warns (every guard hit) are attacker-sized distinct-sender
// maps. Unbounded they persisted forever (5000 senders = 5000
// activity keys + 25MB with long names; 3000 warns keys), corrupt
// shapes threw inside handle (message lost), '__proto__' silently
// vanished, and a corrupt warns count ('x' -> 'x1') never reached
// the kick limit. Bounded LRU, sanitized, reserved refused.
const validKey = k => typeof k === 'string' && !!k &&
  k.length <= 128 && !RESERVED.has(k);
function boundedMap(g, key) {
  if (!isObj(g)) return null;
  if (!isObj(g[key])) g[key] = {};
  return g[key];
}
function prune(map, keep) {
  const keys = Object.keys(map);
  for (let i = 0; i < keys.length - GROUP_STATE_MAX; i++)
    if (keys[i] !== keep) delete map[keys[i]];
}
const cleanName = n => Array.from(String(n ?? '').replace(BIDI, '')
  .replace(CTRL, ' ').replace(/[*~`]/g, ' ')
  .replace(/\s+/g, ' ').trim()).slice(0, 40).join('').trim();

// Record one group message in g.activity. Returns entry or null.
export function touchActivity(g, from, name = '', now = Date.now()) {
  const act = boundedMap(g, 'activity');
  if (!act || !validKey(from)) return null;
  if (!Number.isFinite(now)) now = Date.now();
  const prev = isObj(act[from]) ? act[from] : {};
  const count = Number.isFinite(prev.count) && prev.count >= 0
    ? Math.min(Math.floor(prev.count), 1e9) : 0;
  const entry = { count: count + 1, last: now,
    name: cleanName(name) || cleanName(prev.name) };
  delete act[from];               // LRU: reinsert as most-recent
  act[from] = entry;
  prune(act, from);
  return entry;
}

// Increment g.warns[from]; corrupt counts restart at 1 so the
// kick limit is always reachable. Returns the new count (0 =
// refused key, never a kick by itself).
export function bumpWarn(g, from) {
  const warns = boundedMap(g, 'warns');
  if (!warns || !validKey(from)) return 0;
  const prev = warns[from];
  const n = (Number.isFinite(prev) && prev >= 0
    ? Math.min(Math.floor(prev), 1e6) : 0) + 1;
  delete warns[from];
  warns[from] = n;
  prune(warns, from);
  return n;
}
// Persisted warnLimit is operator state, not truth: junk/999/0
// rendered as "1/junk" and never kicked (or kicked at once).
// Valid door range is 1-10 (.setwarncount); anything else = 3.
export function warnLimitOf(g) {
  const n = g?.warnLimit;
  return Number.isInteger(n) && n >= 1 && n <= 10 ? n : 3;
}
export function warnCount(g, from) {
  const v = isObj(g?.warns) ? g.warns[from] : 0;
  return Number.isFinite(v) && v > 0 ? Math.min(Math.floor(v), 1e6) : 0;
}
// Moderation review queue (audit): every automatic guard action
// (delete/warn/kick) lands here bounded, so admins review what
// the bot did in their name — approve (stands) or dismiss
// (one warn handed back). Snippet bounded; queue per group.
export const MOD_QUEUE_CAP = 100;
export function ensureModQueue(g) {
  if (!g || typeof g !== 'object') return [];
  if (!Array.isArray(g.modQueue)) g.modQueue = [];
  g.modQueue = g.modQueue.filter(e => e && typeof e === 'object' &&
    typeof e.id === 'string').slice(-MOD_QUEUE_CAP);
  return g.modQueue;
}
export function enqueueModReview(g, { from, rule, action, snippet = '',
    warns = null } = {}) {
  const q = ensureModQueue(g);
  const entry = { id: `mq${Date.now().toString(36)}${q.length}`,
    at: Date.now(), from: String(from || '').slice(0, 80),
    rule: String(rule || 'guard').slice(0, 32),
    action: String(action || 'delete').slice(0, 32),
    snippet: String(snippet || '').replace(/\s+/g, ' ').slice(0, 80),
    warns: Number.isFinite(warns) ? warns : null,
    status: 'pending' };
  q.push(entry);
  if (q.length > MOD_QUEUE_CAP) q.splice(0, q.length - MOD_QUEUE_CAP);
  return entry;
}
export function reviewModEntry(g, id, verdict) {
  const q = ensureModQueue(g);
  const e = q.find(x => x.id === id && x.status === 'pending');
  if (!e || !['approved', 'dismissed'].includes(verdict)) return null;
  e.status = verdict; e.reviewedAt = Date.now();
  // Dismiss hands one warn back — the review actually undoes.
  if (verdict === 'dismissed' && isObj(g.warns) && validKey(e.from) &&
      Number.isFinite(g.warns[e.from])) {
    g.warns[e.from] = Math.max(0, Math.floor(g.warns[e.from]) - 1);
    if (!g.warns[e.from]) delete g.warns[e.from];
  }
  return e;
}
export function clearWarn(g, from) {
  if (isObj(g?.warns) && validKey(from)) delete g.warns[from];
}

// Persisted user queues (reminders/schedules) are attacker-sized:
// unbounded count/text grew peace.json + every due-tick scan and
// whole-db save on the 96MB heap. Cap per sender + global; corrupt
// persisted shape resets instead of throwing/persisting forever.
export const QUEUE_PER_USER = 20;
export const QUEUE_GLOBAL = 1000;
export function boundedQueuePush(db, key, entry) {
  if (!Array.isArray(db[key])) db[key] = [];
  const list = db[key];
  if (list.length >= QUEUE_GLOBAL) return 'global';
  let mine = 0;
  for (const e of list) if (e && e.from === entry.from) mine++;
  if (mine >= QUEUE_PER_USER) return 'per-user';
  list.push(entry);
  return 'ok';
}
export function sanitizeQueue(list) {
  if (!Array.isArray(list)) return [];
  // A queue entry without a real chat/from can never be delivered
  // or listed — it only crashed .getschedule on null.chat and
  // would send to nowhere in the due tick. Drop it here, the one
  // queue reader, so every door sees the same clean list.
  return list.filter(e => isObj(e)
    && Number.isFinite(e.at) && typeof e.text === 'string'
    && e.text.length > 0 && e.text.length <= 1000
    && typeof e.chat === 'string' && e.chat.length > 0
    && e.chat.length <= 128
    && typeof e.from === 'string' && e.from.length > 0
    && e.from.length <= 128).slice(0, QUEUE_GLOBAL);
}

// Persisted game maps (db.games/db.math) are the same class:
// db.games='banana' crashed every game door (cannot create
// property on string), a junk math entry trapped every plain
// number as a wrong answer forever, junk trivia/hotpotato/wcg
// subgames trapped or crashed their doors. Clean the maps and
// this chat's known subgames at engine entry; real rounds —
// incl. legacy string scramble — are untouched. Other chats
// clean on their own first message, so per-message cost stays
// flat however many groups hold state.
// Scramble/hotpotato sub-shapes are the same class (next52
// residual): only the word/players were checked, so a junk
// scramble prize minted ₦999,999,999, junk at/duration/prizes
// paid ₦NaN into the wallet, an uppercase word never matched
// the lowercased answer, and a junk hotpotato holder crashed
// status internal while a string/far-future fuse trapped join
// behind a game that never booms. Real rounds — config
// prizes/durations, a 30-90s fuse, distinct players — pass.
const cleanScramble = v => (typeof v === 'string'
    && /^[a-z]{3,20}$/.test(v))
  || (isObj(v) && typeof v.word === 'string'
    && /^[a-z]{3,20}$/.test(v.word)
    && typeof v.mixed === 'string'
    && /^[a-z]{3,20}$/.test(v.mixed)
    && v.mixed.length === v.word.length
    && [...v.mixed].sort().join('') === [...v.word].sort().join('')
    && (v.tier === undefined
      || ['easy', 'medium', 'hard'].includes(v.tier))
    && Number.isFinite(v.at) && v.at <= Date.now() + 60000
    && Number.isInteger(v.durationMs)
    && v.durationMs >= 1000 && v.durationMs <= 90000
    && Number.isInteger(v.minPrize) && v.minPrize >= 0
    && Number.isInteger(v.maxPrize)
    && v.maxPrize >= v.minPrize && v.maxPrize <= 45000);
// Trivia/wcg sub-shapes are the same class (next53 residual):
// only q/options/index and last/used/players presence were
// checked, so a junk trivia index past D could never be picked
// and revealed "Answer: undefined", empty options revealed a
// blank answer, and a string/far-future start never expired so
// plain a-d replies were hijacked forever; a junk wcg last
// word (uppercase/digit-ending) trapped the chain behind a
// letter no lowercased word can start with, a string player
// count poisoned to "banana1", and a 100k used list bloated
// every reply. Real rounds — bank question, A-D options, a
// finite start; a lowercase linked chain — pass.
const cleanTrivia = v => isObj(v) && typeof v.q === 'string'
  && v.q.length > 0 && v.q.length <= 300
  && (v.cat === undefined || (typeof v.cat === 'string'
    && v.cat.length <= 40))
  && Array.isArray(v.o) && v.o.length >= 2 && v.o.length <= 4
  && v.o.every(o => typeof o === 'string' && o.length > 0
    && o.length <= 100)
  && new Set(v.o).size === v.o.length
  && Number.isInteger(v.a) && v.a >= 0 && v.a < v.o.length
  && Number.isFinite(v.at) && v.at <= Date.now() + 60000;
const cleanHotpotato = v => isObj(v) && Array.isArray(v.players)
  && v.players.length <= 200
  && v.players.every(p => typeof p === 'string' && p.length > 0
    && p.length <= 128)
  && new Set(v.players).size === v.players.length
  && ((v.state === 'lobby'
      && v.holder === undefined && v.expiresAt === undefined)
    || (v.state === 'live' && v.players.length >= 2
      && v.players.includes(v.holder)
      && Number.isFinite(v.expiresAt)
      && v.expiresAt <= Date.now() + 120000));
const wcgWord = w => typeof w === 'string'
  && /^[a-z]{3,64}$/.test(w);
const cleanWcg = v => isObj(v) && wcgWord(v.last)
  && Array.isArray(v.used) && v.used.length >= 1
  && v.used.length <= 1000 && v.used.every(wcgWord)
  && new Set(v.used).size === v.used.length
  && v.used[v.used.length - 1] === v.last
  && v.used.every((w, i) => i === 0
    || w[0] === v.used[i - 1].slice(-1))
  && isObj(v.players) && Object.keys(v.players).length <= 200
  && Object.entries(v.players).every(([k, n]) => k.length > 0
    && k.length <= 128 && Number.isInteger(n) && n >= 1
    && n <= v.used.length)
  && (v.alive === undefined || v.alive === true);
// Arcade subgames are the same class (next50 residual): a junk
// mines/bj entry crashed cashout/hit/stand and a string bet
// minted ~₦999B; junk squid trapped the lobby forever (start
// said already running, players/join crashed); junk flag
// trapped guessflag/hint/ans. Real rounds — integer bet the
// wallet actually paid, real tiles/cards/players — untouched.
const tileList = (v, min, max) => Array.isArray(v)
  && v.length >= min && v.length <= max
  && v.every(t => Number.isInteger(t) && t >= 1 && t <= 25)
  && new Set(v).size === v.length;
const realBet = v => Number.isInteger(v) && v >= 100 && v <= 1e15;
function cleanMinesEntry(g, key) {
  const v = g[key];
  if (v === undefined) return;
  const shape = isObj(v) && realBet(v.bet)
    && tileList(v.bombs, 1, 20) && tileList(v.picked, 0, 24)
    && v.picked.every(t => !v.bombs.includes(t));
  if (!shape) { delete g[key]; return; }
  const safe = 25 - v.bombs.length;
  if (v.picked.length === safe) {
    // Pre-fix completion divided by zero (mult Infinity, or null
    // after a JSON round-trip): repair to the finite completion
    // multiplier so the paid bet can still cash out, never ∞.
    if (!(Number.isFinite(v.mult) && v.mult >= 1 && v.mult <= 256))
      v.mult = Math.round(safe * Math.pow(0.97, safe - 1)
        * (v.bombs.length + 1) * 0.97 * 100) / 100;
    return;
  }
  if (!(Number.isFinite(v.mult) && v.mult >= 1 && v.mult <= 256))
    delete g[key];
}
const CARDS = new Set(['A', '2', '3', '4', '5', '6', '7', '8',
  '9', '10', 'J', 'Q', 'K']);
const cardList = (v, min, max) => Array.isArray(v)
  && v.length >= min && v.length <= max
  && v.every(c => CARDS.has(c));
const cleanBj = v => isObj(v) && realBet(v.bet)
  && cardList(v.hand, 2, 11) && cardList(v.dealer, 2, 2);
const jidStrList = (v, min) => Array.isArray(v)
  && v.length >= min && v.length <= 200
  && v.every(p => typeof p === 'string' && p.length > 0
    && p.length <= 128);
const stepMap = v => isObj(v) && Object.values(v).length <= 200
  && Object.values(v).every(n => Number.isFinite(n)
    && n >= 0 && n <= 5);
const cleanSquid = v => isObj(v)
  && typeof v.host === 'string' && v.host.length > 0
  && v.host.length <= 128
  && ['lobby', 'rlgl', 'quiz', 'glass'].includes(v.phase)
  && jidStrList(v.players, 1) && jidStrList(v.alive, 0)
  && ['green', 'red'].includes(v.light)
  && stepMap(v.steps) && stepMap(v.glassStep)
  && jidStrList(v.correct, 0)
  && Array.isArray(v.bridge)
  && (v.bridge.length === 0 || v.bridge.length === 5)
  && v.bridge.every(s => s === 'l' || s === 'r')
  && (v.quiz === null || (Array.isArray(v.quiz)
    && v.quiz.length === 2
    && typeof v.quiz[0] === 'string' && v.quiz[0].length <= 200
    && typeof v.quiz[1] === 'string' && v.quiz[1].length <= 64));
const cleanFlag = v => Array.isArray(v) && v.length === 3
  && typeof v[0] === 'string' && v[0].length > 0
  && v[0].length <= 16
  && typeof v[1] === 'string'
  && /^[A-Za-z][A-Za-z .'-]{1,40}$/.test(v[1])
  && typeof v[2] === 'string'
  && /^[A-Za-z][A-Za-z .'-]{1,40}$/.test(v[2]);
// PvP/solo subgames are the same class (next51 residual): a
// string bet on a live ttt/connect4 resign paid a
// ₦1,999,999,998 pot nobody escrowed, junk rpsPvp/tttPvp/c4
// trapped their doors forever or crashed internal, and junk
// solo entries crashed .ttt/.guess/.hangman/.wordle/.riddle
// or trapped .emojiguess at NaNs left. Real rounds — integer
// escrowed bet, two real players, a board the door itself
// could have produced (counts, turn, no settled winner) —
// are untouched.
const jidStr = v => typeof v === 'string' && v.length > 0
  && v.length <= 128;
const pvpBet = v => Number.isInteger(v) && v >= 0 && v <= 1e15;
const cleanRpsPvp = v => isObj(v) && jidStr(v.from)
  && jidStr(v.to) && v.from !== v.to
  && ['rock', 'paper', 'scissors'].includes(v.choice)
  && pvpBet(v.bet) && Number.isFinite(v.at);
const TTT_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],
  [2,5,8],[0,4,8],[2,4,6]];
const tttBoardOk = b => Array.isArray(b) && b.length === 9
  && b.every(c => c === '' || c === 'X' || c === 'O')
  && !TTT_LINES.some(([a, c, d]) => b[a] && b[a] === b[c]
    && b[a] === b[d])
  && b.some(c => !c);
const tttCounts = b => [b.filter(c => c === 'X').length,
  b.filter(c => c === 'O').length];
const cleanTttSolo = b => tttBoardOk(b)
  && tttCounts(b)[0] === tttCounts(b)[1];
const cleanTttPvp = v => {
  if (!isObj(v) || !jidStr(v.x) || !jidStr(v.o) || v.x === v.o
      || !pvpBet(v.bet) || !tttBoardOk(v.board)) return false;
  const [x, o] = tttCounts(v.board);
  if (v.state === 'pending')
    return x === 0 && o === 0 && v.turn === v.x;
  return v.state === 'live'
    && ((x === o && v.turn === v.x)
      || (x === o + 1 && v.turn === v.o));
};
const c4Win = (b, p) => {
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) {
    if (b[r][c] !== p) continue;
    for (const [dr, dc] of [[0,1],[1,0],[1,1],[1,-1]]) {
      let n = 1;
      while (n < 4 && b[r + dr * n]?.[c + dc * n] === p) n++;
      if (n === 4) return true;
    }
  }
  return false;
};
const cleanC4 = v => {
  if (!isObj(v) || !jidStr(v.red) || !jidStr(v.yellow)
      || v.red === v.yellow || !pvpBet(v.bet)
      || !Array.isArray(v.board) || v.board.length !== 6
      || !v.board.every(row => Array.isArray(row)
        && row.length === 7
        && row.every(c => c === '' || c === 'R' || c === 'Y'))
      || c4Win(v.board, 'R') || c4Win(v.board, 'Y')
      || !v.board.some(row => row.some(c => !c))) return false;
  // Gravity: no piece floats above an empty cell.
  for (let c = 0; c < 7; c++) {
    let empty = false;
    for (let r = 5; r >= 0; r--) {
      if (!v.board[r][c]) empty = true;
      else if (empty) return false;
    }
  }
  const flat = v.board.flat();
  const red = flat.filter(c => c === 'R').length;
  const yellow = flat.filter(c => c === 'Y').length;
  if (v.state === 'pending')
    return red === 0 && yellow === 0 && v.turn === v.red;
  return v.state === 'live'
    && ((red === yellow && v.turn === v.red)
      || (red === yellow + 1 && v.turn === v.yellow));
};
const cleanGuess = v => Number.isInteger(v) && v >= 1 && v <= 100;
const cleanGuessState = v => isObj(v)
  && Number.isInteger(v.lo) && Number.isInteger(v.hi)
  && v.lo >= 1 && v.hi <= 100 && v.lo <= v.hi
  && Number.isInteger(v.tries) && v.tries >= 0
  && v.tries <= 10000;
const letterList = v => Array.isArray(v) && v.length <= 26
  && v.every(c => /^[a-z]$/.test(c))
  && new Set(v).size === v.length;
const cleanHang = v => isObj(v)
  && typeof v.word === 'string' && /^[a-z]{3,20}$/.test(v.word)
  && typeof v.cat === 'string' && v.cat.length <= 40
  && letterList(v.got)
  && (v.missed === undefined || letterList(v.missed))
  && !(v.missed || []).some(c => v.got.includes(c))
  && Number.isInteger(v.wrong) && v.wrong >= 0 && v.wrong <= 5
  && [...v.word].some(c => !v.got.includes(c));
const cleanWordle = v => isObj(v)
  && typeof v.word === 'string' && /^[a-z]{5}$/.test(v.word)
  && Array.isArray(v.tries) && v.tries.length <= 5
  && v.tries.every(t => typeof t === 'string'
    && /^[a-z]{5}$/.test(t) && t !== v.word);
const cleanQuiz = (v, prompt) => isObj(v)
  && typeof v[prompt] === 'string' && v[prompt].length > 0
  && v[prompt].length <= 300
  && Array.isArray(v.a) && v.a.length >= 1 && v.a.length <= 4
  && v.a.every(a => typeof a === 'string' && a.length > 0
    && a.length <= 64)
  && typeof v.hint === 'string' && v.hint.length <= 200
  && Number.isFinite(v.at) && v.at <= Date.now() + 60000;
export function cleanGameChat(db, chat, from) {
  if (!isObj(db.games)) db.games = {};
  if (!isObj(db.math)) db.math = {};
  if (chat && db.games[chat] !== undefined && !isObj(db.games[chat]))
    delete db.games[chat];
  const g = chat ? db.games[chat] : null;
  if (isObj(g)) {
    if (g.scramble !== undefined && !cleanScramble(g.scramble))
      delete g.scramble;
    if (g.trivia !== undefined && !cleanTrivia(g.trivia))
      delete g.trivia;
    if (g.hotpotato !== undefined && !cleanHotpotato(g.hotpotato))
      delete g.hotpotato;
    if (g.wcg !== undefined && !cleanWcg(g.wcg)) delete g.wcg;
    if (g.squid !== undefined && !cleanSquid(g.squid))
      delete g.squid;
    if (g.flag !== undefined && !cleanFlag(g.flag)) delete g.flag;
    if (g.rpsPvp !== undefined && !cleanRpsPvp(g.rpsPvp))
      delete g.rpsPvp;
    if (g.tttPvp !== undefined && !cleanTttPvp(g.tttPvp))
      delete g.tttPvp;
    if (g.c4 !== undefined && !cleanC4(g.c4)) delete g.c4;
    if (g.ttt !== undefined && !cleanTttSolo(g.ttt)) delete g.ttt;
    if (g.guess !== undefined && !cleanGuess(g.guess)) {
      delete g.guess; delete g.guessState;
    } else if (g.guessState !== undefined
        && !cleanGuessState(g.guessState)) delete g.guessState;
    if (g.hang !== undefined && !cleanHang(g.hang)) delete g.hang;
    if (g.wordle !== undefined && !cleanWordle(g.wordle))
      delete g.wordle;
    if (g.riddle !== undefined && !cleanQuiz(g.riddle, 'q'))
      delete g.riddle;
    if (g.emoji !== undefined && !cleanQuiz(g.emoji, 'e'))
      delete g.emoji;
    if (from) {
      cleanMinesEntry(g, 'mines:' + from);
      const bj = g['bj:' + from];
      if (bj !== undefined && !cleanBj(bj)) delete g['bj:' + from];
    }
  }
  for (const key of [chat, from]) {
    if (!key) continue;
    const m = db.math[key];
    if (m !== undefined && !(isObj(m) && Number.isFinite(m.ans)
        && Number.isFinite(m.at)))
      delete db.math[key];
  }
}

// Group notes are persisted attacker-sized state too: unbounded
// keys/key-length/text grew peace.json + whole-db save, and the
// .notes list reply joined every key unbounded. Cap count/key/
// text; corrupt or legacy-oversize persisted notes prune on touch.
export const NOTE_MAX = 50;
export const NOTE_KEY_MAX = 40;
export const NOTE_TEXT_MAX = 1000;
const RESERVED_NOTE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
export function sanitizeNotes(g) {
  const raw = g?.notes;
  const clean = {};
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    let kept = 0, scanned = 0;
    for (const [k, v] of Object.entries(raw)) {
      if (kept >= NOTE_MAX || ++scanned > 1000) break;
      if (!k || k.length > NOTE_KEY_MAX || RESERVED_NOTE_KEYS.has(k)) continue;
      if (typeof v !== 'string' || !v) continue;
      clean[k] = v.slice(0, NOTE_TEXT_MAX); kept++;
    }
  }
  if (g && typeof g === 'object') g.notes = clean;
  return clean;
}

// Keyword filters are persisted attacker-sized state too: unbounded
// count per chat (any DM user via .autoreply, group admin via
// .cfilter), unbounded keyword length, and the engine builds a
// RegExp per filter on every non-command message. Cap count/
// keyword/reply; corrupt or legacy-oversize maps prune on touch.
export const FILTER_MAX = 50;
export const FILTER_KW_MAX = 60;
export const FILTER_REPLY_MAX = 500;
export function sanitizeFilterMap(raw) {
  const clean = {};
  if (isObj(raw)) {
    let kept = 0, scanned = 0;
    for (const [k, v] of Object.entries(raw)) {
      if (kept >= FILTER_MAX || ++scanned > 1000) break;
      if (!k || k.length > FILTER_KW_MAX || RESERVED.has(k)) continue;
      if (typeof v !== 'string' || !v) continue;
      clean[k] = v.slice(0, FILTER_REPLY_MAX); kept++;
    }
  }
  return clean;
}
// Sanitized map for one scope ('chat' needs the chat id); the
// pruned map is written back so persisted state shrinks.
export function filterMap(db, scope, chat = '') {
  if (!isObj(db.filters)) db.filters = { chat: {}, dm: {}, group: {} };
  if (!isObj(db.filters.chat)) db.filters.chat = {};
  if (scope === 'chat') {
    const clean = sanitizeFilterMap(db.filters.chat[chat]);
    db.filters.chat[chat] = clean;
    return clean;
  }
  const clean = sanitizeFilterMap(db.filters[scope]);
  db.filters[scope] = clean;
  return clean;
}
export function setFilter(map, kw, reply) {
  if (!kw || RESERVED.has(kw)) return 'reserved';
  if (kw.length > FILTER_KW_MAX) return 'too-long';
  if (!Object.hasOwn(map, kw) && Object.keys(map).length >= FILTER_MAX)
    return 'full';
  map[kw] = String(reply).slice(0, FILTER_REPLY_MAX);
  return 'ok';
}

// db.lastCmd keyed by every distinct command sender forever,
// persisted whole-db. LRU-cap it; corrupt shape resets.
export const LASTCMD_MAX = 1000;
export function touchLastCmd(db, from, cmd) {
  if (!isObj(db.lastCmd)) db.lastCmd = {};
  if (!from || RESERVED.has(from)) return;
  delete db.lastCmd[from];
  db.lastCmd[from] = cmd;
  const keys = Object.keys(db.lastCmd);
  if (keys.length > LASTCMD_MAX)
    for (const k of keys.slice(0, keys.length - LASTCMD_MAX))
      delete db.lastCmd[k];
}
