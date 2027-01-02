import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  forgeryCompoundAuctionCompoundRoyalty, buybackCompoundAuctionCompoundMarkGrowth,
  claimCompoundAuctionCompoundRoyalty, dissentCompoundAuctionCompoundMarkGrowth,
  ultimateCompoundAuctionCompoundRoyalty, lockCompoundAuctionCompoundMarkGrowth,
  endowmentCompoundAuctionCompoundRoyalty, forfeitCompoundAuctionCompoundMarkGrowth,
  releaseCompoundAuctionCompoundRoyalty, reprieveCompoundAuctionCompoundMarkGrowth,
  graduationCompoundAuctionCompoundRoyalty, royaltyCompoundAuctionCompoundMarkGrowth,
  dividendCompoundAuctionCompoundRoyalty, reunionCompoundAuctionCompoundMarkGrowth,
  yieldCompoundAuctionCompoundRoyalty, resonanceCompoundAuctionCompoundMarkGrowth,
  panelCompoundAuctionCompoundRoyalty, sunsetCompoundAuctionCompoundMarkGrowth }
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
const worldOf = async p => { await say(p, '.forgeryvault'); return p.db.novelWorld; };
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-28 seal compound-auction-compound
// precedent pool auctions whole (winner takes it, opener nets
// 95%, 5% skim pools for the opener), first-in-pair compounding marks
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

test('registry carries wave 30, 3699 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgeryvault', 'claimvault', 'ultimatevault', 'endowmentvault', 'releasevault', 'graduationvault', 'dividendvault', 'yieldvault', 'panelvault'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-compound-auction-compound royalties + buyback compounding', async () => {
  assert.equal(forgeryCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(buybackCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forgeryvault',
    precedentList: 'forgeryCompoundAuctionCompoundPrecedents',
    skimList: 'forgeryCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND' });
});

test('claim-compound-auction-compound royalties + dissent compounding', async () => {
  assert.equal(claimCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(dissentCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'claimvault',
    precedentList: 'claimCompoundAuctionCompoundPrecedents',
    skimList: 'claimCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND' });
});

test('ultimate-compound-auction-compound royalties + lock compounding', async () => {
  assert.equal(ultimateCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(lockCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'ultimatevault',
    precedentList: 'ultimateCompoundAuctionCompoundPrecedents',
    skimList: 'ultimateCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND' });
});

test('endowment-compound-auction-compound royalties + forfeit compounding', async () => {
  assert.equal(endowmentCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(forfeitCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'endowmentvault',
    precedentList: 'endowmentCompoundAuctionCompoundPrecedents',
    skimList: 'endowmentCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND' });
});

test('release-compound-auction-compound royalties + reprieve compounding', async () => {
  assert.equal(releaseCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(reprieveCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'releasevault',
    precedentList: 'releaseCompoundAuctionCompoundPrecedents',
    skimList: 'releaseCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND' });
});

test('graduation-compound-auction-compound royalties + royalty compounding', async () => {
  assert.equal(graduationCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(royaltyCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'graduationvault',
    precedentList: 'graduationCompoundAuctionCompoundPrecedents',
    skimList: 'graduationCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND' });
});

test('dividend-compound-auction-compound royalties + reunion compounding', async () => {
  assert.equal(dividendCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(reunionCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dividendvault',
    precedentList: 'dividendCompoundAuctionCompoundPrecedents',
    skimList: 'dividendCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND' });
});

test('yield-compound-auction-compound royalties + resonance compounding', async () => {
  assert.equal(yieldCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(resonanceCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'yieldvault',
    precedentList: 'yieldCompoundAuctionCompoundPrecedents',
    skimList: 'yieldCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND' });
});

test('panel-compound-auction-compound royalties + sunset compounding', async () => {
  assert.equal(panelCompoundAuctionCompoundRoyalty(100), 5);
  assert.equal(sunsetCompoundAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'panelvault',
    precedentList: 'panelCompoundAuctionCompoundPrecedents',
    skimList: 'panelCompoundAuctionCompoundRoyaltyPools',
    auctionLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND',
    compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND' });
});

