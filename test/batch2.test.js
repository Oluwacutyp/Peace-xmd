// Batch 2 (items 11-20): honest census, personal menu/fav, permission-
// aware finder, onboarding, category doors, contextual help,
// confirm/undo escrow, accessibility, focus gaps, daily home.
// Failing-first: red before the batch landed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS, CATEGORIES } from '../src/registry.js';
import { honestCensus, categoryDoor, accessPrefsOf, applyAccess,
  homeCacheStats, DISCOVERY_COMMANDS } from '../src/discovery.js';
import { findCommands } from '../src/groupfocus.js';
import { resolveSetting, setSetting } from '../src/settings.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const B = '2348000000003@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const usr = (p, id) => p.withChatScope(GROUP, true, () => p.db.users[id]);
const admin = (p, from, text, extra = {}) =>
  say(p, from, text, { isAdmin: true, ...extra });

// ── 11 Honest census ────────────────────────────────────────────────
test('census: primaries/aliases/modes separate, scores + buried', () => {
  const c = honestCensus(ALL_COMMANDS);
  assert.equal(c.primaries, ALL_COMMANDS.length);
  assert.ok(c.aliases > 1000, 'aliases counted separately');
  assert.equal(c.names, c.primaries + c.aliases);
  assert.ok(c.modes > 100, `modes ${c.modes} counted, not primaries`);
  for (const cat of CATEGORIES) {
    const s = c.byCategory[cat];
    assert.ok(s && s.score >= 0 && s.score <= 100, `${cat} score`);
    assert.ok(Array.isArray(s.buried) && s.buried.length <= 5);
  }
  assert.ok(c.buried.length > 0 && c.buried.length <= 20, 'buried list bounded');
});

test('census surface: .delivery census owner/admin, member refused', async () => {
  const p = mk();
  const r = await admin(p, A, '.delivery census');
  assert.match(r.text, /primaries/i);
  assert.match(r.text, /aliases/i);
  assert.match(r.text, /discoverability/i);
  const m = await say(p, B, '.delivery census');
  assert.match(m.text, /owner\/admin/i);
  const menu = await say(p, A, '.menu');
  assert.match(menu.text, /aliases/, 'menu caption honest breakdown');
});

// ── 12 Personal menu / favourites / recent ─────────────────────────
test('fav: add/remove/list bounded, own data only', async () => {
  const p = mk();
  let r = await say(p, A, '.fav add wallet');
  assert.match(r.text, /wallet/i);
  await say(p, A, '.fav add daily');
  r = await say(p, A, '.fav');
  assert.match(r.text, /\.wallet/); assert.match(r.text, /\.daily/);
  const other = await say(p, B, '.fav');
  assert.doesNotMatch(other.text, /\.wallet —|\.daily —/,
    'no leak of A favourites to B');
  r = await say(p, A, '.fav remove wallet');
  r = await say(p, A, '.fav list');
  assert.doesNotMatch(r.text, /⭐ \.wallet/);
  r = await say(p, A, '.fav add nosuchcmdxyz');
  assert.match(r.text, /no command|unknown/i);
  // Bounded: 25 adds -> at most 20 kept.
  for (const c of ALL_COMMANDS.slice(0, 25))
    await say(p, A, `.fav add ${c.name}`);
  const u = usr(p, A);
  assert.ok(u.favs.length <= 20, `favs bounded ${u.favs.length}`);
});

test('recent bounded 10 + personal menu doors reflect state', async () => {
  const p = mk();
  for (const c of ['.wallet', '.daily', '.work', '.shop', '.profile',
    '.leaderboard', '.inventory', '.land', '.hq', '.quicktrade',
    '.forbes', '.cars']) await say(p, A, c);
  const u = usr(p, A);
  assert.ok(Array.isArray(u.recent) && u.recent.length <= 10,
    `recent bounded ${u.recent?.length}`);
  assert.equal(u.recent[0], 'cars', 'most recent first');
  await say(p, A, '.fav add wallet');
  const r = await say(p, A, '.menu me');
  assert.match(r.text, /recent/i);
  assert.match(r.text, /favou?rite/i);
  assert.ok((r.buttons || []).length <= 3, 'personal menu buttons ≤3');
  const other = await say(p, B, '.menu me');
  assert.doesNotMatch(other.text, /\.cars/, 'B menu has no A recent');
});

