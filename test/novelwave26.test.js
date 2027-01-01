import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  forgeryCompoundAuctionRoyalty, buybackCompoundMarkGrowth,
  claimCompoundAuctionRoyalty, dissentCompoundMarkGrowth,
  ultimateCompoundAuctionRoyalty, lockCompoundMarkGrowth,
  endowmentCompoundAuctionRoyalty, forfeitCompoundMarkGrowth,
  releaseCompoundAuctionRoyalty, reprieveCompoundMarkGrowth,
  graduationCompoundAuctionRoyalty, royaltyCompoundMarkGrowth,
  dividendCompoundAuctionRoyalty, reunionCompoundMarkGrowth,
  yieldCompoundAuctionRoyalty, resonanceCompoundMarkGrowth,
  panelCompoundAuctionRoyalty, sunsetCompoundMarkGrowth }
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
const worldOf = async p => { await say(p, '.forgerygavel'); return p.db.novelWorld; };
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the compound-precedent pool auctions whole
// (winner takes it, opener nets 95%, 5% skim pools for the
// opener), partner compounding marks the skim pool (+10% atop
// the next skim), and the royalty claim collects it whole.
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

test('registry carries wave 26, 3691 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerygavel', 'claimgavel', 'ultimategavel', 'endowmentgavel', 'releasegavel', 'graduationgavel', 'dividendgavel', 'yieldgavel', 'panelgavel'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-compound-auction royalties + buyback compounding', async () => {
  assert.equal(forgeryCompoundAuctionRoyalty(100), 5);
  assert.equal(buybackCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forgerygavel',
    precedentList: 'forgeryCompoundPrecedents',
    skimList: 'forgeryCompoundAuctionRoyaltyPools',
    auctionLabel: 'FORGERY-COMPOUND-AUCTION',
    compoundLabel: 'BUYBACK-COMPOUND' });
});

test('claim-compound-auction royalties + dissent compounding', async () => {
  assert.equal(claimCompoundAuctionRoyalty(100), 5);
  assert.equal(dissentCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'claimgavel',
    precedentList: 'claimCompoundPrecedents',
    skimList: 'claimCompoundAuctionRoyaltyPools',
    auctionLabel: 'CLAIM-COMPOUND-AUCTION',
    compoundLabel: 'DISSENT-COMPOUND' });
});

test('ultimate-compound-auction royalties + lock compounding', async () => {
  assert.equal(ultimateCompoundAuctionRoyalty(100), 5);
  assert.equal(lockCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'ultimategavel',
    precedentList: 'ultimateCompoundPrecedents',
    skimList: 'ultimateCompoundAuctionRoyaltyPools',
    auctionLabel: 'ULTIMATE-COMPOUND-AUCTION',
    compoundLabel: 'LOCK-COMPOUND' });
});

test('endowment-compound-auction royalties + forfeit compounding', async () => {
  assert.equal(endowmentCompoundAuctionRoyalty(100), 5);
  assert.equal(forfeitCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'endowmentgavel',
    precedentList: 'endowmentCompoundPrecedents',
    skimList: 'endowmentCompoundAuctionRoyaltyPools',
    auctionLabel: 'ENDOWMENT-COMPOUND-AUCTION',
    compoundLabel: 'FORFEIT-COMPOUND' });
});

test('release-compound-auction royalties + reprieve compounding', async () => {
  assert.equal(releaseCompoundAuctionRoyalty(100), 5);
  assert.equal(reprieveCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'releasegavel',
    precedentList: 'releaseCompoundPrecedents',
    skimList: 'releaseCompoundAuctionRoyaltyPools',
    auctionLabel: 'RELEASE-COMPOUND-AUCTION',
    compoundLabel: 'REPRIEVE-COMPOUND' });
});

test('graduation-compound-auction royalties + royalty compounding', async () => {
  assert.equal(graduationCompoundAuctionRoyalty(100), 5);
  assert.equal(royaltyCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'graduationgavel',
    precedentList: 'graduationCompoundPrecedents',
    skimList: 'graduationCompoundAuctionRoyaltyPools',
    auctionLabel: 'GRADUATION-COMPOUND-AUCTION',
    compoundLabel: 'ROYALTY-COMPOUND' });
});

test('dividend-compound-auction royalties + reunion compounding', async () => {
  assert.equal(dividendCompoundAuctionRoyalty(100), 5);
  assert.equal(reunionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dividendgavel',
    precedentList: 'dividendCompoundPrecedents',
    skimList: 'dividendCompoundAuctionRoyaltyPools',
    auctionLabel: 'DIVIDEND-COMPOUND-AUCTION',
    compoundLabel: 'REUNION-COMPOUND' });
});

test('yield-compound-auction royalties + resonance compounding', async () => {
  assert.equal(yieldCompoundAuctionRoyalty(100), 5);
  assert.equal(resonanceCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'yieldgavel',
    precedentList: 'yieldCompoundPrecedents',
    skimList: 'yieldCompoundAuctionRoyaltyPools',
    auctionLabel: 'YIELD-COMPOUND-AUCTION',
    compoundLabel: 'RESONANCE-COMPOUND' });
});

test('panel-compound-auction royalties + sunset compounding', async () => {
  assert.equal(panelCompoundAuctionRoyalty(100), 5);
  assert.equal(sunsetCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'panelgavel',
    precedentList: 'panelCompoundPrecedents',
    skimList: 'panelCompoundAuctionRoyaltyPools',
    auctionLabel: 'PANEL-COMPOUND-AUCTION',
    compoundLabel: 'SUNSET-COMPOUND' });
});
