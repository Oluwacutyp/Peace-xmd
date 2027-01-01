import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY,
  forgeryCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  claimCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  ultimateCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  endowmentCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  releaseCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  graduationCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  dividendCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  yieldCompoundAuctionCompoundAuctionBastionkeepMarkGrowth,
  panelCompoundAuctionCompoundAuctionBastionkeepMarkGrowth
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
const worldOf = async p => { await say(p, '.buybackbastionkeep'); return p.db.novelWorld; };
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
// opener, partner compound-auction-compound-auction bastionkeep
// compounding marks that wave-263 fortalice skim pool (+10% atop the
// next skim), a cited compound-auction-compound-auction bastionkeep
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

test('registry carries wave 265, 3685 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackbastionkeep', 'dissentbastionkeep', 'lockbastionkeep', 'forfeitbastionkeep', 'reprievebastionkeep', 'royaltybastionkeep', 'reunionbastionkeep', 'resonancebastionkeep', 'sunsetbastionkeep'])
    assert.ok(names.includes(n), n);
  assert.equal(ALL_COMMANDS.length, 3685);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
  assert.equal(all.length, 10092);
});


test('buyback-compound-auction-compound-auction bastionkeep precedents + forgery-compound-auction-compound-auction compounding', async () => {
  assert.equal(BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(forgeryCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'buybackbastionkeep', source: 'buybackcharter',
    precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('dissent-compound-auction-compound-auction bastionkeep precedents + claim-compound-auction-compound-auction compounding', async () => {
  assert.equal(DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(claimCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'dissentbastionkeep', source: 'dissentcharter',
    precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('lock-compound-auction-compound-auction bastionkeep precedents + ultimate-compound-auction-compound-auction compounding', async () => {
  assert.equal(LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(ultimateCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'lockbastionkeep', source: 'lockcharter',
    precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('forfeit-compound-auction-compound-auction bastionkeep precedents + endowment-compound-auction-compound-auction compounding', async () => {
  assert.equal(FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(endowmentCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'forfeitbastionkeep', source: 'forfeitcharter',
    precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('reprieve-compound-auction-compound-auction bastionkeep precedents + release-compound-auction-compound-auction compounding', async () => {
  assert.equal(REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(releaseCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reprievebastionkeep', source: 'reprievecharter',
    precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('royalty-compound-auction-compound-auction bastionkeep precedents + graduation-compound-auction-compound-auction compounding', async () => {
  assert.equal(ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(graduationCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'royaltybastionkeep', source: 'royaltycharter',
    precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('reunion-compound-auction-compound-auction bastionkeep precedents + dividend-compound-auction-compound-auction compounding', async () => {
  assert.equal(REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(dividendCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'reunionbastionkeep', source: 'reunioncharter',
    precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('resonance-compound-auction-compound-auction bastionkeep precedents + yield-compound-auction-compound-auction compounding', async () => {
  assert.equal(RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(yieldCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'resonancebastionkeep', source: 'resonancecharter',
    precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});


test('sunset-compound-auction-compound-auction bastionkeep precedents + panel-compound-auction-compound-auction compounding', async () => {
  assert.equal(SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONKEEP_PRECEDENT_ROYALTY, 5);
  assert.equal(panelCompoundAuctionCompoundAuctionBastionkeepMarkGrowth(100), 10);
  await pairFlow({ cmd: 'sunsetbastionkeep', source: 'sunsetcharter',
    precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
    skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools',
    compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP',
    precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONKEEP' });
});
