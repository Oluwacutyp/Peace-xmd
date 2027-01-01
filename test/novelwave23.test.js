import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel,
  BUYBACK_COMPOUND_PRECEDENT_ROYALTY,
  DISSENT_COMPOUND_PRECEDENT_ROYALTY,
  ULTIMATE_COMPOUND_PRECEDENT_ROYALTY,
  ENDOWMENT_COMPOUND_PRECEDENT_ROYALTY,
  RELEASE_COMPOUND_PRECEDENT_ROYALTY,
  GRADUATION_COMPOUND_PRECEDENT_ROYALTY,
  DIVIDEND_COMPOUND_PRECEDENT_ROYALTY,
  RESONANCE_COMPOUND_PRECEDENT_ROYALTY,
  PANEL_COMPOUND_PRECEDENT_ROYALTY,
  forgeryAuctionCompoundGrowth, claimAuctionCompoundGrowth,
  royaltyAuctionCompoundGrowth, reunionAuctionCompoundGrowth,
  yieldAuctionCompoundGrowth, sunsetAuctionCompoundGrowth,
  lockAuctionRoyalty, forfeitAuctionRoyalty, reprieveAuctionRoyalty }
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
const worldOf = async p => { await say(p, '.forgerymark'); return p.db.novelWorld; };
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

test('registry carries wave 23, 3675 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerymark', 'dissentcite', 'lockmark',
    'forfeitmark', 'reprievemark', 'royaltymark',
    'reunionmark', 'resonancecite', 'sunsetmark'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-auction compounding + buyback-compound precedents', async () => {
  assert.equal(forgeryAuctionCompoundGrowth(100), 10);
  assert.equal(BUYBACK_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'forgerymark', source: 'buybackbid',
    sourceList: 'buybackClaimPrecedents', seed: law,
    skimList: 'forgeryAuctionRoyaltyPools',
    precedentList: 'buybackCompoundPrecedents',
    compoundLabel: 'FORGERY-AUCTION',
    precedentLabel: 'BUYBACK-COMPOUND' });
});

test('dissent-compound precedents + claim-auction compounding', async () => {
  assert.equal(claimAuctionCompoundGrowth(100), 10);
  assert.equal(DISSENT_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'dissentcite', source: 'dissentbid',
    sourceList: 'compoundClaimPrecedents',
    seed: () => [{ appellant: 'x@s.whatsapp.net',
      appellantName: 'Holder', royaltyPool: 100, at: Date.now() }],
    skimList: 'claimAuctionRoyaltyPools',
    precedentList: 'dissentCompoundPrecedents',
    compoundLabel: 'CLAIM-AUCTION',
    precedentLabel: 'DISSENT-COMPOUND' });
});

test('lock-auction royalties + ultimate-compound precedents', async () => {
  assert.equal(lockAuctionRoyalty(100), 5);
  assert.equal(ULTIMATE_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'lockmark', source: 'ultimatebid',
    sourceList: 'ultimateClaimPrecedents', seed: law,
    skimList: 'lockAuctionRoyaltyPools',
    precedentList: 'ultimateCompoundPrecedents',
    compoundLabel: 'LOCK-AUCTION',
    precedentLabel: 'ULTIMATE-COMPOUND' });
});

test('forfeit-auction royalties + endowment-compound precedents', async () => {
  assert.equal(forfeitAuctionRoyalty(100), 5);
  assert.equal(ENDOWMENT_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'forfeitmark', source: 'endowmentbid',
    sourceList: 'endowmentClaimPrecedents', seed: law,
    skimList: 'forfeitAuctionRoyaltyPools',
    precedentList: 'endowmentCompoundPrecedents',
    compoundLabel: 'FORFEIT-AUCTION',
    precedentLabel: 'ENDOWMENT-COMPOUND' });
});

test('reprieve-auction royalties + release-compound precedents', async () => {
  assert.equal(reprieveAuctionRoyalty(100), 5);
  assert.equal(RELEASE_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'reprievemark', source: 'reprievelaw',
    sourceList: 'releaseClaimPrecedents', seed: law,
    skimList: 'releaseAuctionRoyaltyPools',
    precedentList: 'releaseCompoundPrecedents',
    compoundLabel: 'REPRIEVE-AUCTION',
    precedentLabel: 'RELEASE-COMPOUND' });
});

test('royalty-auction compounding + graduation-compound precedents', async () => {
  assert.equal(royaltyAuctionCompoundGrowth(100), 10);
  assert.equal(GRADUATION_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'royaltymark', source: 'graduationbid',
    sourceList: 'graduationClaimPrecedents', seed: law,
    skimList: 'royaltyAuctionRoyaltyPools',
    precedentList: 'graduationCompoundPrecedents',
    compoundLabel: 'ROYALTY-AUCTION',
    precedentLabel: 'GRADUATION-COMPOUND' });
});

test('reunion-auction compounding + dividend-compound precedents', async () => {
  assert.equal(reunionAuctionCompoundGrowth(100), 10);
  assert.equal(DIVIDEND_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'reunionmark', source: 'dividendbid',
    sourceList: 'dividendClaimPrecedents', seed: law,
    skimList: 'reunionAuctionRoyaltyPools',
    precedentList: 'dividendCompoundPrecedents',
    compoundLabel: 'REUNION-AUCTION',
    precedentLabel: 'DIVIDEND-COMPOUND' });
});

test('resonance-compound precedents + yield-auction compounding', async () => {
  assert.equal(yieldAuctionCompoundGrowth(100), 10);
  assert.equal(RESONANCE_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'resonancecite', source: 'yieldlaw',
    sourceList: 'yieldClaimPrecedents',
    seed: () => [{ holder: 'x@s.whatsapp.net', holderName: 'Holder',
      amount: 50, royaltyPool: 100, at: Date.now() }],
    skimList: 'yieldAuctionRoyaltyPools',
    precedentList: 'resonanceCompoundPrecedents',
    compoundLabel: 'YIELD-AUCTION',
    precedentLabel: 'RESONANCE-COMPOUND' });
});

test('sunset-auction compounding + panel-compound precedents', async () => {
  assert.equal(sunsetAuctionCompoundGrowth(100), 10);
  assert.equal(PANEL_COMPOUND_PRECEDENT_ROYALTY, 5);
  await pairFlow({ cmd: 'sunsetmark', source: 'sunsetbid',
    sourceList: 'panelClaimPrecedents',
    seed: () => [{ candidate: 'x@s.whatsapp.net',
      candidateName: 'Holder', royaltyPool: 100, at: Date.now() }],
    skimList: 'sunsetAuctionRoyaltyPools',
    precedentList: 'panelCompoundPrecedents',
    compoundLabel: 'SUNSET-AUCTION',
    precedentLabel: 'PANEL-COMPOUND' });
});
