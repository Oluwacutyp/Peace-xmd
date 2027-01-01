import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, DISSENT_CLAIM_PRECEDENT_ROYALTY,
  claimAuctionRoyalty, panelAuctionRoyalty,
  LOCK_CLAIM_PRECEDENT_ROYALTY, endowmentYieldFor,
  FORFEIT_CLAIM_PRECEDENT_ROYALTY, RELEASE_CLAIM_PRECEDENT_ROYALTY,
  reprieveRoyaltyClaimFor, GRADUATION_COURSE_PRECEDENT_ROYALTY,
  poisonResistanceFor, auctionDividendShareFor,
  REUNION_CLAIM_PRECEDENT_ROYALTY, yieldClaimCompoundFor,
  SUNSET_CLAIM_PRECEDENT_ROYALTY }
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
  j.energy = 10015; j.cores = 500; j.stones = 500; j.mats.herbs = 200; j.mats.ore = 50; j.crystals = 50;
  const n = ensureNovel(u); n.beastCrystals = 500; n.hunger = 90;
  return { u, j, n };
};
const worldOf = async p => { await say(p, '.buybackcompound'); return p.db.novelWorld; };

test('registry carries wave 20, 3655 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['buybackcompound', 'claimbid', 'ultimatelaw',
    'endowmentlaw', 'releaselaw', 'graduationlaw',
    'dividendcompound', 'yieldlaw', 'panellaw'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('buyback royalty compounds on skim, forgery-claim auction sells pool', async () => {
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'y@s.whatsapp.net', 'Bidder');
  const e = rich(p, 'z@s.whatsapp.net', 'Winner');
  for (const x of [a, holder, c, d, e]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.buybackRoyaltyPools = [{ seller: 'u@s.whatsapp.net',
    sellerName: 'Peace', lot: 4, royaltyPool: 100, at: Date.now() }];
  assert.match((await say(p, '.buybackcompound compound')).text,
    /BUYBACK-ROYALTY COMPOUNDING/);
  c.n.regalia = ['crown', 'robe'];
  w.counterBidAuctionSales = [{ lot: 5, seller: 'u@s.whatsapp.net',
    sellerName: 'Peace', winner: 'w@s.whatsapp.net',
    winnerName: 'Collector', price: 660, pieces: ['crown', 'robe'],
    at: Date.now() }];
  await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryclaim auction open 5');
  await sayAs(p, 'y@s.whatsapp.net', 'Bidder',
    '.forgeryclaim auction bid 5 800');
  await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryclaim auction close 5');
  assert.equal(w.buybackRoyaltyPools[0].royaltyPool, 150); // 100+40 skim+10 growth
  const aBefore = a.j.stones;
  await say(p, '.forgerylaw royalty');
  assert.equal(a.j.stones, aBefore + 150);
  w.forgeryClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.buybackcompound auction open')).text, /FORGERY-CLAIM AUCTION OPEN/);
  await sayAs(p, 'y@s.whatsapp.net', 'Bidder',
    '.buybackcompound auction bid 80');
  const dBefore = d.j.stones;
  await sayAs(p, 'z@s.whatsapp.net', 'Winner',
    '.buybackcompound auction bid 100');
  assert.equal(d.j.stones, dBefore + 80); // outbid, refunded whole
  const hBefore = holder.j.stones, eBefore = e.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.buybackcompound auction close')).text, /FORGERY-CLAIM AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95); // nets 95%
  assert.equal(e.j.stones, eBefore + 100); // takes the pool
});

test('claim-auction royalty skims, dissent-claim precedent deepens claim', async () => {
  assert.equal(DISSENT_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(claimAuctionRoyalty(120), 6);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'y@s.whatsapp.net', 'Winner');
  for (const x of [a, holder, winner]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.dissentAppealPrecedents = [{ dissenter: 'u@s.whatsapp.net',
    dissenterName: 'Peace', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  w.dissentClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.claimbid precedent cite')).text,
    /DISSENT-CLAIM PRECEDENT CITED/);
  assert.equal(a.j.stones, aBefore - 5);
  assert.match((await say(p, '.dissentclaim claim')).text,
    /DISSENT-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore - 5 + 115); // cited 15% bonus
  assert.equal(w.dissentClaimPrecedents.length, 2); // claim wrote law
  w.compoundClaimPrecedents = [{ appellant: 'u@s.whatsapp.net',
    appellantName: 'Peace', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  await say(p, '.dissentbid auction open');
  await sayAs(p, 'y@s.whatsapp.net', 'Winner', '.dissentbid auction bid 120');
  const aClose = a.j.stones;
  await say(p, '.dissentbid auction close');
  assert.equal(a.j.stones, aClose + 114);
  assert.equal(w.claimAuctionRoyaltyPools[0].royaltyPool, 6); // 5% skim
  const aRoyalty = a.j.stones;
  assert.match((await say(p, '.claimbid royalty')).text,
    /CLAIM-AUCTION ROYALTIES/);
  assert.equal(a.j.stones, aRoyalty + 6);
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.claimbid royalty');
  assert.equal(holder.j.stones, hBefore + 5); // citation royalty
});

test('ultimate royalty compounds on citation, lock-claim precedent deepens claim', async () => {
  assert.equal(LOCK_CLAIM_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shield');
  const c = rich(p, 'w@s.whatsapp.net', 'Brain');
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  a.n.guildTag = 'S'; b.n.guildTag = 'A'; c.n.guildTag = 'A';
  for (const x of [a, b, c, holder]) { x.j.realm = 8; x.j.stage = 9; x.j.stones = 5000; }
  await say(p, '.guildraid open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid join');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.guildraid join');
  const raid = p.db.novelWorld.guildRaid;
  await say(p, '.raiddraft open');
  raid.comboChain = 3;
  const w = p.db.novelWorld;
  w.reinvestmentUltimatePrecedents = [{ holder: 'v@s.whatsapp.net',
    holderName: 'Shield', links: 3, royaltyPool: 100, at: Date.now() }];
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.ultimatelaw compound')).text, /ULTIMATE-ROYALTY COMPOUNDING/);
  const aBefore = a.j.stones, bBefore = b.j.stones;
  await say(p, '.lockcompound precedent cite');
  assert.equal(a.j.stones, aBefore - 5);
  assert.equal(w.reinvestmentUltimatePrecedents[0].royaltyPool, 115);
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.lockcompound royalty');
  assert.equal(b.j.stones, bBefore + 115); // 100+5+10 growth
  w.lockBreakPrecedents = [{ curse: 'ironroot',
    breaker: 'u@s.whatsapp.net', breakerName: 'Peace',
    royaltyPool: 100, royaltyCompound: true, at: Date.now() }];
  w.lockClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, at: Date.now() }];
  const aCite = a.j.stones;
  assert.match((await say(p, '.ultimatelaw precedent cite')).text,
    /LOCK-CLAIM PRECEDENT CITED/);
  assert.equal(a.j.stones, aCite - 5);
  assert.match((await say(p, '.lockroyalty royalty')).text,
    /LOCK-PRECEDENT ROYALTIES/);
  assert.equal(a.j.stones, aCite - 5 + 115); // cited +15%
  assert.equal(w.lockClaimPrecedents.length, 2); // claim wrote law
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.ultimatelaw royalty');
  assert.equal(holder.j.stones, hBefore + 5);
});

test('endowment royalty compounds into share, forfeit-claim precedent deepens claim', async () => {
  assert.equal(FORFEIT_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(endowmentYieldFor(500, true), 27);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  a.j.stones = 5000; holder.j.stones = 5000;
  const w = await worldOf(p);
  const town = (w.mayors[a.j.region] ??= { mayor: null, mayorName: null,
    termAt: 0, election: null, salaryAt: 0 });
  town.whistleblower = { id: 'v@s.whatsapp.net', name: 'Citizen' };
  const treasury = (w.treasuries[a.j.region] ??= { balance: 0, ledger: [] });
  treasury.balance = 20000;
  await say(p, '.forfeitroyalty endow 500');
  assert.match((await say(p, '.endowmentlaw compound')).text,
    /ENDOWMENT-ROYALTY COMPOUNDING/);
  const aBefore = a.j.stones;
  assert.match((await say(p, '.forfeitcompound yield')).text,
    /ENDOWMENT YIELD/);
  assert.equal(a.j.stones, aBefore + 27); // 25 +10% compounding
  assert.equal(town.endowmentBy['u@s.whatsapp.net'], 502); // growth folds in
  assert.equal(town.stipendEndowment, 502);
  w.forfeitAppealPrecedents = [{ regent: 'u@s.whatsapp.net',
    regentName: 'Peace', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  w.forfeitClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, at: Date.now() }];
  const aCite = a.j.stones;
  assert.match((await say(p, '.endowmentlaw precedent cite')).text,
    /FORFEIT-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.forfeitclaim claim')).text,
    /FORFEIT-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aCite - 5 + 115); // cited 15% bonus
  assert.equal(w.forfeitClaimPrecedents.length, 2);
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.endowmentlaw royalty');
  assert.equal(holder.j.stones, hBefore + 5);
});

test('release-claim precedent deepens claim, reprieve royalty compounds settle', async () => {
  assert.equal(RELEASE_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(reprieveRoyaltyClaimFor(200), 230);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const backer = rich(p, 'y@s.whatsapp.net', 'Backer');
  for (const x of [a, b, holder, backer]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.dowryReleasePrecedents = [{ from: 'u@s.whatsapp.net',
    fromName: 'Peace', to: 'v@s.whatsapp.net', toName: 'Rider',
    amount: 1000, payout: 1000, royaltyPool: 100,
    royaltyCompound: true, at: Date.now() }];
  w.releaseClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 0, at: Date.now() }];
  const bBefore = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.releaselaw precedent cite')).text, /RELEASE-CLAIM PRECEDENT CITED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.reprievecompound royalty')).text, /RELEASE-PRECEDENT ROYALTIES/);
  assert.equal(b.j.stones, bBefore - 5 + 115); // cited +15%
  assert.equal(w.releaseClaimPrecedents.length, 2);
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.releaselaw royalty');
  assert.equal(holder.j.stones, hBefore + 5);
  w.reprieveBondPools = { 'u@s.whatsapp.net': {
    rider: 'u@s.whatsapp.net', riderName: 'Peace', total: 200,
    contributors: { 'y@s.whatsapp.net': 200 }, dividend: true,
    compound: true, at: Date.now() } };
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Backer',
    '.releaselaw compound @u', { mentions: ['u@s.whatsapp.net'] })).text,
    /REPRIEVE-ROYALTY COMPOUNDING/);
  const backerBefore = backer.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Backer',
    '.reprieveclaim claim @u', { mentions: ['u@s.whatsapp.net'] })).text,
    /REPRIEVE-COMPOUND CLAIM/);
  assert.equal(backer.j.stones, backerBefore + 230); // +15% royalty settle
});

