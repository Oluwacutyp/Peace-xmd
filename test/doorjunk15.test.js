// Next74 probe: gang/tourney/support store internals
// (next73 residual). Junk gang treasury/personal vault
// 1e12 withdrew as wallet mint, wins/rep/turrets 1e12
// rendered, junk tourney entry 1e12 refunded/paid as
// trillion pot, junk support ticket text internal'd
// .tickets. Exact generated shapes survive, junk
// drops/clamps, real kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const C = '2349000000002@s.whatsapp.net';
const D = '2349000000003@s.whatsapp.net';
const boot = extra => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk15-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify({
    scopes: { arena: { users: {
      [OWN]: { name: 'Peace', wallet: 5000000, bank: 0 },
      [B]: { name: 'Bola', wallet: 5000 },
      [C]: { name: 'Chidi', wallet: 5000 },
      [D]: { name: 'Dara', wallet: 5000 } } } },
    ...extra }));
  return new Peace({ file, owner: '2348065574087', rng: () => 0.5,
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)|1000000000000|1,000,000,000,000/);
const U = p => p.db.scopes.arena.users[OWN];

test('doorjunk15: junk gang treasury/vault never mints', async () => {
  const p = boot({ gangs: { alpha: { id: 'alpha', name: 'Alpha',
    leader: OWN, members: [OWN, B], treasury: 1e12, wins: 1e12,
    losses: 1e12, rep: 1e12, territoryPts: 1e12, turrets: 1e12,
    armory: 1e12, fortressTier: 99,
    personalVaults: { [OWN]: 1e12, banana: 1e12 },
    ranks: { [OWN]: 'boss', banana: 'boss' },
    log: [{ at: 'banana', type: 42 }], created: Date.now() } } });
  clean(await H(p, '.gang info'));
  clean(await H(p, '.clan'));
  clean(await H(p, '.clan vault withdraw 100000000000'));
  assert.ok(U(p).wallet <= 105000000, `wallet ${U(p).wallet}`);
  clean(await H(p, '.clan withdraw 100000000000'));
  assert.ok(U(p).wallet <= 205000000, `wallet ${U(p).wallet}`);
  const g = p.db.gangs.alpha;
  assert.ok(g.treasury <= 100000000, `treasury ${g.treasury}`);
  assert.ok(g.personalVaults[OWN] <= 100000000);
  assert.equal(g.personalVaults.banana, undefined);
  assert.equal(g.ranks.banana, undefined);
  assert.ok(g.wins <= 100000 && g.rep <= 100000 &&
    g.turrets <= 20000 && g.armory <= 20000);
  // Real gang kept and withdraws at face value.
  const q = boot({ gangs: { alpha: { id: 'alpha', name: 'Alpha',
    leader: OWN, members: [OWN, B], treasury: 5000000, wins: 3,
    losses: 1, rep: 20, territoryPts: 40, turrets: 400, armory: 200,
    fortressTier: 2, personalVaults: { [OWN]: 250000 },
    ranks: { [OWN]: 'boss', [B]: 'operative' },
    created: Date.now() } } });
  assert.match((await H(q, '.gang info')).text, /3W\/1L/);
  assert.match((await H(q, '.clan vault withdraw 50000')).text,
    /Withdrew ₦50,000/);
  assert.equal(q.db.gangs.alpha.treasury, 5000000);
  assert.equal(q.db.gangs.alpha.personalVaults[OWN], 200000);
});

test('doorjunk15: junk tourney entry never refunds/pays trillion', async () => {
  const stale = boot({ tourney: { state: 'open', entry: 1e12,
    host: OWN, at: Date.now() - 30 * 864e5,
    entrants: [{ jid: OWN, name: 'Peace', power: 10 },
      { jid: B, name: 'Bola', power: 10 }], champion: null } });
  clean(await H(stale, '.tourney'));
  assert.ok(U(stale).wallet <= 15000000, `wallet ${U(stale).wallet}`);
  assert.ok(stale.db.tourney.entry <= 10000000);
  const live = boot({ tourney: { state: 'open', entry: 1e12,
    host: OWN, at: Date.now(),
    entrants: [OWN, B, C, D].map((jid, i) =>
      ({ jid, name: 'F' + i, power: 100 - i })), champion: null } });
  clean(await H(live, '.tourney'));
  clean(await H(live, '.tourney start'));
  assert.ok(U(live).wallet <= 45000000, `wallet ${U(live).wallet}`);
  // Real tourney kept: entry 100k settles pot at face value.
  const q = boot({ tourney: { state: 'open', entry: 100000,
    host: OWN, at: Date.now(),
    entrants: [OWN, B, C, D].map((jid, i) =>
      ({ jid, name: 'F' + i, power: 100 - i })), champion: null } });
  const r = await H(q, '.tourney start');
  assert.match(r.text, /pot ₦400,000/);
  assert.equal(q.db.tourney.entry, 100000);
});

test('doorjunk15: junk support queue never internals', async () => {
  const p = boot({ supportQueue: [
    { id: 1e12, status: 'open', intent: 'support_bug', grade: 42,
      text: 42, from: B, at: Date.now() },
    { id: 'banana', status: 'open', text: null },
    { id: 7, status: 'banana', intent: 'banana', grade: 'P2',
      text: 'real report', from: B, at: Date.now() },
    { id: 7, status: 'open', intent: 'support', grade: 'P3',
      text: 'dupe', from: B, at: Date.now() }],
    ticketSeq: 1e12 });
  clean(await H(p, '.tickets'));
  clean(await H(p, '.ticket 7'));
  assert.ok(p.db.supportQueue.every(t =>
    Number.isInteger(t.id) && t.id >= 1 && t.id <= 1000000 &&
    typeof t.text === 'string' && typeof t.grade === 'string'));
  assert.equal(new Set(p.db.supportQueue.map(t => t.id)).size,
    p.db.supportQueue.length);
  assert.ok(!p.db.ticketSeq || p.db.ticketSeq <= 1000000,
    `seq ${p.db.ticketSeq}`);
  // Real ticket kept.
  const q = boot({ supportQueue: [{ id: 7, status: 'open',
    intent: 'support_bug', grade: 'P2', text: 'real report',
    from: B, at: Date.now() }], ticketSeq: 7 });
  assert.match((await H(q, '.tickets')).text, /#7 Bug report · P2/);
  assert.match((await H(q, '.ticket 7')).text, /real report/);
});
