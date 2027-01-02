import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, BUYBACK_CLAIM_PRECEDENT_ROYALTY,
  forgeryAuctionRoyalty, claimRoyaltyCompoundGrowth,
  ULTIMATE_CLAIM_PRECEDENT_ROYALTY,
  ENDOWMENT_CLAIM_PRECEDENT_ROYALTY,
  REPRIEVE_CLAIM_PRECEDENT_ROYALTY, citedClaimBonusFor,
  GRADUATION_CLAIM_PRECEDENT_ROYALTY, royaltyAuctionRoyalty,
  reunionAuctionRoyalty, DIVIDEND_CLAIM_PRECEDENT_ROYALTY,
  RESONANCE_CLAIM_PRECEDENT_ROYALTY, yieldAuctionRoyalty,
  sunsetAuctionRoyalty }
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
const worldOf = async p => { await say(p, '.forgerybid'); return p.db.novelWorld; };
const auctionPool = async (p, opener, cmd, bid = 100) => {
  assert.match((await sayAs(p, opener[0], opener[1],
    `.${cmd} auction open`)).text, /AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', `.${cmd} auction bid ${bid}`);
  return sayAs(p, opener[0], opener[1], `.${cmd} auction close`);
};

test('registry carries wave 21, 3694 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerybid', 'dissentauction', 'lockbid',
    'forfeitbid', 'reprievelaw', 'royaltybid',
    'reunionbid', 'resonancelaw', 'sunsetbid'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-auction royalty skims, buyback-claim precedent deepens claim', async () => {
  assert.equal(BUYBACK_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(forgeryAuctionRoyalty(100), 5);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.forgeryClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'buybackcompound')).text, /FORGERY-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore); // -100 bid +100 pool
  assert.equal(w.forgeryAuctionRoyaltyPools[0].royaltyPool, 5);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.forgerybid royalty')).text, /FORGERY-AUCTION ROYALTIES/);
  assert.equal(holder.j.stones, hBefore + 100);
  w.buybackClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, at: Date.now() }];
  w.buybackRoyaltyPools = [{ seller: 'u@s.whatsapp.net',
    sellerName: 'Peace', lot: 4, royaltyPool: 100, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.forgerybid precedent cite')).text,
    /BUYBACK-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.forgerylaw royalty')).text,
    /FORGERY-LAW ROYALTIES/);
  assert.equal(a.j.stones, aBefore - 5 + 115); // cited +15%
  assert.equal(w.buybackClaimPrecedents.length, 2); // claim wrote law
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.forgerybid royalty');
  assert.equal(holder.j.stones, hRoyalty + 5); // citation royalty
});

test('dissent-claim auction sells pool, claim royalty compounds on skim', async () => {
  assert.equal(claimRoyaltyCompoundGrowth(100), 10);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.dissentClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'dissentauction')).text, /DISSENT-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.claimAuctionRoyaltyPools = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', royaltyPool: 100, at: Date.now() }];
  assert.match((await say(p, '.dissentauction compound')).text,
    /CLAIM-ROYALTY COMPOUNDING/);
  w.compoundClaimPrecedents = [{ appellant: 'u@s.whatsapp.net',
    appellantName: 'Peace', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  await say(p, '.dissentbid auction open');
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', '.dissentbid auction bid 120');
  const aClose = a.j.stones;
  await say(p, '.dissentbid auction close');
  assert.equal(a.j.stones, aClose + 114);
  assert.equal(w.claimAuctionRoyaltyPools[0].royaltyPool, 116); // 100+6+10
  const aRoyalty = a.j.stones;
  await say(p, '.claimbid royalty');
  assert.equal(a.j.stones, aRoyalty + 116);
});

test('lock-claim auction sells pool, ultimate-claim precedent deepens claim', async () => {
  assert.equal(ULTIMATE_CLAIM_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.lockClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'lockbid')).text, /LOCK-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.ultimateClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, at: Date.now() }];
  w.reinvestmentUltimatePrecedents = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', links: 3, royaltyPool: 100, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.lockbid precedent cite')).text,
    /ULTIMATE-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.lockcompound royalty')).text,
    /REINVESTMENT-ULTIMATE ROYALTIES/);
  assert.equal(a.j.stones, aBefore - 5 + 115);
  assert.equal(w.ultimateClaimPrecedents.length, 2);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.lockbid royalty');
  assert.equal(holder.j.stones, hRoyalty + 5);
});