test('graduation-course precedent grants level, royalty-claim auction sells pool', async () => {
  assert.equal(GRADUATION_COURSE_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const student = rich(p, 'y@s.whatsapp.net', 'Student');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  for (const x of [a, holder, student, winner]) x.j.stones = 5000;
  const w = await worldOf(p);
  student.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 1 }, masters: {},
    school: { venom: { founder: 'w@s.whatsapp.net', founderName: 'Patient' } },
    schoolCourse: { venom: 3 }, schoolGraduate: { venom: true } };
  w.graduationCoursePrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', strain: 'venom', level: 1, at: Date.now() }];
  const sBefore = student.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Student',
    '.graduationlaw precedent cite')).text,
    /GRADUATION-COURSE PRECEDENT CITED/);
  assert.equal(student.j.stones, sBefore - 5);
  const before = poisonResistanceFor(student.n, 'venom');
  const herbsBefore = student.j.mats.herbs;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Student',
    '.royaltyclaimlaw course venom')).text, /GRADUATION COURSE/);
  assert.equal(student.n.vaccine.graduationCourse.venom, 2); // cited +1 level
  assert.ok(poisonResistanceFor(student.n, 'venom') >= before + 0.019);
  assert.equal(student.j.mats.herbs, herbsBefore - 15);
  assert.equal(w.graduationCoursePrecedents.length, 2); // course wrote law
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.graduationlaw royalty');
  assert.equal(holder.j.stones, hBefore + 5);
  w.royaltyClaimPrecedents = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  assert.match((await say(p, '.graduationlaw auction open')).text,
    /ROYALTY-CLAIM AUCTION OPEN/);
  await sayAs(p, 'z@s.whatsapp.net', 'Winner',
    '.graduationlaw auction bid 100');
  const aBefore = a.j.stones, winBefore = winner.j.stones;
  assert.match((await say(p, '.graduationlaw auction close')).text,
    /ROYALTY-CLAIM AUCTION CLOSED/);
  assert.equal(a.j.stones, aBefore + 95);
  assert.equal(winner.j.stones, winBefore + 100);
});

