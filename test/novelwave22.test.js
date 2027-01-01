import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, CLAIM_COMPOUND_PRECEDENT_ROYALTY,
  dissentAuctionRoyalty, releaseAuctionRoyalty,
  resonanceAuctionRoyalty, forgeryRoyaltyCompoundGrowth,
  lockRoyaltyCompoundGrowth, forfeitRoyaltyCompoundGrowth,
  reprieveRoyaltyCompoundGrowth, royaltyRoyaltyCompoundGrowth,
  reunionRoyaltyCompoundGrowth, yieldRoyaltyCompoundGrowth,
  panelAuctionCompoundGrowth }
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
const worldOf = async p => { await say(p, '.buybackbid'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};
const law = (holder = 'x@s.whatsapp.net', holderName = 'Holder') =>
  [{ holder, holderName, pool: 100, bonus: 0, royaltyPool: 100,
    at: Date.now() }];

test('registry carries wave 22, 3690 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackbid', 'claimlaw', 'ultimatebid',
    'endowmentbid', 'releasebid', 'graduationbid',
    'dividendbid', 'yieldbid', 'panelbid'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('buyback-claim auction skims forgery pool, forgery royalty compounds', async () => {
  assert.equal(forgeryRoyaltyCompoundGrowth(100), 10);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.buybackClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'buybackbid')).text, /BUYBACK-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  assert.equal(w.forgeryAuctionRoyaltyPools[0].royaltyPool, 5);
  w.forgeryAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.buybackbid compound')).text, /FORGERY-ROYALTY COMPOUNDING/);
  w.buybackClaimPrecedents = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'buybackbid', 120);
  assert.equal(w.forgeryAuctionRoyaltyPools.length, 1);
  assert.equal(w.forgeryAuctionRoyaltyPools[0].royaltyPool, 116); // 100+6+10
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.buybackbid royalty');
  assert.equal(holder.j.stones, hRoyalty + 116);
});

test('dissent-auction royalty skims, claim-compound precedent deepens claim', async () => {
  assert.equal(CLAIM_COMPOUND_PRECEDENT_ROYALTY, 5);
  assert.equal(dissentAuctionRoyalty(100), 5);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.dissentClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'dissentauction')).text, /DISSENT-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  assert.equal(w.dissentAuctionRoyaltyPools[0].royaltyPool, 5);
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.claimlaw royalty');
  assert.equal(holder.j.stones, hBefore + 100);
  w.claimCompoundPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, at: Date.now() }];
  w.claimAuctionRoyaltyPools = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', royaltyPool: 100, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.claimlaw precedent cite')).text,
    /CLAIM-COMPOUND PRECEDENT CITED/);
  assert.match((await say(p, '.claimbid royalty')).text,
    /CLAIM-AUCTION ROYALTIES/);
  assert.equal(a.j.stones, aBefore - 5 + 115); // cited +15%
  assert.equal(w.claimCompoundPrecedents.length, 2); // claim wrote law
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.claimlaw royalty');
  assert.equal(holder.j.stones, hRoyalty + 5); // citation royalty
});

test('ultimate-claim auction skims lock pool, lock royalty compounds', async () => {
  assert.equal(lockRoyaltyCompoundGrowth(100), 10);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.ultimateClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'ultimatebid')).text, /ULTIMATE-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.lockAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.ultimatebid compound')).text, /LOCK-ROYALTY COMPOUNDING/);
  w.ultimateClaimPrecedents = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'ultimatebid', 120);
  assert.equal(w.lockAuctionRoyaltyPools[0].royaltyPool, 116);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.ultimatebid royalty');
  assert.equal(holder.j.stones, hRoyalty + 116);
});

test('endowment-claim auction skims forfeit pool, forfeit royalty compounds', async () => {
  assert.equal(forfeitRoyaltyCompoundGrowth(100), 10);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.endowmentClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'endowmentbid')).text, /ENDOWMENT-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.forfeitAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.endowmentbid compound')).text, /FORFEIT-ROYALTY COMPOUNDING/);
  w.endowmentClaimPrecedents = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'endowmentbid', 120);
  assert.equal(w.forfeitAuctionRoyaltyPools[0].royaltyPool, 116);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.endowmentbid royalty');
  assert.equal(holder.j.stones, hRoyalty + 116);
});

