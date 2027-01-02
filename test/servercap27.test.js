import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, patentActive } from '../src/novelsystems.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const THIRD = '2348444444444@s.whatsapp.net';
const FOURTH = '2348555555555@s.whatsapp.net';
const GROUP = 'g@g.us';
const DAY = 864e5;
const mk = () => new Peace({ rng: () => 0.99, owner: OWNER });
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: GROUP, text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });
const as = (p, jid, text, extra = {}) => say(p, text, { from: jid, name: 'X', ...extra });
const dbOf = p => p.withChatScope(GROUP, true, () => p.db);
const rich = (p, id) => {
  const u = p.withChatScope(GROUP, true, () => p.user(id));
  u.wallet = 5000000; u.bank = 0; u.created = Date.now() - 60 * DAY;
  const j = ensureJ(u); j.energy = 1000; j.stones = 500; j.mats.herbs = 200;
  ensureNovel(u).beastCrystals = 50;
  return u;
};
const botRec = p => Object.values(p.db.scopes || {}).map(s => s.users?.[BOT]).find(Boolean);

test('corrupt patent tail never taxes, licenses, or blocks forever', async () => {
  const now = Date.now();
  for (const expiresAt of [undefined, 0, NaN, Infinity, '9999999999999', now + 3650 * DAY])
    assert.equal(patentActive({ expiresAt }, now), false, String(expiresAt));
  assert.equal(patentActive({ expiresAt: now + 30 * DAY }, now), true, 'legit term live');
  const p = mk(); const a = rich(p, SELF); const b = rich(p, OTHER);
  const db = dbOf(p);
  db.novelWorld = { patents: { 'jade formula': { name: 'Jade Formula', owner: SELF,
    ownerName: 'Bob', royalties: 0, at: now, expiresAt: Infinity } } };
  const aStones = ensureJ(a).stones, bStones = ensureJ(b).stones;
  const brewed = await as(p, OTHER, '.antidote brew cleardew');
  assert.doesNotMatch(brewed.text, /royalty/i, 'corrupt patent draws no royalty');
  assert.equal(ensureJ(a).stones, aStones, 'holder not paid under corrupt tail');
  assert.equal(ensureJ(b).stones, bStones - 20, 'brewer pays recipe only');
  const lic = await as(p, OTHER, '.poisonpatent license Jade Formula');
  assert.match(lic.text, /expired|public/i);
  assert.doesNotMatch(lic.text, /Invalid Date/);
  assert.equal(ensureJ(b).stones, bStones - 20, 'no license sold under corrupt tail');
  const renewed = await say(p, '.patentterm renew Jade Formula');
  assert.match(renewed.text, /PATENT RENEWED/);
  assert.doesNotMatch(renewed.text, /Invalid Date|Infinity/);
  const patent = db.novelWorld.patents['jade formula'];
  assert.ok(Number.isFinite(patent.expiresAt) && patent.expiresAt > Date.now()
    && patent.expiresAt <= Date.now() + 61 * DAY, 'renewal lands a bounded live term');
  assert.ok(patentActive(patent));
  assert.equal(ensureJ(a).stones, aStones - 60, 'renewal paid once');
});

test('stale/corrupt tourney escrow refunds people once, never Peace, then reopens', async () => {
  const p = mk(); const a = rich(p, SELF); const b = rich(p, OTHER);
  const db = dbOf(p);
  db.tourney = { state: 'open', entry: 100000, host: SELF, at: Date.now() - 8 * DAY,
    champion: null, entrants: [
      { jid: SELF, name: 'Bob', power: 50 }, { jid: OTHER, name: 'X', power: 40 },
      { jid: BOT, name: 'Peace', power: 999 }, { jid: SELF, name: 'Bob', power: 50 }] };
  const view = await say(p, '.tourney');
  assert.doesNotMatch(view.text, /Infinity/);
  assert.notEqual(db.tourney.state, 'open', 'stale tourney no longer locks escrow');
  assert.equal(a.wallet, 5100000, 'host refunded exactly once despite duplicate row');
  assert.equal(b.wallet, 5100000, 'entrant refunded');
  assert.equal(botRec(p), undefined, 'Peace never refunded/seeded');
  assert.match((await say(p, '.tourney open 10000')).text, /TOURNAMENT OPEN/);
  assert.equal(a.wallet, 5090000, 'fresh tourney escrows normally');
});

test('corrupt tourney shape never crashes, overwrites escrow, or crowns Peace', async () => {
  const p = mk(); rich(p, SELF); rich(p, OTHER); rich(p, THIRD); rich(p, FOURTH);
  const db = dbOf(p);
  db.tourney = { state: 'open', entry: 100000, host: SELF, at: Date.now(),
    champion: null, entrants: [
      { jid: SELF, name: 'Bob', power: 50 }, { jid: OTHER, name: 'X', power: 40 },
      { jid: THIRD, name: 'Y', power: 30 }, { jid: BOT, name: 'Peace', power: Infinity }] };
  const started = await say(p, '.tourney start');
  assert.match(started.text, /4\+|needs/i, 'Peace row does not fill the bracket');
  assert.equal(db.tourney.state, 'open', 'no settlement with Peace in bracket');
  assert.equal(botRec(p), undefined, 'Peace never paid/seeded');
  await as(p, FOURTH, '.tourney enter');
  const settled = await say(p, '.tourney start');
  assert.match(settled.text, /Champion/i);
  assert.doesNotMatch(settled.text, /Infinity|NaN/);
  assert.equal(db.tourney.state, 'settled');
  assert.notEqual(db.tourney.champion, 'Peace');
  assert.equal(botRec(p), undefined);
  // Corrupt shape: entrants not an array, unknown state — no crash, no overwrite-loss.
  const q = mk(); const qa = rich(q, SELF); const qdb = dbOf(q);
  qdb.tourney = { state: 'running', entry: '100000', host: SELF, at: Date.now(),
    entrants: 'x', champion: null };
  const qview = await say(q, '.tourney');
  assert.doesNotMatch(qview.text, /Infinity|NaN/);
  assert.notEqual(qdb.tourney.state, 'running', 'corrupt state retired, not overwritten blind');
  assert.equal(qa.wallet, 5000000, 'string entry refunds nothing, never mints');
  assert.match((await say(q, '.tourney open 10000')).text, /TOURNAMENT OPEN/);
});
