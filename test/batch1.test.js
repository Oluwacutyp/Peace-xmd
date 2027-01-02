// Batch 1 (items 1-10): contract census/quarantine, render matrix,
// delivery ledger, restart journal, fair priority queues, identity
// graph, universal targeting, button discipline, real errors,
// unified settings. Failing-first: every test here was red before
// the batch landed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCommands, CONTRACT_DEFAULTS } from '../src/contract.js';
import { renderShape, RENDER_LAW } from '../src/rendermatrix.js';
import { DeliveryLedger } from '../src/delivery.js';
import { journalBegin, journalComplete, journalInterrupted,
  journalDigest, commandKind } from '../src/journal.js';
import { SendQueue } from '../src/corepack.js';
import { learnIdentityLink, resolvePerson, displayNameFor }
  from '../src/identity.js';
import { decorateReply } from '../src/nextactions.js';
import { applyEmphasis } from '../src/groupfocus.js';
import { classifyFailure, errorReply, RetryRegistry } from '../src/errors.js';
import { resolveSetting, setSetting, migrateSettings, SETTINGS_SCHEMA }
  from '../src/settings.js';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { COMMANDS, CONTRACT_CENSUS, QUARANTINED } from '../src/commands.js';

const OWNER = '2348000000001@s.whatsapp.net';
const USER = '2348000000002@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: true,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });

// ── 1. Command contract ─────────────────────────────────────────────
test('contract: malformed quarantined with named report, rest boot', () => {
  const good = { name: 'ping2', category: 'tools', desc: 'x', run: () => {} };
  const { ok, quarantined, census } = validateCommands([
    good,
    { name: 'norun', category: 'tools', desc: 'x' },
    { name: 'ping2', category: 'tools', desc: 'dup', run: () => {} },
    { name: 'badalias', category: 'tools', desc: 'x', run: () => {},
      aliases: ['ping2'] },
    null, 'junk',
    { name: 'Bad Name!', category: 'tools', desc: 'x', run: () => {} },
    { name: 'nodesc', category: 'tools', run: () => {} },
    { name: 'badperm', category: 'tools', desc: 'x', run: () => {},
      ownerOnly: 'yes' },
  ]);
  assert.deepEqual(ok.map(c => c.name), ['ping2']);
  const names = quarantined.map(q => q.name);
  for (const n of ['norun', 'ping2', 'badalias', 'nodesc', 'badperm'])
    assert.ok(names.includes(n), `${n} quarantined by name`);
  assert.ok(quarantined.every(q => q.problems.length), 'problems named');
  assert.equal(census.ok, 1);
  assert.equal(census.quarantined, quarantined.length);
  // Declared-or-defaulted contract fields on the survivor.
  const c = ok[0];
  assert.equal(c.permission, 'public');
  assert.equal(c.cooldownMs, CONTRACT_DEFAULTS.cooldownMs);
  assert.equal(c.cost, 'free');
  assert.equal(c.buttons, 'decorator');
  assert.equal(c.fallback, 'error-reply');
  assert.equal(c.usage, '.ping2');
});

test('contract: live registry census clean, every command contracted', () => {
  assert.equal(QUARANTINED.length, 0,
    JSON.stringify(QUARANTINED.slice(0, 5)));
  assert.equal(CONTRACT_CENSUS.ok, COMMANDS.length);
  for (const c of COMMANDS) {
    assert.equal(typeof c.run, 'function', c.name);
    assert.ok(c.permission, c.name);
    assert.ok(Number.isFinite(c.cooldownMs), c.name);
    assert.ok(c.cost && c.buttons && c.fallback, c.name);
  }
  assert.equal(ALL_COMMANDS.length, 3698); // +delivery +retry
});

