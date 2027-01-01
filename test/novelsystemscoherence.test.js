import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';

// Generated novelsystems waves: ~2,835 of 3,049 commands delegate to
// compoundPrecedentCmd / compoundAuctionCmd + shared skim-pool,
// royalty, precedent and pool-auction helpers. Bogus sub-doors used
// to fall through to status, extra words on action doors acted,
// auction bids accepted parseInt junk, and corrupt counters/lists
// rendered junk or threw.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text, from = 'u@s.whatsapp.net', name = 'Peace') =>
  p.handle({ from, name, chat: 'g@g.us', text, isGroup: true });
const rich = p => { const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 100000; const n = ensureNovel(u);
  return { u, j, n }; };
const seedForging = async p => {
  await say(p, '.forgerymark'); await say(p, '.buybackmark');
  const w = p.db.novelWorld;
  w.forgeryAuctionRoyaltyPools.push(
    { holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 500 });
  w.buybackCompoundPrecedents.push(
    { holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 300 });
  return w;
};

test('bogus sub-doors named, nothing done (delegating families)', async () => {
  const p = mk(); const { j, n } = rich(p); await seedForging(p);
  for (const t of ['.forgerymark bogus', '.buybackmark bogus',
    '.panelglacis bogus', '.buybackcompoundauction bogus']) {
    const before = JSON.stringify([j.stones, n.fame,
      p.db.novelWorld.forgeryAuctionRoyaltyPools]);
    assert.match((await say(p, t)).text, /Unknown “bogus”/, t);
    assert.equal(JSON.stringify([j.stones, n.fame,
      p.db.novelWorld.forgeryAuctionRoyaltyPools]), before, t);
  }
});

test('extra words on compound/royalty/precedent doors refused; clean doors act', async () => {
  const p = mk(); const { j, n } = rich(p); const w = await seedForging(p);
  for (const t of ['.forgerymark compound extra', '.forgerymark royalty extra',
    '.forgerymark precedent bogus', '.forgerymark cite extra',
    '.buybackmark compound extra', '.buybackmark royalty extra']) {
    const before = JSON.stringify([j.stones, n.fame, w.forgeryAuctionRoyaltyPools,
      w.buybackCompoundPrecedents]);
    assert.match((await say(p, t)).text, /Extra|Unknown/, t);
    assert.equal(JSON.stringify([j.stones, n.fame, w.forgeryAuctionRoyaltyPools,
      w.buybackCompoundPrecedents]), before, t);
  }
  assert.match((await say(p, '.forgerymark compound')).text, /COMPOUNDING/);
  assert.match((await say(p, '.forgerymark royalty')).text, /collects 800 stones/);
  assert.equal(j.stones, 100800);
});

test('precedent cite clean flow still pays the holder royalty', async () => {
  const p = mk(); const { j } = rich(p); const w = await seedForging(p);
  assert.match((await say(p, '.forgerymark precedent cite')).text, /PRECEDENT CITED/);
  assert.ok(j.stones < 100000);
  assert.ok(w.buybackCompoundPrecedents.at(-1).royaltyPool > 300);
});

test('pool auction: junk/extra refused, clean open/bid/close acts', async () => {
  const p = mk(); const { j } = rich(p); await seedForging(p);
  const v = p.user('v@s.whatsapp.net', 'Rival'); ensureJ(v).stones = 100000;
  assert.match((await say(p, '.buybackmark auction bogus')).text, /Unknown “bogus”/);
  assert.match((await say(p, '.buybackmark auction open extra')).text, /Extra/);
  assert.match((await say(p, '.buybackmark auction open')).text, /AUCTION OPEN/);
  assert.match((await say(p, '.buybackmark auction bid 10junk',
    'v@s.whatsapp.net', 'Rival')).text, /Usage: \.buybackmark auction bid/);
  assert.equal(ensureJ(v).stones, 100000);
  assert.match((await say(p, '.buybackmark auction bid 50 extra',
    'v@s.whatsapp.net', 'Rival')).text, /Extra/);
  assert.equal(ensureJ(v).stones, 100000);
  assert.match((await say(p, '.buybackmark auction bid 50',
    'v@s.whatsapp.net', 'Rival')).text, /bids 50 stones/);
  assert.match((await say(p, '.buybackmark auction close extra')).text, /Extra/);
  assert.match((await say(p, '.buybackmark auction close')).text, /AUCTION CLOSED/);
  assert.ok(j.stones > 100000);
});

test('individual bid-family action doors strict via shared helpers', async () => {
  const p = mk(); const { j } = rich(p);
  await say(p, '.yieldbid');
  const w = p.db.novelWorld;
  w.yieldAuctionRoyaltyPools.push(
    { holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 200 });
  for (const t of ['.yieldbid compound extra', '.yieldbid royalty extra',
    '.yieldbid auction open extra', '.yieldbid auction bogus']) {
    const before = JSON.stringify([j.stones, w.yieldAuctionRoyaltyPools]);
    assert.match((await say(p, t)).text, /Extra|Unknown/, t);
    assert.equal(JSON.stringify([j.stones, w.yieldAuctionRoyaltyPools]), before, t);
  }
  assert.match((await say(p, '.yieldbid compound')).text, /COMPOUNDING/);
});

test('corrupt counters/lists sanitized, never throws or renders junk', async () => {
  const p = mk(); const { n } = rich(p); const w = await seedForging(p);
  n.forgeryAuctionCompounds = 'z'; n.forgeryAuctionRoyalties = NaN;
  n.buybackCompoundPrecedents = -5; n.fame = 'rich';
  w.forgeryAuctionRoyaltyPools = [null, 'x',
    { holder: 'u@s.whatsapp.net', holderName: {}, royaltyPool: 'rich' },
    { holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 40 }];
  w.buybackCompoundPrecedents = 'junk';
  w.chronicle2 = 'junk';
  const status = (await say(p, '.forgerymark')).text;
  assert.doesNotMatch(status, /NaN|undefined|\[object|rich|compounded by you z/);
  assert.match((await say(p, '.forgerymark compound')).text, /COMPOUNDING|already compounds/);
  assert.match((await say(p, '.forgerymark royalty')).text, /collects 40 stones/);
  assert.ok(Number.isFinite(n.fame));
});

test('bare doors still status', async () => {
  const p = mk(); rich(p);
  assert.match((await say(p, '.forgerymark')).text, /FORGERY-AUCTION COMPOUNDING/);
  assert.match((await say(p, '.buybackmark')).text, /BUYBACK-COMPOUND-AUCTION ROYALTIES/);
  assert.match((await say(p, '.panelglacis')).text, /PRECEDENTS/);
});