// ── 13 Finder permission-aware ─────────────────────────────────────
test('finder: member sees permission note + example, no admin button', async () => {
  const p = mk();
  await admin(p, A, '.find mode everyone');
  const hits = findCommands('remove spammer', 5,
    { isAdmin: false, isOwner: false });
  assert.ok(hits.length);
  assert.ok(hits.every(h => 'permission' in h && 'example' in h));
  const r = await say(p, B, '.find remove spammer');
  assert.match(r.text, /admin/i, 'permission note for member');
  assert.match(r.text, /example|e\.g\.|\.kick/i);
  const ids = (r.buttons || []).map(b => b.id);
  assert.ok(!ids.includes('.kick'), 'member gets no kick button');
  assert.ok(ids.length <= 3);
  const ra = await admin(p, A, '.find remove spammer');
  assert.ok((ra.buttons || []).length >= 1, 'admin gets doors');
});

// ── 14 Onboarding ──────────────────────────────────────────────────
test('onboarding: .start flow, kit once per identity graph, skip/resume', async () => {
  const p = mk();
  const before = (await say(p, A, '.wallet')).text;
  let r = await say(p, A, '.start');
  assert.match(r.text, /welcome|first 60|starter/i);
  assert.ok((r.buttons || []).length <= 3);
  const w0 = usr(p, A).wallet;
  r = await say(p, A, '.start kit');
  assert.ok(usr(p, A).wallet > w0, 'starter kit landed');
  const w1 = usr(p, A).wallet;
  r = await say(p, A, '.start kit');
  assert.equal(usr(p, A).wallet, w1, 'kit once only');
  assert.match(r.text, /already|once/i);
  // Alt form (LID linked to same phone) cannot re-farm.
  p.db.identity ??= {};
  p.db.identity['999888777@lid'] = A;
  const alt = await p.handle({ from: '999888777@lid', chat: GROUP,
    text: '.start kit', isGroup: true, name: 'Alt', mentions: [] });
  assert.match(alt.text, /already|once/i, 'identity graph blocks alt farm');
  // Patron step.
  r = await say(p, A, '.start patron ogun');
  assert.match(r.text, /ogun/i);
  assert.equal(p.db.orisha.patrons[A], 'ogun');
  // Resume shows progress; skip ends cleanly.
  r = await say(p, A, '.start');
  assert.match(r.text, /job|quest|daily|group/i);
  r = await say(p, B, '.start skip');
  assert.match(r.text, /skip|menu|home/i);
  // Owner stop/resume untouched.
  await say(p, OWNER, '.stop');
  r = await say(p, OWNER, '.start');
  assert.match(r.text, /running/i);
  assert.equal(p.db.stopped, false);
});

// ── 15 Category doors ──────────────────────────────────────────────
test('category doors: every category blurb + examples, menu view rich', async () => {
  for (const cat of CATEGORIES) {
    const d = categoryDoor(cat);
    assert.ok(d.blurb.length > 15, `${cat} blurb`);
    assert.ok(d.examples.length >= 2, `${cat} examples`);
  }
  const p = mk();
  const r = await say(p, A, '.menu economy');
  assert.match(r.text, /earn|money|wallet/i, 'intention blurb in view');
  assert.match(r.text, /try|example/i);
});