// ── 2. Client-render matrix ─────────────────────────────────────────
test('render: card unwrapped biz-v9, bot node DM only, fallback ladder', () => {
  const dm = renderShape({ surface: 'card', chat: USER });
  assert.equal(dm.wrapped, false);
  assert.equal(dm.messageVersion, 1);
  assert.ok(dm.nodes.some(n => n.tag === 'bot'));
  const nf = dm.nodes[0].content[0].content[0];
  assert.equal(nf.attrs.v, '9'); assert.equal(nf.attrs.name, 'mixed');
  const grp = renderShape({ surface: 'card', chat: GROUP });
  assert.ok(!grp.nodes.some(n => n.tag === 'bot'));
  assert.deepEqual(dm.fallback, ['relay-card', 'direct-media', 'text']);
  const chan = renderShape({ surface: 'card', chat: '123@newsletter' });
  assert.equal(chan.shape, 'channel-text');
});

test('render: poll plain unless extended; voice/doc/list/catalog law', () => {
  assert.equal(renderShape({ surface: 'poll', chat: GROUP }).shape, 'plain-poll');
  assert.equal(renderShape({ surface: 'poll', chat: GROUP, extended: true }).shape, 'poll-v6');
  assert.equal(renderShape({ surface: 'poll', chat: '1@newsletter' }).shape, 'channel-text');
  const v = renderShape({ surface: 'voice', chat: GROUP });
  assert.equal(v.sampleRate, 16000); assert.equal(v.frameMs, 60);
  assert.equal(v.ptt, true);
  assert.equal(RENDER_LAW.docThumbMaxBytes, 16 * 1024);
  assert.equal(renderShape({ surface: 'doc', chat: GROUP,
    thumbBytes: 20000 }).thumb, 'dropped-oversize');
  assert.equal(renderShape({ surface: 'doc', chat: GROUP,
    thumbBytes: 1000 }).thumb, 'kept');
  assert.equal(renderShape({ surface: 'catalog', chat: GROUP,
    hasRealCatalog: false }).shape, 'showcase-card');
  assert.equal(renderShape({ surface: 'catalog', chat: GROUP,
    hasRealCatalog: true }).shape, 'native-catalog');
  assert.deepEqual(renderShape({ surface: 'list', chat: GROUP }).fallback,
    ['buttons', 'text']);
});

// ── 3. Delivery ledger ──────────────────────────────────────────────
test('delivery: bounded ring, monotonic states, stats', () => {
  const led = new DeliveryLedger(5);
  for (let i = 0; i < 20; i++)
    led.record({ id: 'm' + i, chat: GROUP, kind: 'text', state: 'sent' });
  assert.equal(led.size, 5, 'ring bounded');
  assert.equal(led.get('m0'), null, 'oldest evicted');
  led.update('m19', 'delivered'); led.update('m19', 'read');
  led.update('m19', 'delivered'); // never regresses
  assert.equal(led.get('m19').state, 'read');
  led.update('m18', 'failed');
  const s = led.stats();
  // Cumulative since-boot counts: eviction never shrinks totals.
  assert.equal(s.total, 20); assert.equal(s.read, 1);
  assert.equal(s.failed, 1); assert.equal(s.sent, 18);
  assert.equal(led.update('nope', 'read'), false);
});

test('delivery: .delivery owner/admin view, members refused', async () => {
  const p = new Peace({ owner: OWNER });
  p.delivery.record({ id: 'abc123', chat: GROUP, kind: 'card', state: 'sent' });
  p.delivery.update('abc123', 'delivered');
  const r = await say(p, OWNER, '.delivery');
  assert.match(r.text, /abc123|card/);
  assert.match(r.text, /delivered/);
  const member = await say(p, USER, '.delivery', { isAdmin: false });
  assert.match(member.text, /admin|owner/i);
  const contract = await say(p, OWNER, '.delivery contract');
  assert.match(contract.text, /3698|contract/i);
});

