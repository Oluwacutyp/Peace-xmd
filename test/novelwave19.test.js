import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, FORGERY_CLAIM_PRECEDENT_ROYALTY,
  buybackAuctionRoyalty, royaltyPoolAuctionNet,
  REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY, endowmentAuctionNet,
  reprieveCompoundClaimFor, ROYALTY_CLAIM_PRECEDENT_ROYALTY,
  GRADUATION_COURSE_MAX, GRADUATION_COURSE_RESISTANCE,
  poisonResistanceFor, reunionYieldFor, royaltyAuctionDividend,
  resonanceCompoundClaimFor }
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
const worldOf = async p => { await say(p, '.forgerylaw'); return p.db.novelWorld; };

test('registry carries wave 19, 3666 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerylaw', 'dissentbid', 'lockcompound',
    'forfeitclaim', 'reprieveclaim', 'royaltyclaimlaw',
    'reunioncompound', 'resonanceclaim', 'sunsetclaim'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery-claim precedent deepens claim, buyback auction pays royalty', async () => {
  assert.equal(FORGERY_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(buybackAuctionRoyalty(800), 40);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'y@s.whatsapp.net', 'Bidder');
  for (const x of [a, holder, c, d]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.forgeryAppealPrecedents = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', piece: 'crown', royaltyPool: 100,
    royaltyCompound: true, at: Date.now() }];
  w.forgeryClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, at: Date.now() }];
  const aBefore = a.j.stones, hBefore = holder.j.stones;
  assert.match((await say(p, '.forgerylaw precedent cite')).text,
    /FORGERY-CLAIM PRECEDENT CITED/);
  assert.equal(a.j.stones, aBefore - 5);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.forgerylaw royalty')).text, /FORGERY-LAW ROYALTIES/);
  assert.equal(holder.j.stones, hBefore + 5);
  assert.match((await say(p, '.forgeryclaim claim')).text,
    /FORGERY-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore - 5 + 115); // cited 15% bonus
  assert.equal(w.forgeryClaimPrecedents.length, 2); // claim wrote law
  c.n.regalia = ['crown', 'robe'];
  w.counterBidAuctionSales = [{ lot: 5, seller: 'u@s.whatsapp.net',
    sellerName: 'Peace', winner: 'w@s.whatsapp.net',
    winnerName: 'Collector', price: 660, pieces: ['crown', 'robe'],
    at: Date.now() }];
  await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryclaim auction open 5');
  await sayAs(p, 'y@s.whatsapp.net', 'Bidder',
    '.forgeryclaim auction bid 5 800');
  const cBefore = c.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryclaim auction close 5')).text, /BUYBACK AUCTION CLOSED/);
  assert.equal(c.j.stones, cBefore + 760);
  assert.equal(w.buybackRoyaltyPools[0].royaltyPool, 40); // 5% skim
  const aRoyalty = a.j.stones;
  assert.match((await say(p, '.forgerylaw royalty')).text,
    /FORGERY-LAW ROYALTIES/);
  assert.equal(a.j.stones, aRoyalty + 40);
});