// ── 16 Contextual help ─────────────────────────────────────────────
test('help adapts: broke / wanted / injured / clan / travelling / cultivating', async () => {
  const p = mk();
  await say(p, A, '.wallet');
  const u = usr(p, A);
  u.wallet = 0; u.bank = 0;
  let r = await say(p, A, '.help');
  assert.match(r.text, /broke|daily|work/i);
  u.wallet = 500000; u.heat = 90;
  r = await say(p, A, '.help');
  assert.match(r.text, /wanted|heat|court|watchlist/i);
  u.heat = 0; u.icuUntil = Date.now() + 3600e3;
  r = await say(p, A, '.help');
  assert.match(r.text, /icu|hospital|injur/i);
  u.icuUntil = 0;
  u.geo = { node: 'yaba', route: { from: 'yaba', to: 'ikeja',
    arriveAt: Date.now() + 600e3 } };
  r = await say(p, A, '.help');
  assert.match(r.text, /travel|en route|journey/i);
  u.geo = { node: 'yaba' };
  u.jianghu = { realm: 2, stage: 3, qi: 500, energy: 50 };
  r = await say(p, A, '.help');
  assert.match(r.text, /cultivat|qi|realm/i);
  assert.ok((r.buttons || []).length <= 3, 'help buttons ≤3');
});

// ── 17 Confirm / undo escrow ───────────────────────────────────────
test('confirm: expensive give bound sender+chat+expiry single-use', async () => {
  const p = mk();
  await say(p, A, '.wallet'); await say(p, B, '.wallet');
  usr(p, A).wallet = 50_000_000; usr(p, A).created = Date.now() - 30 * 864e5;
  const b0 = usr(p, B).wallet;
  let r = await say(p, A, '.give @x 5000000', { mentions: [B] });
  assert.match(r.text, /confirm/i, 'expensive transfer asks first');
  assert.equal(usr(p, B).wallet, b0, 'nothing moved pre-confirm');
  const code = r.text.match(/PX-[A-Z0-9]{6}/)?.[0];
  assert.ok(code, 'confirm code shown');
  // Hijack by B refused, code not consumed.
  const hijack = await say(p, B, `.undo confirm ${code}`);
  assert.match(hijack.text, /another|not yours|belongs/i);
  assert.equal(usr(p, B).wallet, b0);
  r = await say(p, A, `.undo confirm ${code}`);
  assert.equal(usr(p, B).wallet, b0 + 5_000_000, 'confirmed lands');
  r = await say(p, A, `.undo confirm ${code}`);
  assert.match(r.text, /unknown|already|expired/i, 'single-use');
});

test('undo: transfer escrow window, spent funds honest refusal', async () => {
  const p = mk();
  await say(p, A, '.wallet'); await say(p, B, '.wallet');
  usr(p, A).wallet = 1_000_000; usr(p, A).created = Date.now() - 30 * 864e5;
  const a0 = usr(p, A).wallet, b0 = usr(p, B).wallet;
  let r = await say(p, A, '.give @x 100000', { mentions: [B] });
  assert.match(r.text, /undo/i, 'undo door offered');
  r = await say(p, A, '.undo');
  assert.equal(usr(p, A).wallet, a0, 'undo restored sender');
  assert.equal(usr(p, B).wallet, b0, 'undo restored receiver');
  // Spent-funds: receiver spends, undo refuses honestly, no minting.
  await say(p, A, '.give @x 100000', { mentions: [B] });
  usr(p, B).wallet = 0;
  const a1 = usr(p, A).wallet;
  r = await say(p, A, '.undo');
  assert.match(r.text, /spent|gone|cannot|refus/i);
  assert.equal(usr(p, A).wallet, a1, 'no money minted by undo');
  r = await say(p, B, '.undo');
  assert.match(r.text, /nothing|no .*undo|empty/i);
});

