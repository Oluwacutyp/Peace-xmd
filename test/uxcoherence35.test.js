import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const GROUP = 'g@g.us';
const mk = () => new Peace({ rng: () => 0.99, owner: OWNER });
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: GROUP, text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });
const as = (p, jid, text, extra = {}) => say(p, text, { from: jid, name: 'X', ...extra });
const usr = (p, id) => p.withChatScope(GROUP, true, () => p.db.users[id]);
const rich = (p, id) => {
  const u = p.withChatScope(GROUP, true, () => p.user(id));
  u.wallet = 5000000; u.bank = 0; u.created = Date.now() - 60 * 864e5;
  return u;
};
const dbOf = p => p.withChatScope(GROUP, true, () => p.db);
const botRec = p => Object.values(p.db.scopes || {}).map(s => s.users?.[BOT]).find(Boolean);

test('race/arena @bot: Peace never escrows an unanswerable challenge', async () => {
  const p = mk(); const a = rich(p, SELF); rich(p, OTHER); a.cars = { benz: 1 };
  const race = await say(p, '.vehicle race @b 100000', { mentions: [BOT] });
  assert.match(race.text, /Peace/i); assert.match(race.text, /nothing|never|not/i);
  assert.equal(a.wallet, 5000000, 'no race escrow to Peace');
  assert.equal(Object.values(dbOf(p).vehicleRaces || {}).filter(r => r.state === 'open').length, 0);
  const arena = await say(p, '.arena challenge @b 100000', { mentions: [BOT] });
  assert.match(arena.text, /Peace/i); assert.match(arena.text, /nothing|never|not/i);
  assert.equal(a.wallet, 5000000, 'no arena escrow to Peace');
  assert.equal(Object.values(dbOf(p).arenaChallenges || {}).filter(r => r.state === 'open').length, 0);
  assert.equal(botRec(p), undefined, 'no seeded bot wallet');
  // Doors kept: a person can still be challenged.
  assert.match((await say(p, '.vehicle race @o 100000', { mentions: [OTHER] })).text, /RACE CHALLENGE/i);
  assert.equal(a.wallet, 4900000);
});

test('corrupt escrow expiry never locks race/arena money forever', async () => {
  const p = mk(); const a = rich(p, SELF); rich(p, OTHER); a.cars = { benz: 1 };
  const db = dbOf(p);
  db.vehicleRaces = { r1: { id: 'r1', from: SELF, to: OTHER, wager: 100000,
    state: 'open', at: Date.now(), expiresAt: Infinity } };
  db.arenaChallenges = { a1: { id: 'a1', from: SELF, to: OTHER, wager: 50000,
    state: 'open', at: Date.now(), expiresAt: '9999999999999', spectators: [] } };
  const view = await say(p, '.vehicle');
  assert.doesNotMatch(view.text, /Infinity/);
  assert.equal(db.vehicleRaces.r1.state, 'expired', 'corrupt race expiry refunds');
  assert.equal(a.wallet, 5100000, 'race wager back');
  const status = await say(p, '.arena');
  assert.doesNotMatch(status.text, /Infinity/);
  assert.equal(db.arenaChallenges.a1.state, 'expired', 'string arena expiry refunds');
  assert.equal(a.wallet, 5150000, 'arena wager back');
  // Unblocked: fresh challenges to a person work again.
  assert.match((await say(p, '.arena challenge @o 10000', { mentions: [OTHER] })).text, /ARENA CHALLENGE/i);
});

test('corrupt escrow wager/legacy Peace row never mints or pays Peace', async () => {
  const p = mk(); const a = rich(p, SELF); const b = rich(p, OTHER); a.cars = { benz: 1 }; b.cars = { camry: 1 };
  const db = dbOf(p);
  db.vehicleRaces = { r1: { id: 'r1', from: SELF, to: OTHER, wager: Infinity,
    state: 'open', at: Date.now(), expiresAt: Date.now() - 1 } };
  db.arenaChallenges = { a1: { id: 'a1', from: BOT, to: SELF, wager: '100000',
    state: 'open', at: Date.now(), expiresAt: Date.now() + 3600e3, spectators: [] } };
  await say(p, '.vehicle');
  assert.equal(db.vehicleRaces.r1.state, 'expired');
  assert.equal(a.wallet, 5000000, 'Infinity wager refunds nothing, never mints');
  const acc = await say(p, '.arena accept');
  assert.match(acc.text, /expired|no open|nothing/i);
  assert.equal(a.wallet, 5000000, 'legacy Peace challenge takes no matching wager');
  assert.equal(botRec(p), undefined, 'Peace never paid/seeded');
  assert.notEqual(db.arenaChallenges.a1.state, 'open');
});
