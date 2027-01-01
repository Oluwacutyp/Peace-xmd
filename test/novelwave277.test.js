import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY,
  forgeryCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  claimCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  ultimateCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  endowmentCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  releaseCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  graduationCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  dividendCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  yieldCompoundAuctionCompoundAuctionStrongholdMarkGrowth,
  panelCompoundAuctionCompoundAuctionStrongholdMarkGrowth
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
const worldOf = async p => { await say(p, '.buybackstronghold'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: the wave-33 charter compound-auction-compound-
// auction auctions its precedent pool whole and skims 5% for the
// opener, partner compound-auction-compound-auction stronghold
// compounding marks that wave-275 keepfast skim pool (+10% atop the
// next skim), a cited compound-auction-compound-auction stronghold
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

test('registry carries wave 277, 3671 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackstronghold', 'dissentstronghold', 'lockstronghold', 'forfeitstronghold', 'reprievestronghold', 'royaltystronghold', 'reunionstronghold', 'resonancestronghold', 'sunsetstronghold'])
    assert.ok(names.includes(n), n);
  assert.equal(ALL_COMMANDS.length, 3671);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
  assert.equal(all.length, 10060);
});


test('buyback-compound-auction-compound-auction stronghold precedents + forgery-compound-auction-compound-auction compounding', async () => {
  assert.equal(BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(forgeryCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'buybackstronghold', source: 'buybackcharter',
    precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('dissent-compound-auction-compound-auction stronghold precedents + claim-compound-auction-compound-auction compounding', async () => {
  assert.equal(DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(claimCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dissentstronghold', source: 'dissentcharter',
    precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('lock-compound-auction-compound-auction stronghold precedents + ultimate-compound-auction-compound-auction compounding', async () => {
  assert.equal(LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(ultimateCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'lockstronghold', source: 'lockcharter',
    precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('forfeit-compound-auction-compound-auction stronghold precedents + endowment-compound-auction-compound-auction compounding', async () => {
  assert.equal(FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(endowmentCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forfeitstronghold', source: 'forfeitcharter',
    precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('reprieve-compound-auction-compound-auction stronghold precedents + release-compound-auction-compound-auction compounding', async () => {
  assert.equal(REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(releaseCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reprievestronghold', source: 'reprievecharter',
    precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('royalty-compound-auction-compound-auction stronghold precedents + graduation-compound-auction-compound-auction compounding', async () => {
  assert.equal(ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(graduationCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'royaltystronghold', source: 'royaltycharter',
    precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('reunion-compound-auction-compound-auction stronghold precedents + dividend-compound-auction-compound-auction compounding', async () => {
  assert.equal(REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(dividendCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reunionstronghold', source: 'reunioncharter',
    precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('resonance-compound-auction-compound-auction stronghold precedents + yield-compound-auction-compound-auction compounding', async () => {
  assert.equal(RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(yieldCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'resonancestronghold', source: 'resonancecharter',
    precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});


test('sunset-compound-auction-compound-auction stronghold precedents + panel-compound-auction-compound-auction compounding', async () => {
  assert.equal(SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_STRONGHOLD_PRECEDENT_ROYALTY, 5);
  assert.equal(panelCompoundAuctionCompoundAuctionStrongholdMarkGrowth(100), 10);
  await pairFlow({ cmd: 'sunsetstronghold', source: 'sunsetcharter',
    precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD',
    precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-STRONGHOLD' });
});
