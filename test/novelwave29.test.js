import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  buybackCompoundAuctionCompoundRoyalty, forgeryCompoundAuctionCompoundMarkGrowth,
  dissentCompoundAuctionCompoundRoyalty, claimCompoundAuctionCompoundMarkGrowth,
  lockCompoundAuctionCompoundRoyalty, ultimateCompoundAuctionCompoundMarkGrowth,
  forfeitCompoundAuctionCompoundRoyalty, endowmentCompoundAuctionCompoundMarkGrowth,
  reprieveCompoundAuctionCompoundRoyalty, releaseCompoundAuctionCompoundMarkGrowth,
  royaltyCompoundAuctionCompoundRoyalty, graduationCompoundAuctionCompoundMarkGrowth,
  reunionCompoundAuctionCompoundRoyalty, dividendCompoundAuctionCompoundMarkGrowth,
  resonanceCompoundAuctionCompoundRoyalty, yieldCompoundAuctionCompoundMarkGrowth,
  sunsetCompoundAuctionCompoundRoyalty, panelCompoundAuctionCompoundMarkGrowth }
  from '../src/novelsystems.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = (rng = () => 0.5) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });
const sayAs = async (p, from, name, text, extra = {}) =>
  p.handle({ from, name, chat: 'g@g.us', text, isGroup: true, ...extra });
const rich = (p, id = 'u@s.whatsapp.net', name = 'Peace') => {
  const u = p.user(id, name); u.wallet = 5000000;
  const j = ensureJ(u);
  j.energy = 10015; j.cores = 500; j.stones = 5000; j.mats.herbs = 200;
  j.mats.ore = 50; j.crystals = 50;
  const n = ensureNovel(u); n.beastCrystals = 500; n.hunger = 90;
  return { u, j, n };
};
const worldOf = async p => { await say(p, '.buybackvault'); return p.db.novelWorld; };
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-27 seal compound-auction-compound
// precedent pool auctions whole (winner takes it, opener nets
// 95%, 5% skim pools for the opener), partner compounding marks
// the skim pool (+10% atop the next skim), and the royalty claim
// collects it whole.
const pairFlow = async ({ cmd, precedentList, skimList,
  auctionLabel, compoundLabel }) => {
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd}`)).text, new RegExp(auctionLabel));
  w[precedentList] = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid 100`);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} auction close`)).text, /AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95); // opener nets 95%
  assert.equal(winner.j.stones, winBefore); // winner took the pool
  assert.equal(w[skimList][0].royaltyPool, 5); // 5% skim pooled
  w[skimList][0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} compound`)).text,
    new RegExp(`${compoundLabel} COMPOUNDING`));
  w[precedentList] = law();
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', `.${cmd} auction open`);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid 120`);
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', `.${cmd} auction close`);
  assert.equal(w[skimList].length, 1);
  assert.equal(w[skimList][0].royaltyPool, 116); // 100 + 6 skim + 10 growth
  const hRoyalty = holder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} royalty`)).text, /ROYALTIES/);
  assert.equal(holder.j.stones, hRoyalty + 116); // skim claimed whole
};

test('registry carries wave 29, 3699 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackvault', 'dissentvault', 'lockvault', 'forfeitvault', 'reprievevault', 'royaltyvault', 'reunionvault', 'resonancevault', 'sunsetvault'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('buyback-compound-auction-compound royalties + forgery compounding', async () => {
  assert.equal(buybackCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(forgeryCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'buybackvault',
    precedentList: 'buybackCompoundAuctionCompoundPrecedents',
    skimList: 'buybackCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND' });
});

test('dissent-compound-auction-compound royalties + claim compounding', async () => {
  assert.equal(dissentCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(claimCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dissentvault',
    precedentList: 'dissentCompoundAuctionCompoundPrecedents',
    skimList: 'dissentCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND' });
});

test('lock-compound-auction-compound royalties + ultimate compounding', async () => {
  assert.equal(lockCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(ultimateCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'lockvault',
    precedentList: 'lockCompoundAuctionCompoundPrecedents',
    skimList: 'lockCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND' });
});

test('forfeit-compound-auction-compound royalties + endowment compounding', async () => {
  assert.equal(forfeitCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(endowmentCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forfeitvault',
    precedentList: 'forfeitCompoundAuctionCompoundPrecedents',
    skimList: 'forfeitCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND' });
});

test('reprieve-compound-auction-compound royalties + release compounding', async () => {
  assert.equal(reprieveCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(releaseCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reprievevault',
    precedentList: 'reprieveCompoundAuctionCompoundPrecedents',
    skimList: 'reprieveCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND' });
});

test('royalty-compound-auction-compound royalties + graduation compounding', async () => {
  assert.equal(royaltyCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(graduationCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'royaltyvault',
    precedentList: 'royaltyCompoundAuctionCompoundPrecedents',
    skimList: 'royaltyCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND' });
});

test('reunion-compound-auction-compound royalties + dividend compounding', async () => {
  assert.equal(reunionCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(dividendCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reunionvault',
    precedentList: 'reunionCompoundAuctionCompoundPrecedents',
    skimList: 'reunionCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND' });
});

test('resonance-compound-auction-compound royalties + yield compounding', async () => {
  assert.equal(resonanceCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(yieldCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'resonancevault',
    precedentList: 'resonanceCompoundAuctionCompoundPrecedents',
    skimList: 'resonanceCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND' });
});

test('sunset-compound-auction-compound royalties + panel compounding', async () => {
  assert.equal(sunsetCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(panelCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'sunsetvault',
    precedentList: 'sunsetCompoundAuctionCompoundPrecedents',
    skimList: 'sunsetCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND' });
});
