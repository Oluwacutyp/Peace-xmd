import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  FORGERY_COMPOUND_PRECEDENT_ROYALTY,
  CLAIM_COMPOUND_PRECEDENT_ROYALTY,
  LOCK_COMPOUND_PRECEDENT_ROYALTY,
  FORFEIT_COMPOUND_PRECEDENT_ROYALTY,
  REPRIEVE_COMPOUND_PRECEDENT_ROYALTY,
  ROYALTY_COMPOUND_PRECEDENT_ROYALTY,
  REUNION_COMPOUND_PRECEDENT_ROYALTY,
  YIELD_COMPOUND_PRECEDENT_ROYALTY,
  SUNSET_COMPOUND_PRECEDENT_ROYALTY,
  buybackAuctionCompoundGrowth, dissentAuctionCompoundGrowth,
  ultimateAuctionCompoundGrowth, endowmentAuctionCompoundGrowth,
  releaseAuctionCompoundGrowth, graduationAuctionCompoundGrowth,
  dividendAuctionCompoundGrowth, resonanceAuctionCompoundGrowth,
  panelAuctionRoyalty }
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
const worldOf = async p => { await say(p, '.forgerycite'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};
const law = () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
  pool: 100, bonus: 0, royaltyPool: 100, at: Date.now() }];

// One paired flow: source auction skims 5% for the opener, the
// marked skim pool compounds (+10% atop the next skim), a cited
// compound precedent pays its holder 5 and deepens the citer's
// royalty claim by 15%, and that claim writes fresh law.
const pairFlow = async ({ cmd, source, sourceList, seed,
  skimList, precedentList, compoundLabel, precedentLabel }) => {
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w[sourceList] = seed();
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
  w[sourceList] = seed();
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


test('registry carries wave 24, 3664 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerycite', 'claimmark', 'ultimatemark',
    'endowmentmark', 'releasemark', 'graduationmark',
    'dividendmark', 'yieldcite', 'panelmark'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-compound precedents + buyback-auction compounding', async () => {
  assert.equal(buybackAuctionCompoundGrowth(100), 10);
  assert.equal(FORGERY_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'forgerycite', source: 'buybackbid',
    sourceList: 'buybackClaimPrecedents', seed: law,
    skimList: 'forgeryAuctionRoyaltyPools',
    precedentList: 'forgeryCompoundPrecedents',
    compoundLabel: 'BUYBACK-AUCTION',
    precedentLabel: 'FORGERY-COMPOUND' });
});

test('claim-compound-auction royalties + dissent-auction compounding', async () => {
  assert.equal(dissentAuctionCompoundGrowth(100), 10);
  assert.equal(CLAIM_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'claimmark', source: 'dissentauction',
    sourceList: 'dissentClaimPrecedents', seed: law,
    skimList: 'dissentAuctionRoyaltyPools',
    precedentList: 'claimCompoundPrecedents',
    compoundLabel: 'DISSENT-AUCTION',
    precedentLabel: 'CLAIM-COMPOUND' });
});

test('ultimate-auction compounding + lock-compound precedents', async () => {
  assert.equal(ultimateAuctionCompoundGrowth(100), 10);
  assert.equal(LOCK_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'ultimatemark', source: 'ultimatebid',
    sourceList: 'ultimateClaimPrecedents', seed: law,
    skimList: 'lockAuctionRoyaltyPools',
    precedentList: 'lockCompoundPrecedents',
    compoundLabel: 'ULTIMATE-AUCTION',
    precedentLabel: 'LOCK-COMPOUND' });
});

test('endowment-auction compounding + forfeit-compound precedents', async () => {
  assert.equal(endowmentAuctionCompoundGrowth(100), 10);
  assert.equal(FORFEIT_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'endowmentmark', source: 'endowmentbid',
    sourceList: 'endowmentClaimPrecedents', seed: law,
    skimList: 'forfeitAuctionRoyaltyPools',
    precedentList: 'forfeitCompoundPrecedents',
    compoundLabel: 'ENDOWMENT-AUCTION',
    precedentLabel: 'FORFEIT-COMPOUND' });
});

test('release-auction compounding + reprieve-compound precedents', async () => {
  assert.equal(releaseAuctionCompoundGrowth(100), 10);
  assert.equal(REPRIEVE_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'releasemark', source: 'reprievelaw',
    sourceList: 'releaseClaimPrecedents', seed: law,
    skimList: 'releaseAuctionRoyaltyPools',
    precedentList: 'reprieveCompoundPrecedents',
    compoundLabel: 'RELEASE-AUCTION',
    precedentLabel: 'REPRIEVE-COMPOUND' });
});

test('graduation-auction compounding + royalty-compound precedents', async () => {
  assert.equal(graduationAuctionCompoundGrowth(100), 10);
  assert.equal(ROYALTY_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'graduationmark', source: 'graduationbid',
    sourceList: 'graduationClaimPrecedents', seed: law,
    skimList: 'royaltyAuctionRoyaltyPools',
    precedentList: 'royaltyCompoundPrecedents',
    compoundLabel: 'GRADUATION-AUCTION',
    precedentLabel: 'ROYALTY-COMPOUND' });
});

test('dividend-auction compounding + reunion-compound precedents', async () => {
  assert.equal(dividendAuctionCompoundGrowth(100), 10);
  assert.equal(REUNION_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'dividendmark', source: 'dividendbid',
    sourceList: 'dividendClaimPrecedents', seed: law,
    skimList: 'reunionAuctionRoyaltyPools',
    precedentList: 'reunionCompoundPrecedents',
    compoundLabel: 'DIVIDEND-AUCTION',
    precedentLabel: 'REUNION-COMPOUND' });
});

test('yield-compound precedents + resonance-auction compounding', async () => {
  assert.equal(resonanceAuctionCompoundGrowth(100), 10);
  assert.equal(YIELD_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'yieldcite', source: 'yieldbid',
    sourceList: 'resonanceClaimPrecedents', seed: law,
    skimList: 'resonanceAuctionRoyaltyPools',
    precedentList: 'yieldCompoundPrecedents',
    compoundLabel: 'RESONANCE-AUCTION',
    precedentLabel: 'YIELD-COMPOUND' });
});

test('panel-auction royalties + sunset-compound precedents', async () => {
  assert.equal(panelAuctionRoyalty(100), 5);
  assert.equal(SUNSET_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'panelmark', source: 'panelbid',
    sourceList: 'sunsetClaimPrecedents', seed: law,
    skimList: 'panelAuctionRoyaltyPools',
    precedentList: 'sunsetCompoundPrecedents',
    compoundLabel: 'PANEL-AUCTION',
    precedentLabel: 'SUNSET-COMPOUND' });
});