// ── 4. Restart recovery journal ─────────────────────────────────────
test('journal: idempotency keys, interrupted reported, digest honest', () => {
  const db = {};
  const e = { key: 'k1', chat: GROUP, from: USER, text: '.give @x 500',
    kind: 'economy' };
  assert.equal(journalBegin(db, e).duplicate, false);
  assert.equal(journalBegin(db, e).already, true, 'replay of pending');
  journalComplete(db, 'k1');
  assert.equal(journalBegin(db, e).duplicate, true,
    'completed economy key never re-applies');
  journalBegin(db, { key: 'k2', chat: GROUP, from: USER,
    text: '.daily', kind: 'economy' });
  journalBegin(db, { key: 'k3', chat: GROUP, from: USER,
    text: '.wallet', kind: 'safe' });
  const interrupted = journalInterrupted(db);
  assert.equal(interrupted.length, 2);
  const digest = journalDigest(interrupted);
  assert.match(digest, /interrupted/i);
  assert.match(digest, /not replayed|re-issue/i);
  assert.equal(commandKind('give', 'economy'), 'economy');
  assert.equal(commandKind('kick', 'group'), 'destructive');
  assert.equal(commandKind('wallet', 'economy'), 'safe');
});

test('journal: engine journals economy, restart surfaces interrupted', async () => {
  const p = new Peace({ owner: OWNER });
  await say(p, USER, '.daily');
  assert.equal((p.db.journal?.pending || []).length, 0,
    'completed command leaves no pending');
  // Simulate crash mid-command: pending entry from a previous boot.
  p.db.journal.pending.push({ key: 'crash1', chat: GROUP, from: USER,
    text: '.give 500', kind: 'economy', at: Date.now() - 60000 });
  const p2 = new Peace({ owner: OWNER });
  p2.db = p.db; // same persisted state, new process
  const rec = p2.recoverJournal();
  assert.equal(rec.interrupted.length, 1);
  assert.equal(rec.replay.length, 0, 'economy never auto-replayed');
  assert.match(rec.digest, /interrupted/i);
});

// ── 5. Fair per-chat priority queues ────────────────────────────────
test('queue: owner lane jumps background, per-chat fairness holds', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 1,
    taskTimeoutMs: 5000 });
  const order = [];
  let release;
  const blocker = q.enqueue(() => new Promise(r => { release = r; }),
    'chatA', { lane: 'background' });
  const bg = q.enqueue(async () => order.push('bg'), 'chatB',
    { lane: 'background' });
  const own = q.enqueue(async () => order.push('owner'), 'chatC',
    { lane: 'owner' });
  const game = q.enqueue(async () => order.push('game'), 'chatD',
    { lane: 'game' });
  await new Promise(r => setTimeout(r, 20));
  release();
  await Promise.all([blocker, bg, own, game]);
  assert.deepEqual(order, ['owner', 'game', 'bg']);
  const s = q.laneStats();
  assert.ok(s.owner.sent >= 1 && s.background.sent >= 2);
});

test('queue: flood sheds named queue_full, never grows unbounded', async () => {
  const q = new SendQueue({ delay: () => 0, concurrency: 1,
    maxPending: 3, maxPerChat: 3, taskTimeoutMs: 5000 });
  let release;
  const first = q.enqueue(() => new Promise(r => { release = r; }), 'c1');
  const rest = [q.enqueue(async () => {}, 'c2'),
    q.enqueue(async () => {}, 'c3')];
  await assert.rejects(q.enqueue(async () => {}, 'c4'),
    e => e.code === 'queue_full');
  await new Promise(r => setTimeout(r, 20));
  release();
  await Promise.all([first, ...rest]);
});

