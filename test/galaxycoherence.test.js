import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { freezeSeasonSnapshot, snapshotText, firstForbesOf, claimFirstForbes } from '../src/coherence.js';

const fmt = n => `₦${Number(n).toLocaleString('en-NG')}`;

test('season snapshot is realm-scoped: group receipt never leaks Arena names/worth', () => {
  const db = { scopes: { arena: { users: {} }, 'group:g1': { users: {} } } };
  freezeSeasonSnapshot(db, [{ id: 'a', name: 'ArenaAda', worth: 900000, rank: 1 }], Date.UTC(2027, 0, 15), 'arena');
  const g = freezeSeasonSnapshot(db, [{ id: 'b', name: 'GroupBola', worth: 5000, rank: 1 }], Date.UTC(2027, 0, 16), 'group:g1');
  assert.equal(g.fresh, true, 'group first view must freeze its own receipt, not reuse Arena');
  assert.match(snapshotText(db, '2027-01', fmt, 'group:g1'), /GroupBola/);
  assert.doesNotMatch(snapshotText(db, '2027-01', fmt, 'group:g1'), /ArenaAda|900,000/);
  assert.match(snapshotText(db, '2027-01', fmt, 'arena'), /ArenaAda/);
  // legacy arena store shape preserved
  assert.equal(db.rankSeasons['2027-01'].rows[0].name, 'ArenaAda');
});

test('First Crown is realm-scoped: isolated whale cannot claim Arena crown', () => {
  const db = { scopes: { arena: { users: {} }, 'group:g1': { users: {} } } };
  assert.equal(claimFirstForbes(db, 'group:g1', 'whale'), true);
  assert.equal(firstForbesOf(db, 'arena'), undefined);
  assert.equal(claimFirstForbes(db, 'arena', 'ada'), true);
  assert.equal(claimFirstForbes(db, 'arena', 'bola'), false);
  assert.equal(firstForbesOf(db, 'group:g1'), 'whale');
  assert.equal(db.firstForbes, 'ada', 'legacy arena field preserved');
});

test('engine wires scope + realm label into leaderboard/Forbes', () => {
  const src = fs.readFileSync(new URL('../src/engine.js', import.meta.url), 'utf8');
  assert.match(src, /freezeSeasonSnapshot\(this\.db, ranked0, Date\.now\(\), this\.currentScope\(\)\)/);
  assert.match(src, /snapshotText\(this\.db, month, fmt, this\.currentScope\(\)\)/);
  assert.match(src, /Realm: \$\{realmName\(this\.db, this\.currentScope\(\), chat\)\}/);
  assert.doesNotMatch(src, /this\.db\.firstForbes = /);
});