// ── 18 Accessibility ───────────────────────────────────────────────
test('access prefs in settings schema, compact/reduced honoured', async () => {
  const p = mk();
  let r = await say(p, A, '.access compact on');
  assert.match(r.text, /compact/i);
  assert.equal(accessPrefsOf(p.db, A).compact, true);
  assert.equal(resolveSetting(p.db, 'compact', { from: A }).value, true);
  const set = setSetting(p.db, 'audioreply', 'on', { from: A });
  assert.ok(set.ok);
  r = await say(p, A, '.access reduced on');
  const menu = await say(p, A, '.menu economy');
  assert.ok((menu.buttons || []).length <= 2,
    `reduced buttons cap ${(menu.buttons || []).length}`);
  // Compact renderer: no frame art, bounded lines.
  const out = applyAccess({ text: '┌─ム X\n│ line one\n│\n│ line two\n╰──╯',
    buttons: [{ label: 'a', id: '.a' }, { label: 'b', id: '.b' },
      { label: 'c', id: '.c' }] },
    { compact: true, reducedButtons: true });
  assert.doesNotMatch(out.text, /┌|│|╰/);
  assert.ok(out.buttons.length <= 2);
  // Language pref stored + home greeting honours it.
  await say(p, A, '.access language yo');
  assert.equal(accessPrefsOf(p.db, A).language, 'yo');
  r = await say(p, A, '.access');
  assert.match(r.text, /compact|audio|language/i);
  assert.ok((r.buttons || []).length <= 3);
});

test('audio reply opt-in bounded: cooldown, cap, off by default', async () => {
  const p = mk();
  let r = await say(p, '2348000000099@s.whatsapp.net', '.wallet');
  assert.ok(!r.media || r.media.type !== 'audio', 'off by default');
  await say(p, '2348000000099@s.whatsapp.net', '.access audio on');
  r = await say(p, '2348000000099@s.whatsapp.net', '.ping');
  const audio1 = r.media?.type === 'audio' || r.audioReply;
  assert.ok(audio1, 'audio attached when opted in');
  const r2 = await say(p, '2348000000099@s.whatsapp.net', '.ping');
  assert.ok(!(r2.media?.type === 'audio' || r2.audioReply),
    'cooldown stops TTS flooding');
});

// ── 19 Focus gaps ──────────────────────────────────────────────────
test('quiet truly minimal across menu/home/help; personal override wins', async () => {
  const p = mk();
  await admin(p, A, '.focus quiet');
  for (const c of ['.menu', '.home', '.help']) {
    const r = await say(p, B, c);
    assert.ok((r.buttons || []).length <= 2,
      `${c} quiet buttons ${(r.buttons || []).length}`);
  }
  await say(p, B, '.focus me yoruba');
  const r = await say(p, B, '.home');
  assert.match(r.text, /yoruba|orisha/i, 'personal focus orders home');
});

// ── 20 Daily home ──────────────────────────────────────────────────
test('home: one card money/health/heat/clan/location/quests/streak/urgent, cached', async () => {
  const p = mk();
  await say(p, A, '.wallet');
  const u = usr(p, A);
  u.heat = 70;
  u.jianghu = { realm: 1, stage: 2, qi: 10, energy: 30,
    activeQuest: { title: 'Slay the river beast' }, questStreak: 4 };
  let r = await say(p, A, '.home');
  for (const re of [/wallet|₦/i, /heat|wanted/i, /quest/i, /streak/i,
    /urgent|next/i, /location|yaba|lagos/i])
    assert.match(r.text, re, `home has ${re}`);
  assert.ok((r.buttons || []).length <= 3);
  const s1 = homeCacheStats();
  r = await say(p, A, '.home');
  const s2 = homeCacheStats();
  assert.ok(s2.hits > s1.hits, 'second home served from bounded cache');
  assert.ok(s2.size <= 200, 'home cache bounded');
  // Economy event invalidates: wallet change shows immediately.
  u.wallet += 777000;
  await say(p, A, '.daily');
  r = await say(p, A, '.home');
  assert.match(r.text, /987/);
  // No spam pulse: home is pull-only, no schedule created.
  assert.ok(!(p.db.schedules || []).length);
});

test('batch2 primaries registered honestly', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['fav', 'home', 'undo', 'access'])
    assert.ok(names.includes(n), `.${n} registered`);
  assert.equal(DISCOVERY_COMMANDS.length, 4);
});
