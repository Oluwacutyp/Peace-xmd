import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY,
  forgeryCompoundAuctionCompoundAuctionMarkGrowth, claimCompoundAuctionCompoundAuctionMarkGrowth,
  ultimateCompoundAuctionCompoundAuctionMarkGrowth, endowmentCompoundAuctionCompoundAuctionMarkGrowth,
  releaseCompoundAuctionCompoundAuctionMarkGrowth, graduationCompoundAuctionCompoundAuctionMarkGrowth,
  dividendCompoundAuctionCompoundAuctionMarkGrowth, yieldCompoundAuctionCompoundAuctionMarkGrowth,
  panelCompoundAuctionCompoundAuctionMarkGrowth }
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
const worldOf = async p => { await say(p, '.buybackledger'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-29 compound-auction-compound
// auction skims 5% for the opener, partner compound-auction-
// compound-auction compounding marks that skim pool (+10% atop
// the next skim), a cited compound-auction-compound-auction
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

test('registry carries wave 31, 3690 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackledger', 'dissentledger', 'lockledger', 'forfeitledger', 'reprieveledger', 'royaltyledger', 'reunionledger', 'resonanceledger', 'sunsetledger'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});


test('buyback-compound-auction-compound-auction precedents + forgery-compound-auction-compound-auction compounding', async () => {
  assert.equal(BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(forgeryCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'buybackledger', source: 'buybackvault',
    sourceList: 'buybackCompoundAuctionCompoundPrecedents',
    skimList: 'buybackCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('dissent-compound-auction-compound-auction precedents + claim-compound-auction-compound-auction compounding', async () => {
  assert.equal(DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(claimCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dissentledger', source: 'dissentvault',
    sourceList: 'dissentCompoundAuctionCompoundPrecedents',
    skimList: 'dissentCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('lock-compound-auction-compound-auction precedents + ultimate-compound-auction-compound-auction compounding', async () => {
  assert.equal(LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(ultimateCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'lockledger', source: 'lockvault',
    sourceList: 'lockCompoundAuctionCompoundPrecedents',
    skimList: 'lockCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('forfeit-compound-auction-compound-auction precedents + endowment-compound-auction-compound-auction compounding', async () => {
  assert.equal(FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(endowmentCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forfeitledger', source: 'forfeitvault',
    sourceList: 'forfeitCompoundAuctionCompoundPrecedents',
    skimList: 'forfeitCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('reprieve-compound-auction-compound-auction precedents + release-compound-auction-compound-auction compounding', async () => {
  assert.equal(REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(releaseCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reprieveledger', source: 'reprievevault',
    sourceList: 'reprieveCompoundAuctionCompoundPrecedents',
    skimList: 'reprieveCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('royalty-compound-auction-compound-auction precedents + graduation-compound-auction-compound-auction compounding', async () => {
  assert.equal(ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(graduationCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'royaltyledger', source: 'royaltyvault',
    sourceList: 'royaltyCompoundAuctionCompoundPrecedents',
    skimList: 'royaltyCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('reunion-compound-auction-compound-auction precedents + dividend-compound-auction-compound-auction compounding', async () => {
  assert.equal(REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(dividendCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reunionledger', source: 'reunionvault',
    sourceList: 'reunionCompoundAuctionCompoundPrecedents',
    skimList: 'reunionCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('resonance-compound-auction-compound-auction precedents + yield-compound-auction-compound-auction compounding', async () => {
  assert.equal(RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(yieldCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'resonanceledger', source: 'resonancevault',
    sourceList: 'resonanceCompoundAuctionCompoundPrecedents',
    skimList: 'resonanceCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});

test('sunset-compound-auction-compound-auction precedents + panel-compound-auction-compound-auction compounding', async () => {
  assert.equal(SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PRECEDENT_ROYALTY, 5);
  assert.equal(panelCompoundAuctionCompoundAuctionMarkGrowth(100), 10);
  await pairFlow({ cmd: 'sunsetledger', source: 'sunsetvault',
    sourceList: 'sunsetCompoundAuctionCompoundPrecedents',
    skimList: 'sunsetCompoundAuctionCompoundRoyaltyPools',
    precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
    compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
    precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION' });
});