// ── 6. Identity graph ───────────────────────────────────────────────
test('identity: strong-key merge only, pushname never merges people', () => {
  const db = { identity: {} };
  const lid = '555000111@lid', phone = '2348000000009@s.whatsapp.net';
  assert.equal(learnIdentityLink(db, lid, phone).linked, true);
  assert.equal(db.identity[lid], phone);
  // Conflict: same LID claimed by another phone — refuse, keep first.
  const other = '2348000000010@s.whatsapp.net';
  assert.equal(learnIdentityLink(db, lid, other).linked, false);
  assert.equal(db.identity[lid], phone);
  // Device suffix + junk shapes rejected.
  assert.equal(learnIdentityLink(db, '555000222:4@lid', phone).linked, true);
  assert.equal(learnIdentityLink(db, GROUP, phone).linked, false);
  assert.equal(learnIdentityLink(db, 'Name', phone).linked, false);
  // Pushname alone: same name, different ids stay different people.
  const a = resolvePerson(db, { id: USER, pushName: 'Stephanie' });
  const b = resolvePerson(db, { id: other, pushName: 'Stephanie' });
  assert.notEqual(a.canonical, b.canonical);
  assert.equal(a.strong, false);
  const merged = resolvePerson(db, { id: lid, altId: phone });
  assert.equal(merged.canonical, phone);
  assert.equal(merged.strong, true);
});

test('identity: display name never undefined/Player/JID', () => {
  for (const u of [null, {}, { name: 'Player' }, { name: 'undefined' },
    { name: USER }]) {
    const n = displayNameFor(u, USER);
    assert.ok(n && n !== 'Player' && !n.includes('@'), JSON.stringify(u));
  }
  assert.equal(displayNameFor({ name: 'Stephanie' }, USER), 'Stephanie');
});

// ── 7. Universal reply targeting ────────────────────────────────────
test('targeting: quoted author and typed number reach handlers', async () => {
  const p = new Peace({ owner: OWNER });
  const target = '2348000000007@s.whatsapp.net';
  // .tag by reply (quoted author), no mention.
  const r1 = await say(p, USER, '.tag hello there', { quotedFrom: target });
  assert.ok((r1.mentions || []).includes(target), r1.text);
  // .warn by typed number.
  const r2 = await say(p, OWNER, '.warn 2348000000007');
  assert.ok((r2.mentions || []).includes(target), r2.text);
  // .duel by reply.
  const r3 = await say(p, USER, '.duel', { quotedFrom: target });
  assert.match(r3.text, /DUEL|energy/i);
  // Junk word names nobody: rich usage, no action.
  const r4 = await say(p, OWNER, '.ban banana');
  assert.match(r4.text, /mention|reply|number/i);
  assert.ok(!r4.action && !(r4.actions || []).length);
  assert.ok(!(p.db.groups[GROUP]?.banned || []).length);
});

// ── 8. Button discipline ────────────────────────────────────────────
test('buttons: next-actions cap 3, errors carry no upsell doors', () => {
  const known = new Set(['wallet', 'daily', 'shop', 'menu', 'house',
    'profile', 'nextmove', 'today', 'world', 'raid']);
  const meta = new Map([...known].map(n => [n, { name: n }]));
  const r = decorateReply({ text: 'Done. Try .daily .shop .wallet .profile',
    buttons: [] }, { cmd: 'work', category: 'economy', known, meta });
  assert.ok(r.buttons.length <= 3, JSON.stringify(r.buttons));
  const err = decorateReply(
    { text: '⚠️ That source refused the request just now.',
      buttons: [{ label: '🔁 Try again', id: '.work' }] },
    { cmd: 'work', category: 'economy', known, meta });
  assert.ok(err.buttons.length <= 3);
  assert.ok(!err.buttons.some(b => /shop|daily|profile/i.test(b.label)),
    'no upsell on error: ' + JSON.stringify(err.buttons));
  const quiet = applyEmphasis({ text: 'x', buttons:
    ['.menu', '.house', '.wallet', '.daily'].map(id => ({ label: id, id })),
    choices: [] }, 'quiet');
  assert.equal(quiet.buttons.length, 2);
  const loud = applyEmphasis({ text: 'x', buttons:
    ['.menu', '.house', '.wallet', '.daily'].map(id => ({ label: id, id })),
    choices: [] }, 'galaxy');
  assert.ok(loud.buttons.length <= 3, 'emphasis cap 3');
});