test('dissent-claim compounding grows pool, claim-royalty auction sells it', async () => {
  assert.equal(royaltyPoolAuctionNet(120), 114);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'x@s.whatsapp.net', 'Bidder');
  const c = rich(p, 'y@s.whatsapp.net', 'Winner');
  for (const x of [a, b, c]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.compoundClaimPrecedents = [{ appellant: 'u@s.whatsapp.net',
    appellantName: 'Peace', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  assert.match((await say(p, '.dissentbid compound')).text,
    /DISSENT-CLAIM COMPOUNDING/);
  w.precedents = [{ lot: 9, outcome: 'overturned',
    appellant: 'u@s.whatsapp.net', appellantName: 'Peace',
    winnerName: 'Winner', chain: 2, citations: 0, chained: true,
    royaltyPool: 100, royaltyCompound: true, at: Date.now() }];
  const aBefore = a.j.stones;
  await say(p, '.dissentcompound precedent cite');
  assert.equal(a.j.stones, aBefore - 5);
  assert.equal(w.compoundClaimPrecedents[0].royaltyPool, 115); // 100+5+10
  assert.match((await say(p, '.dissentbid auction open')).text,
    /CLAIM-ROYALTY AUCTION OPEN/);
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder', '.dissentbid auction bid 100');
  const bBefore = b.j.stones;
  await sayAs(p, 'y@s.whatsapp.net', 'Winner', '.dissentbid auction bid 120');
  assert.equal(b.j.stones, bBefore + 100); // outbid, refunded whole
  const aClose = a.j.stones, cBefore = c.j.stones;
  assert.match((await say(p, '.dissentbid auction close')).text,
    /CLAIM-ROYALTY AUCTION CLOSED/);
  assert.equal(a.j.stones, aClose + 114); // nets 95% of 120
  assert.equal(c.j.stones, cBefore + 115); // takes the pool
  assert.equal(w.compoundClaimPrecedents[0].royaltyPool, 0);
});

test('lock-royalty compounding grows pool, ultimate precedent primes deeper', async () => {
  assert.equal(REINVESTMENT_ULTIMATE_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shield');
  const c = rich(p, 'w@s.whatsapp.net', 'Brain');
  a.n.guildTag = 'S'; b.n.guildTag = 'A'; c.n.guildTag = 'A';
  for (const x of [a, b, c]) { x.j.realm = 8; x.j.stage = 9; x.j.stones = 5000; }
  await say(p, '.guildraid open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid join');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.guildraid join');
  const raid = p.db.novelWorld.guildRaid;
  await say(p, '.raiddraft open');
  raid.lockedCurses = ['ironroot'];
  p.db.novelWorld.lockBreakPrecedents = [{ curse: 'ironroot',
    breaker: 'v@s.whatsapp.net', breakerName: 'Shield',
    royaltyPool: 100, at: Date.now() }];
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.lockcompound compound')).text, /LOCK-ROYALTY COMPOUNDING/);
  const aBefore = a.j.stones, bBefore = b.j.stones;
  await say(p, '.lockprecedent cite');
  assert.equal(a.j.stones, aBefore - 5);
  assert.equal(p.db.novelWorld.lockBreakPrecedents[0].royaltyPool, 115);
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.lockroyalty royalty');
  assert.equal(b.j.stones, bBefore + 115);
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.lockbreak break ironroot');
  p.db.novelWorld.reinvestmentUltimatePrecedents = [{
    holder: 'w@s.whatsapp.net', holderName: 'Brain', links: 3,
    at: Date.now() }];
  raid.comboChain = 3; raid.ultCharge = 6;
  raid.hp = 100000; raid.maxHp = 100000;
  raid.roles = { 'u@s.whatsapp.net': 'vanguard',
    'v@s.whatsapp.net': 'support', 'w@s.whatsapp.net': 'tactician' };
  const aCite = a.j.stones, cBefore = c.j.stones;
  assert.match((await say(p, '.lockcompound precedent cite')).text,
    /REINVESTMENT-ULTIMATE PRECEDENT CITED/);
  assert.equal(a.j.stones, aCite - 5);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain',
    '.lockcompound royalty')).text, /REINVESTMENT-ULTIMATE ROYALTIES/);
  assert.equal(c.j.stones, cBefore + 5);
  assert.match((await say(p, '.lockroyalty ultimate')).text,
    /REINVESTMENT ULTIMATE PRIMED/);
  assert.equal(raid.reinvestmentUltimate, 4); // cited +1 link
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /reinvestment ultimate folded in/);
  assert.equal(raid.hp, 100000 - 2040); // 1700 raw +20%
  assert.equal(p.db.novelWorld.reinvestmentUltimatePrecedents.length, 2);
});