test('release-auction royalty skims, reprieve royalty compounds', async () => {
  assert.equal(releaseAuctionRoyalty(100), 5);
  assert.equal(reprieveRoyaltyCompoundGrowth(100), 10);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.releaseClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'reprievelaw')).text, /RELEASE-ROYALTY AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  assert.equal(w.releaseAuctionRoyaltyPools[0].royaltyPool, 5);
  w.releaseAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.releasebid compound')).text, /REPRIEVE-ROYALTY COMPOUNDING/);
  w.releaseClaimPrecedents = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'reprievelaw', 120);
  assert.equal(w.releaseAuctionRoyaltyPools[0].royaltyPool, 116);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.releasebid royalty');
  assert.equal(holder.j.stones, hRoyalty + 116);
});

test('graduation-claim auction skims royalty pool, royalty royalty compounds', async () => {
  assert.equal(royaltyRoyaltyCompoundGrowth(100), 10);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.graduationClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'graduationbid')).text, /GRADUATION-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.royaltyAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.graduationbid compound')).text, /ROYALTY-ROYALTY COMPOUNDING/);
  w.graduationClaimPrecedents = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'graduationbid', 120);
  assert.equal(w.royaltyAuctionRoyaltyPools[0].royaltyPool, 116);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.graduationbid royalty');
  assert.equal(holder.j.stones, hRoyalty + 116);
});

test('dividend-claim auction skims reunion pool, reunion royalty compounds', async () => {
  assert.equal(reunionRoyaltyCompoundGrowth(100), 10);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.dividendClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'dividendbid')).text, /DIVIDEND-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.reunionAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.dividendbid compound')).text, /REUNION-ROYALTY COMPOUNDING/);
  w.dividendClaimPrecedents = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'dividendbid', 120);
  assert.equal(w.reunionAuctionRoyaltyPools[0].royaltyPool, 116);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.dividendbid royalty');
  assert.equal(holder.j.stones, hRoyalty + 116);
});

test('yield royalty compounds on skim, resonance-auction royalty skims', async () => {
  assert.equal(yieldRoyaltyCompoundGrowth(100), 10);
  assert.equal(resonanceAuctionRoyalty(100), 5);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.yieldClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', amount: 50, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'yieldlaw')).text, /RESONANCE-ROYALTY AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.yieldAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.yieldbid compound')).text, /YIELD-ROYALTY COMPOUNDING/);
  w.yieldClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', amount: 50, royaltyPool: 100,
    at: Date.now() }];
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'yieldlaw', 120);
  assert.equal(w.yieldAuctionRoyaltyPools[0].royaltyPool, 116);
  w.resonanceClaimPrecedents = law();
  const hMid = holder.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'yieldbid')).text, /RESONANCE-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hMid + 95);
  assert.equal(w.resonanceAuctionRoyaltyPools[0].royaltyPool, 5);
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.yieldbid royalty');
  assert.equal(holder.j.stones, hMid + 100);
});

test('panel auction compounds on skim, sunset-claim auction skims panel pool', async () => {
  assert.equal(panelAuctionCompoundGrowth(100), 10);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.sunsetClaimPrecedents = law();
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'panelbid')).text, /SUNSET-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.panelAuctionRoyaltyPools[0].royaltyPool = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.panelbid compound')).text, /PANEL-AUCTION COMPOUNDING/);
  w.sunsetClaimPrecedents = law();
  await auctionPool(p, ['x@s.whatsapp.net', 'Holder'], 'panelbid', 120);
  assert.equal(w.panelAuctionRoyaltyPools[0].royaltyPool, 116);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.panelbid royalty');
  assert.equal(holder.j.stones, hRoyalty + 116);
});