// ── 9. Real error system ────────────────────────────────────────────
test('errors: named failure, cause, support code, scrubbed', () => {
  const f = classifyFailure(new Error('fetch failed ENOTFOUND x'));
  assert.equal(f.name, 'unreachable');
  const reg = new RetryRegistry(10);
  const r = errorReply({ cmdText: '.play Asake', from: USER, chat: GROUP,
    error: new Error('source returned 503 GROQ_API_KEY=sk-secretvalue123'),
    registry: reg });
  assert.match(r.text, /PX-[A-Z0-9]{6}/, 'support code');
  assert.ok(!/sk-secret|GROQ_API_KEY|503/.test(r.text), 'no leaks: ' + r.text);
  assert.ok(r.buttons.length <= 3);
  assert.match(r.buttons[0].id, /^\.retry PX-/);
});

test('errors: retry re-checks permission, single-use, owner-bound', async () => {
  const p = new Peace({ owner: OWNER });
  const code = p.retryRegistry.register(
    { text: '.anticall on', from: USER, chat: GROUP });
  // Non-owner retrying an owner command: gate re-checked, refused.
  const denied = await say(p, USER, `.retry ${code}`);
  assert.match(denied.text, /owner/i);
  assert.equal(!!p.db.settings.anticall, false);
  // Code consumed even on refusal; replay is honest, no action.
  const again = await say(p, USER, `.retry ${code}`);
  assert.match(again.text, /expired|used|unknown/i);
  // Another person cannot spend someone else's retry code.
  const code2 = p.retryRegistry.register(
    { text: '.daily', from: USER, chat: GROUP });
  const hijack = await say(p, OWNER, `.retry ${code2}`);
  assert.match(hijack.text, /not yours|belongs/i);
  const ok = await say(p, USER, `.retry ${code2}`);
  assert.ok(ok.text.length > 0);
});

// ── 10. Unified settings ────────────────────────────────────────────
test('settings: schema scopes, inheritance, owner keys never leak', () => {
  const db = { settings: { mode: 'public', autosticker: true },
    groups: { [GROUP]: { mode: 'self', anticall: true } },
    personalFocus: {} };
  // Group store poisoned with owner keys: ignored.
  assert.equal(resolveSetting(db, 'mode', { chat: GROUP }).value, 'public');
  assert.equal(resolveSetting(db, 'anticall', { chat: GROUP }).value,
    false);
  // Group autosticker inherits bot default until overridden.
  const inh = resolveSetting(db, 'autosticker', { chat: GROUP });
  assert.equal(inh.value, true); assert.equal(inh.source, 'owner');
  const set = setSetting(db, 'autosticker', false,
    { chat: GROUP, isGroup: true, isAdmin: true });
  assert.equal(set.ok, true);
  assert.equal(resolveSetting(db, 'autosticker', { chat: GROUP }).source,
    'group');
  // Group admin can never write owner-only settings.
  const leak = setSetting(db, 'mode', 'self',
    { chat: GROUP, isGroup: true, isAdmin: true, isOwner: false });
  assert.equal(leak.ok, false);
  assert.equal(db.settings.mode, 'public');
  // Mode validation.
  assert.equal(setSetting(db, 'antilink', 'banana',
    { chat: GROUP, isGroup: true, isAdmin: true }).ok, false);
  assert.equal(setSetting(db, 'antilink', 'kick',
    { chat: GROUP, isGroup: true, isAdmin: true }).ok, true);
  assert.ok(SETTINGS_SCHEMA.length >= 20);
});

test('settings: duplicate toggles migrate to canonical, idempotent', () => {
  const db = { settings: { autoSeen: true, readMessage: true },
    groups: {} };
  migrateSettings(db);
  assert.equal(db.settings.autoread, true);
  assert.equal(db.settings.autoSeen, undefined);
  assert.equal(db.settings.readMessage, undefined);
  migrateSettings(db); // idempotent
  assert.equal(db.settings.autoread, true);
});