test('forfeit-compound claim pays bonus, endowment auction transfers share', async () => {
  assert.equal(endowmentAuctionNet(500), 475);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'x@s.whatsapp.net', 'Bidder');
  const c = rich(p, 'y@s.whatsapp.net', 'Winner');
  for (const x of [a, b, c]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.forfeitAppealPrecedents = [{ regent: 'u@s.whatsapp.net',
    regentName: 'Peace', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.forfeitclaim claim')).text,
    /FORFEIT-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore + 110);
  const town = (w.mayors[a.j.region] ??= { mayor: null, mayorName: null,
    termAt: 0, election: null, salaryAt: 0 });
  town.whistleblower = { id: 'v@s.whatsapp.net', name: 'Citizen' };
  const treasury = (w.treasuries[a.j.region] ??= { balance: 0, ledger: [] });
  treasury.balance = 20000;
  await say(p, '.forfeitroyalty endow 500');
  assert.match((await say(p, '.forfeitclaim auction open')).text,
    /ENDOWMENT AUCTION OPEN/);
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder', '.forfeitclaim auction bid 400');
  const bBefore = b.j.stones;
  await sayAs(p, 'y@s.whatsapp.net', 'Winner', '.forfeitclaim auction bid 500');
  assert.equal(b.j.stones, bBefore + 400); // outbid, refunded whole
  const aClose = a.j.stones;
  assert.match((await say(p, '.forfeitclaim auction close')).text,
    /ENDOWMENT AUCTION CLOSED/);
  assert.equal(a.j.stones, aClose + 475); // nets 95% of 500
  assert.equal(treasury.balance, 20025); // 25 skim returns
  assert.equal(town.endowmentBy['y@s.whatsapp.net'], 500);
  assert.equal(town.endowmentBy['u@s.whatsapp.net'], 0);
  assert.equal(town.stipendEndowment, 500); // fund stays at work
  const cBefore = c.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Winner',
    '.forfeitcompound yield')).text, /ENDOWMENT YIELD/);
  assert.equal(c.j.stones, cBefore + 25); // yield rights transferred
});

test('reprieve-compound claim settles early, release royalty compounds', async () => {
  assert.equal(reprieveCompoundClaimFor(200), 220);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  const backer = rich(p, 'x@s.whatsapp.net', 'Backer');
  for (const x of [a, b, backer]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.reprieveBondPools = { 'u@s.whatsapp.net': {
    rider: 'u@s.whatsapp.net', riderName: 'Peace', total: 200,
    contributors: { 'x@s.whatsapp.net': 200 }, dividend: true,
    compound: true, at: Date.now() } };
  const backerBefore = backer.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Backer',
    '.reprieveclaim claim @u', { mentions: ['u@s.whatsapp.net'] })).text,
    /REPRIEVE-COMPOUND CLAIM/);
  assert.equal(backer.j.stones, backerBefore + 220); // +10% early
  assert.equal(w.reprieveBondPools['u@s.whatsapp.net'], undefined);
  w.dowryReleasePrecedents = [{ from: 'u@s.whatsapp.net',
    fromName: 'Peace', to: 'v@s.whatsapp.net', toName: 'Rider',
    amount: 1000, payout: 1000, royaltyPool: 100, at: Date.now() }];
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.reprieveclaim compound')).text, /RELEASE-ROYALTY COMPOUNDING/);
  w.dowryEscrows = { 'u@s.whatsapp.net': { amount: 1000,
    from: 'u@s.whatsapp.net', fromName: 'Peace', fromHouse: 'Peace House',
    to: 'v@s.whatsapp.net', toName: 'Rider', toHouse: 'Rider House',
    at: Date.now() } };
  const aBefore = a.j.stones, bBefore = b.j.stones;
  await say(p, '.reprievedividend precedent cite');
  assert.equal(a.j.stones, aBefore - 5);
  assert.equal(w.dowryReleasePrecedents[0].royaltyPool, 115); // 100+5+10
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.reprievecompound royalty');
  assert.equal(b.j.stones, bBefore + 115);
});

