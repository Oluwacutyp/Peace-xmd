// Next62 probe: top stores beyond the ??= family next61 left
// internal'd forever. onboardKits/poolBags/escrowLocks/
// rankSeasons/strikes persisted as a bare string threw "Cannot
// create property ... on string" at their doors (starter kit,
// .hangman/truth/dare draws, escrow move, .leaderboard freeze,
// career strike); junk pool records threw on draw; a junk season
// month froze as banana-spread and junk rows threw on snapshot;
// a strike stamped years out paid the +15% wage bonus forever.
// One plain reader per store: junk resets/drops, real kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
import { claimKit, kitClaimed } from '../src/discovery.js';
import { drawFromPool } from '../src/gamepools.js';
import { escrowMove } from '../src/realms.js';
import { freezeSeasonSnapshot, snapshotText } from '../src/coherence.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seed = { scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000 },
  [B]: { name: 'Bola', wallet: 5000 } } } } };
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk3-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text, from = OWN) => p.handle({
  from, name: 'Peace', chat: from, text, mentions: [] });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);
const month = new Date().toISOString().slice(0, 7);

test('doorjunk3: kit/pool stores junk never throw, real kept', async () => {
  let p = boot({ ...seed, onboardKits: 'banana', poolBags: 'banana' });
  const u = { wallet: 100 };
  assert.equal(claimKit(p.db, u, OWN).ok, true);
  assert.equal(u.wallet, 50100);
  assert.equal(claimKit(p.db, u, OWN).already, true);
  assert.ok(['a', 'b', 'c'].includes(
    drawFromPool({ db: p.db, rng: () => 0.5 }, 'k', ['a', 'b', 'c'])));
  const r = await H(p, '.hangman'); noInternal(r);
  // Junk records/values: kit not claimed by junk, draw still answers.
  p = boot({ ...seed,
    onboardKits: { [OWN]: 'banana', [B]: Date.now() },
    poolBags: { k: 'banana', j: { order: 'banana', last: -1 },
      i: { order: [-5, 'x', 99, 1.5], last: 'banana' },
      h: { order: [2, 0], last: 1 } } });
  assert.equal(kitClaimed(p.db, OWN), false);
  assert.equal(kitClaimed(p.db, B), true);
  for (const key of ['k', 'j', 'i'])
    assert.ok(['a', 'b', 'c'].includes(
      drawFromPool({ db: p.db, rng: () => 0.5 }, key, ['a', 'b', 'c'])), key);
  assert.equal(drawFromPool({ db: p.db, rng: () => 0.5 }, 'h',
    ['a', 'b', 'c']), 'c');
  // Direct adapter doors guard their own roots too.
  assert.equal(claimKit({ onboardKits: 'banana' }, { wallet: 0 }, OWN).ok, true);
  assert.ok(drawFromPool({ db: { poolBags: 'banana' }, rng: () => 0.5 },
    'k', ['a', 'b']));
});

test('doorjunk3: escrow/rank stores junk never throw or freeze junk', async () => {
  let p = boot({ ...seed, escrowLocks: 'banana', rankSeasons: 'banana' });
  p.db.scopes.other = { users: {} };
  assert.equal(escrowMove(p.db, 'arena', 'other', B, { wallet: 5000 }).ok, true);
  assert.ok(p.db.scopes.other.users[B]);
  const snap = freezeSeasonSnapshot(p.db,
    [{ rank: 1, id: OWN, name: 'Peace', worth: 100 }]);
  assert.equal(snap.fresh, true);
  assert.equal(snap.rows[0].name, 'Peace');
  const r = await H(p, '.leaderboard'); noInternal(r);
  // Junk month/rows: refreeze real, snapshot never throws.
  p = boot({ ...seed, rankSeasons: { [month]: 'banana' } });
  assert.equal(freezeSeasonSnapshot(p.db,
    [{ rank: 1, id: OWN, name: 'Peace', worth: 100 }]).fresh, true);
  p = boot({ ...seed, rankSeasons: { [month]:
    { month, rows: 'banana' } } });
  assert.match(snapshotText(p.db, month, n => `N${n}`),
    /none frozen yet/);
  assert.equal(freezeSeasonSnapshot(p.db,
    [{ rank: 1, id: OWN, name: 'Peace', worth: 100 }]).rows[0].worth, 100);
  // Real frozen receipt kept, never rewritten.
  p = boot({ ...seed, rankSeasons: { [month]: { month,
    frozenAt: Date.now(), rows: [{ rank: 1, id: B, name: 'Bola',
      worth: 5000 }] } } });
  const kept = freezeSeasonSnapshot(p.db,
    [{ rank: 1, id: OWN, name: 'Peace', worth: 999 }]);
  assert.equal(kept.fresh, false);
  assert.equal(kept.rows[0].name, 'Bola');
  assert.match(snapshotText(p.db, month, n => `N${n}`), /Bola/);
  // Direct doors guard roots.
  assert.equal(escrowMove({ escrowLocks: 'banana',
    scopes: { arena: { users: { [B]: { wallet: 1 } } },
      other: { users: {} } } }, 'arena', 'other', B,
    { wallet: 1 }).ok, true);
  assert.equal(freezeSeasonSnapshot({ rankSeasons: 'banana' },
    [{ rank: 1, id: OWN, name: 'Peace', worth: 1 }]).fresh, true);
});

test('doorjunk3: strike store junk never internal or immortal', async () => {
  let p = boot({ ...seed, strikes: 'banana' });
  assert.deepEqual(p.db.strikes, {});
  p = boot({ ...seed, strikes: {
    'okada:yaba': { count: 99, until: Date.now() + 10 * 365 * 864e5,
      strikers: [OWN, B, 'x@y'] },
    'pos:yaba': 'banana',
    'tailor:yaba': { count: 3, until: Date.now() + 3600e3,
      strikers: [OWN, B, OWN, 42] },
    'old:yaba': { count: 3, until: Date.now() - 1000,
      strikers: [OWN, B, 'x@y'] } } });
  assert.equal(p.db.strikes['okada:yaba'], undefined);
  assert.equal(p.db.strikes['pos:yaba'], undefined);
  assert.equal(p.db.strikes['old:yaba'], undefined);
  assert.deepEqual(p.db.strikes['tailor:yaba'].strikers, [OWN, B]);
  assert.equal(p.db.strikes['tailor:yaba'].count, 2);
  const r = await H(p, '.ping'); noInternal(r);
});
