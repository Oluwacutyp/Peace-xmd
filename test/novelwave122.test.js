import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY,
  buybackCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  dissentCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  lockCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  forfeitCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  reprieveCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  royaltyCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  reunionCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  resonanceCompoundAuctionCompoundAuctionRedoubtMarkGrowth,
  sunsetCompoundAuctionCompoundAuctionRedoubtMarkGrowth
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
const worldOf = async p => { await say(p, '.forgeryredoubt'); return p.db.novelWorld; };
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
// opener, first-in-pair compound-auction-compound-auction redoubt
// compounding marks that wave-120 bastion skim pool (+10% atop the
// next skim), a cited compound-auction-compound-auction redoubt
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

test('registry carries wave 122, 3664 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgeryredoubt', 'claimredoubt', 'ultimateredoubt', 'endowmentredoubt', 'releaseredoubt', 'graduationredoubt', 'dividendredoubt', 'yieldredoubt', 'panelredoubt'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
  assert.ok(all.length >= 6733, 'names shrank below 6733');
});


test('forgery-compound-auction-compound-auction redoubt precedents + buyback-compound-auction-compound-auction compounding', async () => {
  assert.equal(FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(buybackCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forgeryredoubt', source: 'forgerycharter',
    precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('claim-compound-auction-compound-auction redoubt precedents + dissent-compound-auction-compound-auction compounding', async () => {
  assert.equal(CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(dissentCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'claimredoubt', source: 'claimcharter',
    precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('ultimate-compound-auction-compound-auction redoubt precedents + lock-compound-auction-compound-auction compounding', async () => {
  assert.equal(ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(lockCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'ultimateredoubt', source: 'ultimatecharter',
    precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('endowment-compound-auction-compound-auction redoubt precedents + forfeit-compound-auction-compound-auction compounding', async () => {
  assert.equal(ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(forfeitCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'endowmentredoubt', source: 'endowmentcharter',
    precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('release-compound-auction-compound-auction redoubt precedents + reprieve-compound-auction-compound-auction compounding', async () => {
  assert.equal(RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(reprieveCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'releaseredoubt', source: 'releasecharter',
    precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('graduation-compound-auction-compound-auction redoubt precedents + royalty-compound-auction-compound-auction compounding', async () => {
  assert.equal(GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(royaltyCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'graduationredoubt', source: 'graduationcharter',
    precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('dividend-compound-auction-compound-auction redoubt precedents + reunion-compound-auction-compound-auction compounding', async () => {
  assert.equal(DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(reunionCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dividendredoubt', source: 'dividendcharter',
    precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('yield-compound-auction-compound-auction redoubt precedents + resonance-compound-auction-compound-auction compounding', async () => {
  assert.equal(YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(resonanceCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'yieldredoubt', source: 'yieldcharter',
    precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});


test('panel-compound-auction-compound-auction redoubt precedents + sunset-compound-auction-compound-auction compounding', async () => {
  assert.equal(PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REDOUBT_PRECEDENT_ROYALTY, 5);
  assert.equal(sunsetCompoundAuctionCompoundAuctionRedoubtMarkGrowth(100), 10);
  await pairFlow({ cmd: 'panelredoubt', source: 'panelcharter',
    precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT',
    precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDOUBT' });
});