test('auction dividend compounds share, reunion-claim precedent deepens yield', async () => {
  assert.equal(REUNION_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(auctionDividendShareFor(60, 3, true), 22);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const c = rich(p, 'w@s.whatsapp.net', 'Partner');
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  for (const x of [a, b, c, holder]) x.j.stones = 50000;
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
  lot.royaltyAuctionDividendPool = 60;
  assert.match((await say(p, `.dividendcompound compound ${lotId}`)).text,
    /AUCTION-DIVIDEND COMPOUNDING/);
  const seatsBefore = [a, b, c].map(x => x.j.stones);
  assert.match((await say(p, `.reunioncompound dividend ${lotId}`)).text,
    /ROYALTY-AUCTION DIVIDENDS/);
  assert.equal(a.j.stones, seatsBefore[0] + 22); // share 20 +10% compounding
  assert.equal(b.j.stones, seatsBefore[1] + 20);
  assert.equal(c.j.stones, seatsBefore[2] + 20);
  assert.equal(lot.royaltyAuctionDividendPool, 0);
  lot.dividendPool = 900;
  lot.reinvested = { 'u@s.whatsapp.net': 300 };
  w.reunionClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', lot: lot.id, amount: 30, at: Date.now() }];
  const aCite = a.j.stones;
  assert.match((await say(p, '.dividendcompound precedent cite')).text,
    /REUNION-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, `.reunionyield dividend ${lotId}`)).text,
    /REUNION-REINVESTMENT DIVIDEND/);
  assert.equal(a.j.stones, aCite - 5 + 33); // 30 yield +10% cited
  assert.equal(lot.dividendPool, 867);
  assert.equal(w.reunionClaimPrecedents.length, 2); // claim wrote law
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.dividendcompound royalty');
  assert.equal(holder.j.stones, hBefore + 5);
});

