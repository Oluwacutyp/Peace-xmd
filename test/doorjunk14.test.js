// Next73 probe: novel world-store sub-object internals
// (next72 residual). Junk mission pay 1e12 completed/
// cancelled for a trillion wallet mint, junk library
// banana/swift x1e12 borrowed forever, junk bounty
// rendered undefined stones, junk treasury number
// rendered NaN, hunter hall Lv99/fund 1e12, league pool
// 1e12, heir camp 1e12, seq 1e12. Exact generated
// shapes survive, junk drops/clamps, real kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const boot = world => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk14-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify({ novelWorld: world,
    scopes: { arena: { users: {
      [OWN]: { name: 'Peace', wallet: 5000000, bank: 0,
        jianghu: { realm: 1, stage: 1, rep: 0, energy: 100,
          stones: 1000, blood: 50 } },
      [B]: { name: 'Bola', wallet: 5000 } } } } }));
  return new Peace({ file, owner: '2348065574087', rng: () => 0.5,
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)|1000000000000|1,000,000,000,000/);
const W = p => p.db.novelWorld;
const U = p => p.db.scopes.arena.users[OWN];

test('doorjunk14: junk mission/lot/bounty escrow never mints', async () => {
  const p = boot({ seq: 1e12,
    missions: [{ id: 7, title: 'Escort', pay: 1e12, poster: B,
      posterName: 'Bola', taker: OWN, at: Date.now() },
      { id: 8, title: 'Own', pay: 1e12, poster: OWN,
        posterName: 'Peace', taker: null, at: Date.now() },
      { id: 9, title: 42, pay: 'banana', poster: 'banana' }],
    lots: [{ id: 3, kind: 'banana', qty: 1e12, price: 1e12,
      seller: B, sellerName: 'Bola', bidder: OWN,
      bidderName: 'Peace', at: Date.now() },
      { id: 4, kind: 'cores', qty: 5, price: 1e12, seller: OWN,
        sellerName: 'Peace', bidder: B, bidderName: 'Bola',
        at: Date.now() }],
    bounties: [{ id: 1, poster: B, posterName: 'Bola', target: B,
      targetName: 'Bola', stones: 1e12, at: Date.now() }],
    library: {} });
  clean(await H(p, '.missionhall'));
  clean(await H(p, '.missionhall complete 7'));
  assert.ok(U(p).wallet <= 15000000, `wallet ${U(p).wallet}`);
  clean(await H(p, '.missionhall cancel 8'));
  assert.ok(U(p).wallet <= 25000000, `wallet ${U(p).wallet}`);
  clean(await H(p, '.auctionhouse'));
  clean(await H(p, '.auctionhouse close 4'));
  assert.ok(U(p).wallet <= 35000000, `wallet ${U(p).wallet}`);
  clean(await H(p, '.vendettaboard'));
  assert.ok(W(p).bounties[0].stones <= 1000000);
  assert.ok(W(p).seq <= 1000000, `seq ${W(p).seq}`);
  // Real mission/lot/bounty kept and settle at face value.
  const q = boot({ seq: 10,
    missions: [{ id: 7, title: 'Escort', pay: 50000, poster: B,
      posterName: 'Bola', taker: OWN, at: Date.now() }],
    lots: [{ id: 4, kind: 'cores', qty: 5, price: 100000,
      seller: OWN, sellerName: 'Peace', bidder: B,
      bidderName: 'Bola', at: Date.now() }],
    bounties: [{ id: 1, poster: B, posterName: 'Bola', target: B,
      targetName: 'Bola', stones: 500, at: Date.now() }],
    library: {} });
  assert.match((await H(q, '.missionhall complete 7')).text,
    /Escrow released ₦50,000/);
  assert.match((await H(q, '.vendettaboard')).text, /500 stones/);
  assert.equal(W(q).lots[0].price, 100000);
  assert.equal(W(q).seq, 10);
});

