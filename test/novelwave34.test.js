import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  forgeryCompoundAuctionCompoundAuctionRoyalty, buybackCompoundAuctionCompoundAuctionCharterMarkGrowth,
  claimCompoundAuctionCompoundAuctionRoyalty, dissentCompoundAuctionCompoundAuctionCharterMarkGrowth,
  ultimateCompoundAuctionCompoundAuctionRoyalty, lockCompoundAuctionCompoundAuctionCharterMarkGrowth,
  endowmentCompoundAuctionCompoundAuctionRoyalty, forfeitCompoundAuctionCompoundAuctionCharterMarkGrowth,
  releaseCompoundAuctionCompoundAuctionRoyalty, reprieveCompoundAuctionCompoundAuctionCharterMarkGrowth,
  graduationCompoundAuctionCompoundAuctionRoyalty, royaltyCompoundAuctionCompoundAuctionCharterMarkGrowth,
  dividendCompoundAuctionCompoundAuctionRoyalty, reunionCompoundAuctionCompoundAuctionCharterMarkGrowth,
  yieldCompoundAuctionCompoundAuctionRoyalty, resonanceCompoundAuctionCompoundAuctionCharterMarkGrowth,
  panelCompoundAuctionCompoundAuctionRoyalty, sunsetCompoundAuctionCompoundAuctionCharterMarkGrowth }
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
const worldOf = async p => { await say(p, '.forgerycharter'); return p.db.novelWorld; };
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-32 ledger compound-auction-compound-auction
// precedent pool auctions whole (winner takes it, opener nets
// 95%, 5% skim pools for the opener), first-in-pair compound-auction-compound-auction
// compounding marks the skim pool (+10% atop the next skim), and
// the royalty claim collects it whole.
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

test('registry carries wave 34, 3691 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerycharter', 'claimcharter', 'ultimatecharter', 'endowmentcharter', 'releasecharter', 'graduationcharter', 'dividendcharter', 'yieldcharter', 'panelcharter'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-compound-auction-compound-auction royalties + buyback compounding', async () => {
  assert.equal(forgeryCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(buybackCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forgerycharter',
    precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('claim-compound-auction-compound-auction royalties + dissent compounding', async () => {
  assert.equal(claimCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(dissentCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'claimcharter',
    precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('ultimate-compound-auction-compound-auction royalties + lock compounding', async () => {
  assert.equal(ultimateCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(lockCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'ultimatecharter',
    precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('endowment-compound-auction-compound-auction royalties + forfeit compounding', async () => {
  assert.equal(endowmentCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(forfeitCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'endowmentcharter',
    precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('release-compound-auction-compound-auction royalties + reprieve compounding', async () => {
  assert.equal(releaseCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(reprieveCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'releasecharter',
    precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('graduation-compound-auction-compound-auction royalties + royalty compounding', async () => {
  assert.equal(graduationCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(royaltyCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'graduationcharter',
    precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('dividend-compound-auction-compound-auction royalties + reunion compounding', async () => {
  assert.equal(dividendCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(reunionCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dividendcharter',
    precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('yield-compound-auction-compound-auction royalties + resonance compounding', async () => {
  assert.equal(yieldCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(resonanceCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'yieldcharter',
    precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});

test('panel-compound-auction-compound-auction royalties + sunset compounding', async () => {
  assert.equal(panelCompoundAuctionCompoundAuctionRoyalty(100), 5);
  assert.equal(sunsetCompoundAuctionCompoundAuctionCharterMarkGrowth(100), 10);
  await pairFlow({ cmd: 'panelcharter',
    precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools',
    auctionLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
    compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CHARTER' });
});
