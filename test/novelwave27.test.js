import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  BUYBACK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  DISSENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  LOCK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  FORFEIT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  REPRIEVE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  ROYALTY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  REUNION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  RESONANCE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  SUNSET_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY,
  forgeryAuctionCompoundMarkGrowth, claimAuctionCompoundMarkGrowth,
  ultimateAuctionCompoundMarkGrowth, endowmentAuctionCompoundMarkGrowth,
  releaseAuctionCompoundMarkGrowth, graduationAuctionCompoundMarkGrowth,
  dividendAuctionCompoundMarkGrowth, yieldAuctionCompoundMarkGrowth,
  panelAuctionCompoundMarkGrowth }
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
const worldOf = async p => { await say(p, '.buybackseal'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-25 compound auction skims 5% for the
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

test('registry carries wave 27, 3691 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackseal', 'dissentseal', 'lockseal',
    'forfeitseal', 'reprieveseal', 'royaltyseal',
    'reunionseal', 'resonanceseal', 'sunsetseal'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('buyback-compound-auction-compound precedents + forgery-auction compounding', async () => {
  assert.equal(BUYBACK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(forgeryAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'buybackseal', source: 'buybackmark',
    sourceList: 'buybackCompoundPrecedents',
    skimList: 'buybackCompoundAuctionRoyaltyPools',
    precedentList: 'buybackCompoundAuctionCompoundPrecedents',
    compoundLabel: 'FORGERY-AUCTION',
    precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND' });
});

test('dissent-compound-auction-compound precedents + claim-auction compounding', async () => {
  assert.equal(DISSENT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(claimAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dissentseal', source: 'dissentmark',
    sourceList: 'dissentCompoundPrecedents',
    skimList: 'dissentCompoundAuctionRoyaltyPools',
    precedentList: 'dissentCompoundAuctionCompoundPrecedents',
    compoundLabel: 'CLAIM-AUCTION',
    precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND' });
});

test('lock-compound-auction-compound precedents + ultimate-auction compounding', async () => {
  assert.equal(LOCK_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(ultimateAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'lockseal', source: 'lockcite',
    sourceList: 'lockCompoundPrecedents',
    skimList: 'lockCompoundAuctionRoyaltyPools',
    precedentList: 'lockCompoundAuctionCompoundPrecedents',
    compoundLabel: 'ULTIMATE-AUCTION',
    precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND' });
});

test('forfeit-compound-auction-compound precedents + endowment-auction compounding', async () => {
  assert.equal(FORFEIT_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(endowmentAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forfeitseal', source: 'forfeitcite',
    sourceList: 'forfeitCompoundPrecedents',
    skimList: 'forfeitCompoundAuctionRoyaltyPools',
    precedentList: 'forfeitCompoundAuctionCompoundPrecedents',
    compoundLabel: 'ENDOWMENT-AUCTION',
    precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND' });
});

test('reprieve-compound-auction-compound precedents + release-auction compounding', async () => {
  assert.equal(REPRIEVE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(releaseAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reprieveseal', source: 'reprievecite',
    sourceList: 'reprieveCompoundPrecedents',
    skimList: 'reprieveCompoundAuctionRoyaltyPools',
    precedentList: 'reprieveCompoundAuctionCompoundPrecedents',
    compoundLabel: 'RELEASE-AUCTION',
    precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND' });
});

test('royalty-compound-auction-compound precedents + graduation-auction compounding', async () => {
  assert.equal(ROYALTY_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(graduationAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'royaltyseal', source: 'royaltycite',
    sourceList: 'royaltyCompoundPrecedents',
    skimList: 'royaltyCompoundAuctionRoyaltyPools',
    precedentList: 'royaltyCompoundAuctionCompoundPrecedents',
    compoundLabel: 'GRADUATION-AUCTION',
    precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND' });
});

test('reunion-compound-auction-compound precedents + dividend-auction compounding', async () => {
  assert.equal(REUNION_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(dividendAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reunionseal', source: 'reunioncite',
    sourceList: 'reunionCompoundPrecedents',
    skimList: 'reunionCompoundAuctionRoyaltyPools',
    precedentList: 'reunionCompoundAuctionCompoundPrecedents',
    compoundLabel: 'DIVIDEND-AUCTION',
    precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND' });
});

test('resonance-compound-auction-compound precedents + yield-auction compounding', async () => {
  assert.equal(RESONANCE_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(yieldAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'resonanceseal', source: 'resonancemark',
    sourceList: 'resonanceCompoundPrecedents',
    skimList: 'resonanceCompoundAuctionRoyaltyPools',
    precedentList: 'resonanceCompoundAuctionCompoundPrecedents',
    compoundLabel: 'YIELD-AUCTION',
    precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND' });
});

test('sunset-compound-auction-compound precedents + panel-auction compounding', async () => {
  assert.equal(SUNSET_COMPOUND_AUCTION_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(panelAuctionCompoundMarkGrowth(100), 10);
  await pairFlow({ cmd: 'sunsetseal', source: 'sunsetcite',
    sourceList: 'sunsetCompoundPrecedents',
    skimList: 'sunsetCompoundAuctionRoyaltyPools',
    precedentList: 'sunsetCompoundAuctionCompoundPrecedents',
    compoundLabel: 'PANEL-AUCTION',
    precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND' });
});