test('doorjunk14: junk library/treasury/budget drop or clamp', async () => {
  const p = boot({ seq: 1,
    library: { banana: 1e12, shadow: 1e12, fire: 2 },
    treasuries: { qinghe: 1e12, banana: { balance: 1e12, ledger: [] },
      bamboo: { balance: 1e12, ledger: ['ok', 42] } },
    budgets: { qinghe: 1e12,
      bamboo: { envelopes: { roads: 1e12, junk: 'banana' }, auditAt: 0 } },
    missions: [], lots: [] });
  clean(await H(p, '.manual library'));
  clean(await H(p, '.manual borrow shadow'));
  const w = W(p);
  assert.equal(w.library.banana, undefined);
  assert.ok(w.library.shadow <= 1000, `shadow ${w.library.shadow}`);
  assert.equal(w.library.fire, 2);
  clean(await H(p, '.treasury'));
  assert.equal(w.treasuries.banana, undefined);
  assert.ok(w.treasuries.qinghe.balance <= 10000000);
  assert.ok(w.treasuries.bamboo.balance <= 10000000);
  assert.deepEqual(w.treasuries.bamboo.ledger, ['ok']);
  assert.ok(w.budgets.bamboo.envelopes.roads <= 10000000);
  assert.equal(w.budgets.bamboo.envelopes.junk, undefined);
  // Real library/treasury kept.
  const q = boot({ seq: 1, library: { shadow: 2 },
    treasuries: { qinghe: { balance: 20000, ledger: ['tax'] } },
    missions: [], lots: [] });
  assert.match((await H(q, '.manual library')).text, /shadow ×2/);
  assert.equal(W(q).treasuries.qinghe.balance, 20000);
});

test('doorjunk14: junk hall/league/pool/camp/counters clamp', async () => {
  const p = boot({ seq: 1, missions: [], lots: [], library: {},
    hunterHall: { level: 99, fund: 1e12, contributions: 1e12,
      upgrades: { vault: 99, banana: 3 } },
    hunterGuild: { pts: 1e12, contractsDone: 1e12 },
    stableLeague: { entries: { banana: { name: 'X' },
      [B]: { name: 'Bola', mountName: 'M', division: 'D',
        entry: 1e12, at: Date.now() } }, pool: 1e12, season: 1e12 },
    underwritingPool: { balance: 1e12,
      contributors: { banana: 1e12, [B]: 1e12 },
      reinsurance: { by: 'banana', name: 'X', cover: 1e12 } },
    heirFactions: { true: { pts: 1e12, wins: 1e12 },
      rival: { pts: 30, wins: 2 }, banana: { pts: 1e12, wins: 1 } },
    worldQi: 1e12, tidesRepelled: 1e12, raidsCleared: 1e12,
    bossesSlain: 1e12, gateOpen: 'banana', firstAscendant: 42 });
  clean(await H(p, '.hunterhall'));
  clean(await H(p, '.stableleague'));
  clean(await H(p, '.heirfaction'));
  clean(await H(p, '.worldevo'));
  const w = W(p);
  assert.ok(w.hunterHall.level <= 5);
  assert.ok(w.hunterHall.fund <= 100000);
  assert.ok(w.hunterHall.contributions <= 100000);
  assert.ok((w.hunterHall.upgrades?.vault ?? 0) <= 3);
  assert.equal(w.hunterHall.upgrades?.banana, undefined);
  assert.ok(w.hunterGuild.pts <= 100000);
  assert.ok(w.stableLeague.pool <= 1000000);
  assert.ok(w.stableLeague.season <= 10000);
  assert.equal(w.stableLeague.entries.banana, undefined);
  assert.ok(w.underwritingPool.balance <= 1000000);
  assert.equal(w.underwritingPool.contributors.banana, undefined);
  assert.ok(w.underwritingPool.contributors[B] <= 1000000);
  assert.equal(w.underwritingPool.reinsurance, null);
  assert.ok(w.heirFactions.true.pts <= 100000);
  assert.equal(w.heirFactions.rival.pts, 30);
  assert.equal(w.heirFactions.banana, undefined);
  assert.ok(w.worldQi <= 100000);
  assert.ok(w.tidesRepelled <= 100000);
  assert.equal(w.gateOpen, false);
  assert.equal(w.firstAscendant, null);
  // Real hall/league/camp kept.
  const q = boot({ seq: 1, missions: [], lots: [], library: {},
    hunterHall: { level: 2, fund: 2500, contributions: 4,
      upgrades: { vault: 1 } },
    stableLeague: { entries: {}, pool: 400, season: 2 },
    heirFactions: { true: { pts: 30, wins: 1 },
      rival: { pts: 10, wins: 0 } }, worldQi: 700 });
  clean(await H(q, '.hunterhall'));
  assert.equal(W(q).hunterHall.level, 2);
  assert.equal(W(q).hunterHall.fund, 2500);
  assert.equal(W(q).stableLeague.pool, 400);
  assert.equal(W(q).heirFactions.true.pts, 30);
  assert.equal(W(q).worldQi, 700);
});