test('royalty-claim precedent deepens claim, graduation course deepens resistance', async () => {
  assert.equal(ROYALTY_CLAIM_PRECEDENT_ROYALTY, 5);
  assert.equal(GRADUATION_COURSE_MAX, 3);
  assert.equal(GRADUATION_COURSE_RESISTANCE, 0.01);
  const p = mk(); const a = rich(p);
  const holder = rich(p, 'x@s.whatsapp.net', 'Holder');
  const student = rich(p, 'y@s.whatsapp.net', 'Student');
  a.j.stones = 5000; holder.j.stones = 5000;
  const w = await worldOf(p);
  w.royaltyAppealPrecedents = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  w.royaltyClaimPrecedents = [{ holder: 'x@s.whatsapp.net',
    holderName: 'Holder', pool: 100, bonus: 10, at: Date.now() }];
  const aBefore = a.j.stones, hBefore = holder.j.stones;
  assert.match((await say(p, '.royaltyclaimlaw precedent cite')).text,
    /ROYALTY-CLAIM PRECEDENT CITED/);
  assert.equal(a.j.stones, aBefore - 5);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Holder',
    '.royaltyclaimlaw royalty')).text, /ROYALTY-CLAIM ROYALTIES/);
  assert.equal(holder.j.stones, hBefore + 5);
  assert.match((await say(p, '.royaltyclaim claim')).text,
    /ROYALTY-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore - 5 + 115); // cited 15% bonus
  assert.equal(w.royaltyClaimPrecedents.length, 2); // claim wrote law
  student.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 1 }, masters: {},
    school: { venom: { founder: 'w@s.whatsapp.net', founderName: 'Patient' } },
    schoolCourse: { venom: 3 }, schoolGraduate: { venom: true } };
  const before = poisonResistanceFor(student.n, 'venom');
  const herbsBefore = student.j.mats.herbs;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Student',
    '.royaltyclaimlaw course venom')).text, /GRADUATION COURSE/);
  assert.ok(poisonResistanceFor(student.n, 'venom') >= before + 0.009);
  assert.equal(student.n.vaccine.graduationCourse.venom, 1);
  assert.equal(student.j.mats.herbs, herbsBefore - 15);
  assert.equal(student.n.graduationCourses, 1);
});

test('reunion yield compounds into weight, royalty auction pays dividends', async () => {
  assert.equal(reunionYieldFor(300, true), 33);
  assert.equal(royaltyAuctionDividend(120), 6);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const c = rich(p, 'w@s.whatsapp.net', 'Partner');
  const d = rich(p, 'x@s.whatsapp.net', 'Borrower');
  const e = rich(p, 'y@s.whatsapp.net', 'Winner');
  for (const x of [a, b, c, d, e]) x.j.stones = 50000;
  a.n.offspring = [
    { name: 'Circle', form: 'Origin-Void Dragon of the First Nothing',
      gen: 10, lineage: 'apex+mystic', parents: ['A', 'B'], power: 20000,
      xp: 0, evolutions: 1, branch2: 'originvoid' },
  ];
  const lotId = (await say(p, '.gen10syndicate list 11000')).text
    .match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.gen10syndicate join ${lotId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Partner', `.gen10syndicate join ${lotId}`);
  const lot = p.db.novelWorld.studSyndicates.find(l => l.id === Number(lotId));
  lot.dividendPool = 900;
  lot.reinvested = { 'u@s.whatsapp.net': 300 };
  assert.match((await say(p, `.reunioncompound compound ${lotId}`)).text,
    /REUNION-YIELD COMPOUNDING/);
  const aBefore = a.j.stones;
  assert.match((await say(p, `.reunionyield dividend ${lotId}`)).text,
    /REUNION-REINVESTMENT DIVIDEND/);
  assert.equal(a.j.stones, aBefore + 33); // 30 yield +10% compounding
  assert.equal(lot.reinvested['u@s.whatsapp.net'], 333); // folded in
  assert.equal(lot.dividendPool, 867);
  lot.feeRoyaltyPool = 100;
  await say(p, `.reunionyield auction open ${lotId}`);
  await sayAs(p, 'x@s.whatsapp.net', 'Borrower',
    `.reunionyield auction bid ${lotId} 90`);
  await sayAs(p, 'y@s.whatsapp.net', 'Winner',
    `.reunionyield auction bid ${lotId} 120`);
  await say(p, `.reunionyield auction close ${lotId}`);
  assert.equal(lot.royaltyAuctionDividendPool, 6); // 5% atop bid
  const seatsBefore = [a, b, c].map(x => x.j.stones);
  assert.match((await say(p, `.reunioncompound dividend ${lotId}`)).text,
    /ROYALTY-AUCTION DIVIDENDS/);
  [a, b, c].forEach((x, i) => assert.equal(x.j.stones, seatsBefore[i] + 2));
  assert.equal(lot.royaltyAuctionDividendPool, 0);
});

test('resonance-compound claim draws stake, yield royalty compounds', async () => {
  assert.equal(resonanceCompoundClaimFor(1250), 125);
  const p = mk(); const a = rich(p);
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  const holder = rich(p, 'w@s.whatsapp.net', 'Holder');
  for (const x of [a, funder, holder]) x.j.stones = 5000;
  const w = await worldOf(p);
  w.hunterHall.level = 5;
  w.hunterHall.capstoneResonance = true;
  w.hunterHall.capstoneResonanceTier = 2;
  const pool = w.underwritingPool;
  pool.balance = 5000;
  pool.contributors = { 'x@s.whatsapp.net': 1250 };
  pool.resonanceCompoundBy = { 'x@s.whatsapp.net': true };
  pool.yieldCompoundBy = { 'x@s.whatsapp.net': true };
  funder.n.hunterGuild = true; holder.n.hunterGuild = true;
  const fBefore = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonanceclaim claim')).text, /RESONANCE-COMPOUND CLAIM/);
  assert.equal(funder.j.stones, fBefore + 125);
  assert.equal(pool.contributors['x@s.whatsapp.net'], 1125);
  assert.equal(pool.balance, 4875);
  w.yieldClaimPrecedents = [{ holder: 'w@s.whatsapp.net',
    holderName: 'Holder', amount: 50, royaltyPool: 100, at: Date.now() }];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Holder',
    '.resonanceclaim compound')).text, /YIELD-ROYALTY COMPOUNDING/);
  const fCite = funder.j.stones, hBefore = holder.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancecompound precedent cite');
  assert.equal(funder.j.stones, fCite - 5);
  assert.equal(w.yieldClaimPrecedents[0].royaltyPool, 115); // 100+5+10
  await sayAs(p, 'w@s.whatsapp.net', 'Holder', '.resonancecompound royalty');
  assert.equal(holder.j.stones, hBefore + 115);
});