test('forfeit-claim auction sells pool, endowment-claim precedent deepens yield', async () => {
  assert.equal(ENDOWMENT_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(citedClaimBonusFor(25), 3);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.forfeitClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'forfeitbid')).text, /FORFEIT-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  const town = (w.mayors[a.j.region] ??= { mayor: null, mayorName: null,
    termAt: 0, election: null, salaryAt: 0 });
  town.whistleblower = { id: 'v@s.whatsapp.net', name: 'Citizen' };
  const treasury = (w.treasuries[a.j.region] ??= { balance: 0, ledger: [] });
  treasury.balance = 20000;
  await say(p, '.forfeitroyalty endow 500');
  w.endowmentClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 25, bonus: 0, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.forfeitbid precedent cite')).text,
    /ENDOWMENT-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.forfeitcompound yield')).text,
    /ENDOWMENT YIELD/);
  assert.equal(a.j.stones, aBefore - 5 + 28); // 25 +15% cited
  assert.equal(w.endowmentClaimPrecedents.length, 2);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.forfeitbid royalty');
  assert.equal(holder.j.stones, hRoyalty + 5);
});

test('reprieve-claim precedent deepens settle, release-royalty auction sells pool', async () => {
  assert.equal(REPRIEVE_CLAIM_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.releaseClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'reprievelaw')).text, /RELEASE-ROYALTY AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  w.reprieveClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 200, bonus: 0, at: Date.now() }];
  w.reprieveBondPools = { 'u@s.whatsapp.net': {
    rider: 'u@s.whatsapp.net', riderName: 'Peace', total: 200,
    contributors: { 'u@s.whatsapp.net': 200 }, dividend: true,
    compound: true, royaltyCompound: true, at: Date.now() } };
  const aBefore = a.j.stones;
  assert.match((await say(p, '.reprievelaw precedent cite')).text,
    /REPRIEVE-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.reprieveclaim claim')).text,
    /REPRIEVE-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore - 5 + 260); // 230 royalty +30 cited
  assert.equal(w.reprieveClaimPrecedents.length, 2);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.reprievelaw royalty');
  assert.equal(holder.j.stones, hRoyalty + 5);
});

test('royalty-auction royalty skims, graduation-claim precedent deepens claim', async () => {
  assert.equal(GRADUATION_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(royaltyAuctionRoyalty(100), 5);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.royaltyClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'graduationlaw')).text, /ROYALTY-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  assert.equal(w.royaltyAuctionRoyaltyPools[0].royaltyPool, 5);
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.royaltybid royalty');
  assert.equal(holder.j.stones, hBefore + 100);
  w.graduationClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, at: Date.now() }];
  w.graduationCoursePrecedents = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', strain: 'venom', level: 1, royaltyPool: 100,
    at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.royaltybid precedent cite')).text,
    /GRADUATION-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.graduationlaw royalty')).text,
    /GRADUATION-COURSE ROYALTIES/);
  assert.equal(a.j.stones, aBefore - 5 + 115);
  assert.equal(w.graduationClaimPrecedents.length, 2);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.royaltybid royalty');
  assert.equal(holder.j.stones, hRoyalty + 5);
});