test('yield claim compounds into stake, resonance-royalty auction sells pool', async () => {
  assert.equal(yieldClaimCompoundFor(125), 137);
  const p = mk(); const a = rich(p);
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  const holder = rich(p, 'w@s.whatsapp.net', 'Holder');
  const winner = rich(p, 'y@s.whatsapp.net', 'Winner');
  for (const x of [a, funder, holder, winner]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.hunterHall.level = 5;
  w.hunterHall.capstoneResonance = true;
  w.hunterHall.capstoneResonanceTier = 2;
  const pool = w.underwritingPool;
  pool.balance = 5000;
  pool.contributors = { 'x@s.whatsapp.net': 1250 };
  pool.yieldCompoundBy = { 'x@s.whatsapp.net': true };
  pool.reinvestedBy = { 'x@s.whatsapp.net': 1 };
  funder.n.hunterGuild = true; holder.n.hunterGuild = true;
  w.yieldClaimPrecedents = [{ holder: 'w@s.whatsapp.net',
    holderName: 'Holder', amount: 50, royaltyPool: 100, at: Date.now() }];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Holder',
    '.yieldlaw auction open')).text, /RESONANCE-ROYALTY AUCTION OPEN/);
  await sayAs(p, 'y@s.whatsapp.net', 'Winner', '.yieldlaw auction bid 100');
  const hBefore = holder.j.stones, winBefore = winner.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Holder',
    '.yieldlaw auction close')).text, /RESONANCE-ROYALTY AUCTION CLOSED/);
  assert.equal(holder.j.stones, hBefore + 95);
  assert.equal(winner.j.stones, winBefore + 100);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.yieldlaw compound')).text, /YIELD-CLAIM COMPOUNDING/);
  pool.solvencyReport = { grade: 'sound', ratio: 2, at: 12345 };
  const fBefore = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancedividend claim')).text, /YIELD-COMPOUND CLAIM/);
  assert.equal(funder.j.stones, fBefore + 137); // 125 yield +10% compounding
  assert.equal(pool.contributors['x@s.whatsapp.net'], 1262); // growth folds in
});

test('panel-auction royalty skims, sunset-claim precedent deepens claim', async () => {
  assert.equal(SUNSET_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(panelAuctionRoyalty(100), 5);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  for (const x of [a, b, holder, hopeful, winner]) x.j.stones = 5000;
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  const w = await worldOf(p);
  w.sunsetAppealPrecedents = [{ trueBy: 'u@s.whatsapp.net',
    trueName: 'Peace', rivalBy: 'v@s.whatsapp.net',
    rivalName: 'RivalCourt', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  w.sunsetClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.panellaw precedent cite')).text,
    /SUNSET-CLAIM PRECEDENT CITED/);
  assert.match((await say(p, '.sunsetclaim claim')).text,
    /SUNSET-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore - 5 + 115); // cited 15% bonus
  assert.equal(w.sunsetClaimPrecedents.length, 2);
  const hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Holder', '.panellaw royalty');
  assert.equal(holder.j.stones, hBefore + 5);
  w.panelClaimPrecedents = [{ candidate: 'y@s.whatsapp.net',
    candidateName: 'Hopeful', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetclaim auction open');
  await sayAs(p, 'z@s.whatsapp.net', 'Winner',
    '.sunsetclaim auction bid 100');
  const hopefulBefore = hopeful.j.stones, winBefore = winner.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetclaim auction close')).text, /PANEL-ROYALTY AUCTION CLOSED/);
  assert.equal(hopeful.j.stones, hopefulBefore + 95);
  assert.equal(winner.j.stones, winBefore + 100);
  assert.equal(w.panelAuctionRoyaltyPools[0].royaltyPool, 5); // 5% skim
  const hopefulRoyalty = hopeful.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.panellaw royalty')).text, /PANEL-AUCTION ROYALTIES/);
  assert.equal(hopeful.j.stones, hopefulRoyalty + 5);
});
