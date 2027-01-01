import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY,
  buybackCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  dissentCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  lockCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  forfeitCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  reprieveCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  royaltyCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  reunionCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  resonanceCompoundAuctionCompoundAuctionPalankaMarkGrowth,
  sunsetCompoundAuctionCompoundAuctionPalankaMarkGrowth
  }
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
const worldOf = async p => { await say(p, '.forgerypalanka'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-34 charter compound-auction-compound-
// auction auctions its precedent pool whole and skims 5% for the
// opener, first-in-pair compound-auction-compound-auction palanka
// compounding marks that wave-232 fraise skim pool (+10% atop the
// next skim), a cited compound-auction-compound-auction palanka
// precedent pays its holder 5 and deepens the citer's royalty
// claim by 15%, and that claim writes fresh law back into the
// precedent pool the charter auctions.
const pairFlow = async ({ cmd, source, precedentList,
  skimList, compoundLabel, precedentLabel }) => {
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd}`)).text, new RegExp(precedentLabel));
  w[precedentList] = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    source)).text, /AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95); // opener nets 95%
  assert.equal(winner.j.stones, winBefore); // winner took the pool
  assert.equal(w[skimList][0].royaltyPool, 5); // 5% skim pooled
  w[skimList][0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd} compound`)).text,
    new RegExp(`${compoundLabel} COMPOUNDING`));
  w[precedentList] = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], source, 120);
  assert.equal(w[skimList].length, 1);
  assert.equal(w[skimList][0].royaltyPool, 116); // 100 + 6 skim + 10 growth
  w[precedentList] = law();
  w[skimList].push({ holder: 'u@s.whatsapp.net', holderName: 'Peace',
    royaltyPool: 100, at: Date.now() });
  const aBefore = a.j.stones;
  assert.match((await say(p, `.${cmd} precedent cite`)).text,
    new RegExp(`${precedentLabel} PRECEDENT CITED`));
  assert.match((await say(p, `.${cmd} royalty`)).text, /ROYALTIES/);
  assert.equal(a.j.stones, aBefore - 5 + 115); // cited +15%
  assert.equal(w[precedentList].length, 2); // claim wrote law
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', `.${cmd} royalty`);
  assert.equal(holder.j.stones, hRoyalty + 116 + 105); // skim + law pool + citation
};

test('registry carries wave 234, 3685 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerypalanka', 'claimpalanka', 'ultimatepalanka', 'endowmentpalanka', 'releasepalanka', 'graduationpalanka', 'dividendpalanka', 'yieldpalanka', 'panelpalanka'])
    assert.ok(names.includes(n), n);
  assert.equal(ALL_COMMANDS.length, 3685);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
  assert.equal(all.length, 10092);
});


test('forgery-compound-auction-compound-auction palanka precedents + buyback-compound-auction-compound-auction compounding', async () => {
  assert.equal(FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(buybackCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forgerypalanka', source: 'forgerycharter',
    precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('claim-compound-auction-compound-auction palanka precedents + dissent-compound-auction-compound-auction compounding', async () => {
  assert.equal(CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(dissentCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'claimpalanka', source: 'claimcharter',
    precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('ultimate-compound-auction-compound-auction palanka precedents + lock-compound-auction-compound-auction compounding', async () => {
  assert.equal(ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(lockCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'ultimatepalanka', source: 'ultimatecharter',
    precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('endowment-compound-auction-compound-auction palanka precedents + forfeit-compound-auction-compound-auction compounding', async () => {
  assert.equal(ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(forfeitCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'endowmentpalanka', source: 'endowmentcharter',
    precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('release-compound-auction-compound-auction palanka precedents + reprieve-compound-auction-compound-auction compounding', async () => {
  assert.equal(RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(reprieveCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'releasepalanka', source: 'releasecharter',
    precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('graduation-compound-auction-compound-auction palanka precedents + royalty-compound-auction-compound-auction compounding', async () => {
  assert.equal(GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(royaltyCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'graduationpalanka', source: 'graduationcharter',
    precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('dividend-compound-auction-compound-auction palanka precedents + reunion-compound-auction-compound-auction compounding', async () => {
  assert.equal(DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(reunionCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dividendpalanka', source: 'dividendcharter',
    precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('yield-compound-auction-compound-auction palanka precedents + resonance-compound-auction-compound-auction compounding', async () => {
  assert.equal(YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(resonanceCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'yieldpalanka', source: 'yieldcharter',
    precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});


test('panel-compound-auction-compound-auction palanka precedents + sunset-compound-auction-compound-auction compounding', async () => {
  assert.equal(PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PALANKA_PRECEDENT_ROYALTY, 5);
  assert.equal(sunsetCompoundAuctionCompoundAuctionPalankaMarkGrowth(100), 10);
  await pairFlow({ cmd: 'panelpalanka', source: 'panelcharter',
    precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA',
    precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PALANKA' });
});