test('sunset-compound claim pays bonus, panel-royalty auction sells pool', async () => {
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  const bidder = rich(p, 'x@s.whatsapp.net', 'Bidder');
  const winner = rich(p, 'z@s.whatsapp.net', 'Winner');
  for (const x of [a, b, hopeful, bidder, winner]) x.j.stones = 5000;
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  const w = await worldOf(p);
  w.sunsetAppealPrecedents = [{ trueBy: 'u@s.whatsapp.net',
    trueName: 'Peace', rivalBy: 'v@s.whatsapp.net',
    rivalName: 'RivalCourt', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.sunsetclaim claim')).text,
    /SUNSET-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore + 110);
  assert.equal(w.sunsetAppealPrecedents[0].royaltyPool, 0);
  assert.equal(w.sunsetClaimPrecedents.length, 1); // claim wrote law
  w.panelClaimPrecedents = [{ candidate: 'y@s.whatsapp.net',
    candidateName: 'Hopeful', pool: 100, bonus: 10, royaltyPool: 100,
    at: Date.now() }];
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetclaim auction open')).text, /PANEL-ROYALTY AUCTION OPEN/);
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder', '.sunsetclaim auction bid 80');
  const bidderBefore = bidder.j.stones;
  await sayAs(p, 'z@s.whatsapp.net', 'Winner', '.sunsetclaim auction bid 100');
  assert.equal(bidder.j.stones, bidderBefore + 80); // refunded whole
  const hBefore = hopeful.j.stones, winBefore = winner.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetclaim auction close')).text, /PANEL-ROYALTY AUCTION CLOSED/);
  assert.equal(hopeful.j.stones, hBefore + 95); // nets 95% of 100
  assert.equal(winner.j.stones, winBefore + 100); // takes the pool
  assert.equal(w.panelClaimPrecedents[0].royaltyPool, 0);
});
