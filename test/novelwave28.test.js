import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  FORGERY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  CLAIM_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  ULTIMATE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  ENDOWMENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  RELEASE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  GRADUATION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  DIVIDEND_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  YIELD_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  PANEL_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  buybackAuctionCompoundMarkGrowth, dissentAuctionCompoundMarkGrowth, lockAuctionCompoundMarkGrowth, forfeitAuctionCompoundMarkGrowth,
  reprieveAuctionCompoundMarkGrowth, royaltyAuctionCompoundMarkGrowth, reunionAuctionCompoundMarkGrowth,
  resonanceAuctionCompoundMarkGrowth, sunsetAuctionCompoundMarkGrowth }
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
const worldOf = async p => { await say(p, '.forgeryseal'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-26 compound auction skims 5% for the
// opener, partner auction compounding marks that skim pool (+10%
// atop the next skim), a cited compound-auction-compound
// precedent pays its holder 5 and deepens the citer's royalty
// claim by 15%, and that claim writes fresh law.
const pairFlow = async ({ cmd, source, sourceList,
  skimList, precedentList, compoundLabel, precedentLabel }) => {
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    `.${cmd}`)).text, new RegExp(precedentLabel));
  w[sourceList] = law();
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
  w[sourceList] = law();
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

test('registry carries wave 28, 3669 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgeryseal', 'claimseal', 'ultimateseal', 'endowmentseal', 'releaseseal', 'graduationseal', 'dividendseal', 'yieldseal', 'panelseal'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-compound-auction-compound precedents + buyback-auction compounding', async () => {
  assert.equal(FORGERY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(buybackAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forgeryseal', source: 'forgerygavel',
    sourceList: 'forgeryCompoundPrecedents',
    skimList: 'forgeryCompoundAuctionRoyaltyPools',
    precedentList: 'forgeryCompoundAuctionCompoundPrecedents',
    compoundLabel: 'BUYBACK-AUCTION',
    precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND' });
});

test('claim-compound-auction-compound precedents + dissent-auction compounding', async () => {
  assert.equal(CLAIM_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(dissentAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'claimseal', source: 'claimgavel',
    sourceList: 'claimCompoundPrecedents',
    skimList: 'claimCompoundAuctionRoyaltyPools',
    precedentList: 'claimCompoundAuctionCompoundPrecedents',
    compoundLabel: 'DISSENT-AUCTION',
    precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND' });
});

test('ultimate-compound-auction-compound precedents + lock-auction compounding', async () => {
  assert.equal(ULTIMATE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(lockAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'ultimateseal', source: 'ultimategavel',
    sourceList: 'ultimateCompoundPrecedents',
    skimList: 'ultimateCompoundAuctionRoyaltyPools',
    precedentList: 'ultimateCompoundAuctionCompoundPrecedents',
    compoundLabel: 'LOCK-AUCTION',
    precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND' });
});

test('endowment-compound-auction-compound precedents + forfeit-auction compounding', async () => {
  assert.equal(ENDOWMENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(forfeitAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'endowmentseal', source: 'endowmentgavel',
    sourceList: 'endowmentCompoundPrecedents',
    skimList: 'endowmentCompoundAuctionRoyaltyPools',
    precedentList: 'endowmentCompoundAuctionCompoundPrecedents',
    compoundLabel: 'FORFEIT-AUCTION',
    precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND' });
});

test('release-compound-auction-compound precedents + reprieve-auction compounding', async () => {
  assert.equal(RELEASE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(reprieveAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'releaseseal', source: 'releasegavel',
    sourceList: 'releaseCompoundPrecedents',
    skimList: 'releaseCompoundAuctionRoyaltyPools',
    precedentList: 'releaseCompoundAuctionCompoundPrecedents',
    compoundLabel: 'REPRIEVE-AUCTION',
    precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND' });
});

test('graduation-compound-auction-compound precedents + royalty-auction compounding', async () => {
  assert.equal(GRADUATION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(royaltyAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'graduationseal', source: 'graduationgavel',
    sourceList: 'graduationCompoundPrecedents',
    skimList: 'graduationCompoundAuctionRoyaltyPools',
    precedentList: 'graduationCompoundAuctionCompoundPrecedents',
    compoundLabel: 'ROYALTY-AUCTION',
    precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND' });
});

test('dividend-compound-auction-compound precedents + reunion-auction compounding', async () => {
  assert.equal(DIVIDEND_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(reunionAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dividendseal', source: 'dividendgavel',
    sourceList: 'dividendCompoundPrecedents',
    skimList: 'dividendCompoundAuctionRoyaltyPools',
    precedentList: 'dividendCompoundAuctionCompoundPrecedents',
    compoundLabel: 'REUNION-AUCTION',
    precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND' });
});

test('yield-compound-auction-compound precedents + resonance-auction compounding', async () => {
  assert.equal(YIELD_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(resonanceAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'yieldseal', source: 'yieldgavel',
    sourceList: 'yieldCompoundPrecedents',
    skimList: 'yieldCompoundAuctionRoyaltyPools',
    precedentList: 'yieldCompoundAuctionCompoundPrecedents',
    compoundLabel: 'RESONANCE-AUCTION',
    precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND' });
});

test('panel-compound-auction-compound precedents + sunset-auction compounding', async () => {
  assert.equal(PANEL_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(sunsetAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'panelseal', source: 'panelgavel',
    sourceList: 'panelCompoundPrecedents',
    skimList: 'panelCompoundAuctionRoyaltyPools',
    precedentList: 'panelCompoundAuctionCompoundPrecedents',
    compoundLabel: 'SUNSET-AUCTION',
    precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND' });
});