test('reunion-auction royalty pools for opener, dividend-claim precedent deepens share', async () => {
  assert.equal(reunionAuctionRoyalty(120), 6);
  assert.equal(DIVIDEND_CLAIM_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const c = rich(p, 'w@s.whatsapp.net', 'Partner');
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const bidder = rich(p, 'y@s.whatsapp.net', 'Bidder');
  for (const x of [a, b, c, holder, bidder]) x.j.stones = 50000;
  a.n.offspring = [
    { name: 'Circle', form: 'Origin-Void Dragon of the First Nothing',
      gen: 10, lineage: 'apex+mystic', parents: ['A', 'B'], power: 20000,
      xp: 0, evolutions: 1, branch2: 'originvoid' },
  ];
  const lotId = (await say(p, '.gen10syndicate list 11000')).text
    .match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.gen10syndicate join ${lotId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Partner', `.gen10syndicate join ${lotId}`);
  const w = p.db.novelWorld;
  const lot = w.studSyndicates.find(l => l.id === Number(lotId));
  lot.feeRoyaltyPool = 100;
  await say(p, `.reunionyield auction open ${lotId}`);
  await sayAs(p, 'y@s.whatsapp.net', 'Bidder',
    `.reunionyield auction bid ${lotId} 120`);
  assert.match((await say(p, `.reunionyield auction close ${lotId}`)).text,
    /ROYALTY AUCTION CLOSED/);
  assert.equal(lot.royaltyAuctionDividendPool, 6);
  assert.equal(w.reunionAuctionRoyaltyPools[0].royaltyPool, 6);
  const aRoyalty = a.j.stones;
  assert.match((await say(p, '.reunionbid royalty')).text,
    /REUNION-AUCTION ROYALTIES/);
  assert.equal(a.j.stones, aRoyalty + 6);
  w.dividendClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', lot: lot.id, pool: 20, bonus: 0,
    at: Date.now() }];
  lot.royaltyAuctionDividendPool = 60;
  const seatsBefore = [a, b, c].map(x => x.j.stones);
  assert.match((await say(p, '.reunionbid precedent cite')).text,
    /DIVIDEND-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, `.reunioncompound dividend ${lotId}`)).text,
    /ROYALTY-AUCTION DIVIDENDS/);
  assert.equal(a.j.stones, seatsBefore[0] - 5 + 23); // share 20 +15%
  assert.equal(b.j.stones, seatsBefore[1] + 20);
  assert.equal(c.j.stones, seatsBefore[2] + 20);
  assert.equal(w.dividendClaimPrecedents.length, 2);
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.reunionbid royalty');
  assert.equal(holder.j.stones, hBefore + 5);
});

test('resonance-claim precedent deepens claim, yield-auction royalty skims', async () => {
  assert.equal(RESONANCE_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(yieldAuctionRoyalty(100), 5);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.yieldClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', amount: 50, royaltyPool: 100, at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Holder'],
    'yieldlaw')).text, /RESONANCE-ROYALTY AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  assert.equal(w.yieldAuctionRoyaltyPools[0].royaltyPool, 5);
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.resonancelaw royalty');
  assert.equal(holder.j.stones, hBefore + 100);
  const pool = w.underwritingPool;
  pool.balance = 5000;
  pool.contributors = { 'u@s.whatsapp.net': 1250 };
  pool.resonanceCompoundBy = { 'u@s.whatsapp.net': true };
  a.n.hunterGuild = true;
  w.resonanceClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 125, bonus: 0, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.resonancelaw precedent cite')).text,
    /RESONANCE-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.resonanceclaim claim')).text,
    /RESONANCE-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore - 5 + 143); // 125 +15% cited
  assert.equal(pool.contributors['u@s.whatsapp.net'], 1125);
  assert.equal(pool.balance, 4857);
  assert.equal(w.resonanceClaimPrecedents.length, 2);
  const hRoyalty = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.resonancelaw royalty');
  assert.equal(holder.j.stones, hRoyalty + 5);
});

test('sunset-auction royalty skims panel-claim auction', async () => {
  assert.equal(sunsetAuctionRoyalty(100), 5);
  const p = mk(); rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Hopeful');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  const w = await worldOf(p);
  w.panelClaimPrecedents = [{ candidate: 'x@s.whatsapp.net',
    candidateName: 'Hopeful', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await auctionPool(p, ['x@s.whatsapp.net', 'Hopeful'],
    'sunsetbid')).text, /PANEL-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore);
  assert.equal(w.sunsetAuctionRoyaltyPools[0].royaltyPool, 5);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Hopeful',
    '.sunsetbid royalty')).text, /SUNSET-AUCTION ROYALTIES/);
  assert.equal(holder.j.stones, hBefore + 100);
});
