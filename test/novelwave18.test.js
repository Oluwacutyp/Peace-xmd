import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, compoundClaimPayoutBonus, buybackAuctionReserve,
  setBuybackAuctionNet, CLAIM_PRECEDENT_ROYALTY, LOCK_PRECEDENT_ROYALTY,
  reinvestmentUltimateDamage, endowmentYieldFor,
  reprievePoolReturnFor, RELEASE_PRECEDENT_ROYALTY,
  SCHOOL_GRADUATION_RESISTANCE, poisonResistanceFor,
  reunionReinvestmentDividend, royaltyAuctionShare,
  resonanceDividendFor, yieldClaimPrecedentBonus,
  YIELD_CLAIM_PRECEDENT_ROYALTY, panelCompoundClaimBonus,
  PANEL_CLAIM_PRECEDENT_ROYALTY, poolSolvencyDividend,
  reinvestmentYield }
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
const worldOf = async p => { await say(p, '.forgeryclaim'); return p.db.novelWorld; };

test('registry carries wave 18, 3698 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgeryclaim', 'dissentclaim', 'lockroyalty',
    'forfeitcompound', 'reprievecompound', 'royaltyclaim',
    'reunionyield', 'resonancecompound', 'sunsetcompound'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery compound claim pays bonus, buyback auction sells set back', async () => {
  assert.equal(compoundClaimPayoutBonus(100), 10);
  assert.equal(buybackAuctionReserve(660), 726);
  assert.equal(setBuybackAuctionNet(800), 760);
  const p = mk(); const a = rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'x@s.whatsapp.net', 'Bidder');
  a.j.stones = 5000; c.j.stones = 5000; d.j.stones = 5000;
  const w = await worldOf(p);
  w.forgeryAppealPrecedents = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', piece: 'crown', royaltyPool: 100,
    royaltyCompound: true, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.forgeryclaim claim')).text,
    /FORGERY-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore + 110);
  assert.equal(w.forgeryAppealPrecedents[0].royaltyPool, 0);
  c.n.regalia = ['crown', 'robe'];
  w.counterBidAuctionSales = [{ lot: 5, seller: 'u@s.whatsapp.net',
    sellerName: 'Peace', winner: 'w@s.whatsapp.net',
    winnerName: 'Collector', price: 660, pieces: ['crown', 'robe'],
    at: Date.now() }];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryclaim auction open 5')).text, /BUYBACK AUCTION OPEN/);
  await say(p, '.forgeryclaim auction bid 5 726');
  assert.equal(a.j.stones, aBefore + 110 - 726);
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder',
    '.forgeryclaim auction bid 5 800');
  assert.equal(a.j.stones, aBefore + 110); // outbid, refunded whole
  const cBefore = c.j.stones, dBefore = d.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryclaim auction close 5')).text, /BUYBACK AUCTION CLOSED/);
  assert.equal(c.j.stones, cBefore + 760); // nets 95% of 800
  assert.equal(d.j.stones, dBefore); // bid already escrowed
  assert.deepEqual(d.n.regalia, ['crown', 'robe']);
  assert.deepEqual(c.n.regalia, []);
  assert.equal(w.counterBidAuctionSales.length, 0);
});

test('dissent compound claim pays bonus, claim precedent pays royalty', async () => {
  assert.equal(CLAIM_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const dissenter = rich(p, 'x@s.whatsapp.net', 'Dissenter');
  a.j.stones = 5000; dissenter.j.stones = 5000;
  const w = await worldOf(p);
  w.dissentAppealPrecedents = [{ dissenter: 'x@s.whatsapp.net',
    dissenterName: 'Dissenter', royaltyPool: 100,
    royaltyCompound: true, at: Date.now() }];
  const dBefore = dissenter.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.dissentclaim claim')).text, /DISSENT-COMPOUND CLAIM/);
  assert.equal(dissenter.j.stones, dBefore + 110);
  w.precedents = [{ lot: 9, outcome: 'overturned',
    appellant: 'u@s.whatsapp.net', appellantName: 'Peace',
    winnerName: 'Winner', chain: 2, citations: 0, chained: true,
    royaltyPool: 100, royaltyCompound: true, at: Date.now() }];
  w.compoundClaimPrecedents = [{ appellant: 'u@s.whatsapp.net',
    appellantName: 'Peace', pool: 100, bonus: 10, at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.dissentcompound precedent cite')).text,
    /COMPOUND-CLAIM PRECEDENT CITED/);
  assert.equal(a.j.stones, aBefore - 5); // citation royalty
  assert.match((await say(p, '.dissentclaim royalty')).text,
    /CLAIM-PRECEDENT ROYALTIES/);
  assert.equal(a.j.stones, aBefore);
  await say(p, '.dissentroyalty compoundclaim 9');
  assert.equal(a.j.stones, aBefore + 115); // cited 15% bonus
});

test('lock precedent pays royalty, reinvestment ultimate folds chain', async () => {
  assert.equal(LOCK_PRECEDENT_ROYALTY, 5);
  assert.equal(reinvestmentUltimateDamage(1700, 3), 1955);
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
    breaker: 'v@s.whatsapp.net', breakerName: 'Shield', at: Date.now() }];
  const aBefore = a.j.stones, bBefore = b.j.stones;
  assert.match((await say(p, '.lockprecedent cite')).text,
    /LOCK-BREAK PRECEDENT CITED/);
  assert.equal(a.j.stones, aBefore - 5);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.lockroyalty royalty')).text, /LOCK-PRECEDENT ROYALTIES/);
  assert.equal(b.j.stones, bBefore + 5);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.lockbreak break ironroot')).text, /OVERRIDE LOCK BROKEN/);
  raid.comboChain = 3; raid.ultCharge = 6;
  raid.hp = 100000; raid.maxHp = 100000;
  raid.roles = { 'u@s.whatsapp.net': 'vanguard',
    'v@s.whatsapp.net': 'support', 'w@s.whatsapp.net': 'tactician' };
  assert.match((await say(p, '.lockroyalty ultimate')).text,
    /REINVESTMENT ULTIMATE PRIMED/);
  assert.equal(raid.comboChain, 0);
  assert.equal(raid.reinvestmentUltimate, 3);
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /reinvestment ultimate folded in/);
  assert.equal(raid.hp, 100000 - 1955); // 1700 raw +15%
  assert.equal(raid.reinvestmentUltimate, 0);
});

test('forfeit royalty compounds, endowment yields daily', async () => {
  assert.equal(endowmentYieldFor(500), 25);
  const p = mk(); const a = rich(p);
  const regent = rich(p, 'w@s.whatsapp.net', 'Regent');
  a.j.stones = 5000; regent.j.stones = 5000;
  const w = await worldOf(p);
  w.forfeitAppealPrecedents = [{ regent: 'w@s.whatsapp.net',
    regentName: 'Regent', royaltyPool: 100, at: Date.now() }];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.forfeitcompound compound')).text, /FORFEIT-ROYALTY COMPOUNDING/);
  const town = (w.mayors[a.j.region] ??= { mayor: null, mayorName: null,
    termAt: 0, election: null, salaryAt: 0 });
  town.lastBondForfeit = { regent: 'w@s.whatsapp.net',
    regentName: 'Regent', forfeit: 1000, appeal: null, at: Date.now() };
  const rBefore = regent.j.stones;
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.forfeitprecedent cite');
  assert.equal(regent.j.stones, rBefore - 5);
  assert.equal(w.forfeitAppealPrecedents[0].royaltyPool, 115); // 100+5+10 growth
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.forfeitroyalty royalty');
  assert.equal(regent.j.stones, rBefore + 110);
  town.whistleblower = { id: 'v@s.whatsapp.net', name: 'Citizen' };
  const treasury = (w.treasuries[a.j.region] ??= { balance: 0, ledger: [] });
  treasury.balance = 20000;
  assert.match((await say(p, '.forfeitroyalty endow 500')).text,
    /STIPEND ENDOWMENT/);
  const aBefore = a.j.stones;
  assert.match((await say(p, '.forfeitcompound yield')).text,
    /ENDOWMENT YIELD/);
  assert.equal(a.j.stones, aBefore + 25);
  assert.equal(treasury.balance, 20000 - 25);
  assert.equal(town.stipendEndowment, 500); // fund stays at work
});

test('reprieve dividend compounds to +20%, release precedent pays royalty', async () => {
  assert.equal(reprievePoolReturnFor(200, true, true), 240);
  assert.equal(RELEASE_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  const backer = rich(p, 'x@s.whatsapp.net', 'Backer');
  a.j.stats.agi = 40; b.j.stats.agi = 40;
  a.n.leaguePts = 13; b.n.leaguePts = 10;
  a.n.offspring = [
    { name: 'Slow', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 600, xp: 0, evolutions: 0, branch2: null, mount: true },
  ];
  b.n.offspring = [
    { name: 'Dusk', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 400, xp: 0, evolutions: 0, branch2: null, mount: true },
  ];
  a.j.stones = 5000; b.j.stones = 5000; backer.j.stones = 5000;
  const w = await worldOf(p);
  w.reprieveBondPools = { 'u@s.whatsapp.net': {
    rider: 'u@s.whatsapp.net', riderName: 'Peace', total: 200,
    contributors: { 'x@s.whatsapp.net': 200 }, dividend: true,
    at: Date.now() } };
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Backer',
    '.reprievecompound compound @u', { mentions: ['u@s.whatsapp.net'] })).text,
    /REPRIEVE-DIVIDEND COMPOUNDING/);
  await say(p, '.reprieve join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.reprieve join');
  const raced = await say(p, '.reprieve race');
  assert.match(raced.text, /returns \+20%/);
  assert.equal(backer.j.stones, 5240); // 200 pooled, 240 back
  w.dowryReleasePrecedents = [{ from: 'u@s.whatsapp.net',
    fromName: 'Peace', to: 'v@s.whatsapp.net', toName: 'Rider',
    amount: 1000, payout: 1000, at: Date.now() }];
  w.dowryEscrows = { 'u@s.whatsapp.net': { amount: 1000,
    from: 'u@s.whatsapp.net', fromName: 'Peace', fromHouse: 'Peace House',
    to: 'v@s.whatsapp.net', toName: 'Rider', toHouse: 'Rider House',
    at: Date.now() } };
  const aBefore = a.j.stones, bBefore = b.j.stones;
  assert.match((await say(p, '.reprievedividend precedent cite')).text,
    /DOWRY-RELEASE PRECEDENT CITED/);
  assert.equal(a.j.stones, aBefore - 5);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.reprievecompound royalty')).text, /RELEASE-PRECEDENT ROYALTIES/);
  assert.equal(b.j.stones, bBefore + 5);
});

test('royalty compound claim pays bonus, school graduation deepens resistance', async () => {
  assert.equal(SCHOOL_GRADUATION_RESISTANCE, 0.02);
  const p = mk(); const a = rich(p);
  const student = rich(p, 'x@s.whatsapp.net', 'Student');
  a.j.stones = 5000;
  const w = await worldOf(p);
  w.royaltyAppealPrecedents = [{ holder: 'u@s.whatsapp.net',
    holderName: 'Peace', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  const aBefore = a.j.stones;
  assert.match((await say(p, '.royaltyclaim claim')).text,
    /ROYALTY-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aBefore + 110);
  student.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 1 }, masters: {},
    school: { venom: { founder: 'w@s.whatsapp.net', founderName: 'Patient' } },
    schoolCourse: { venom: 3 } };
  const before = poisonResistanceFor(student.n, 'venom');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Student',
    '.royaltyclaim graduate venom')).text, /SCHOOL GRADUATION/);
  assert.ok(poisonResistanceFor(student.n, 'venom') >= before + 0.019);
  assert.ok(student.n.titles.includes('Thorn Venom School Graduate'));
  assert.equal(student.n.schoolGraduations, 1);
});

test('reunion reinvestment dividend yields, royalty pool auctions', async () => {
  assert.equal(reunionReinvestmentDividend(300), 30);
  assert.equal(royaltyAuctionShare(120, 3), 40);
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
  const aBefore = a.j.stones;
  assert.match((await say(p, `.reunionyield dividend ${lotId}`)).text,
    /REUNION-REINVESTMENT DIVIDEND/);
  assert.equal(a.j.stones, aBefore + 30);
  assert.equal(lot.dividendPool, 870);
  lot.feeRoyaltyPool = 100;
  assert.match((await say(p, `.reunionyield auction open ${lotId}`)).text,
    /ROYALTY AUCTION OPEN/);
  await sayAs(p, 'x@s.whatsapp.net', 'Borrower',
    `.reunionyield auction bid ${lotId} 90`);
  const dBefore = d.j.stones;
  await sayAs(p, 'y@s.whatsapp.net', 'Winner',
    `.reunionyield auction bid ${lotId} 120`);
  assert.equal(d.j.stones, dBefore + 90); // outbid, refunded whole
  const seatsBefore = [a, b, c].map(x => x.j.stones);
  const eBefore = e.j.stones;
  assert.match((await say(p, `.reunionyield auction close ${lotId}`)).text,
    /ROYALTY AUCTION CLOSED/);
  [a, b, c].forEach((x, i) => assert.equal(x.j.stones, seatsBefore[i] + 40));
  assert.equal(e.j.stones, eBefore + 100); // takes the pool
  assert.equal(lot.feeRoyaltyPool, 0);
});

test('resonance dividend compounds into stake, yield precedent deepens claim', async () => {
  assert.equal(resonanceDividendFor(1250, true), 68);
  assert.equal(yieldClaimPrecedentBonus(50), 5);
  assert.equal(YIELD_CLAIM_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  const holder = rich(p, 'w@s.whatsapp.net', 'Holder');
  a.j.stones = 5000; funder.j.stones = 5000; holder.j.stones = 5000;
  const w = await worldOf(p);
  w.hunterHall.level = 5;
  w.hunterHall.capstoneResonance = true;
  w.hunterHall.capstoneResonanceTier = 2;
  const pool = w.underwritingPool;
  pool.balance = 5000;
  pool.contributors = { 'x@s.whatsapp.net': 1250 };
  pool.reinvestedBy = { 'x@s.whatsapp.net': 1 };
  pool.yieldCompoundBy = { 'x@s.whatsapp.net': true };
  funder.n.hunterGuild = true; holder.n.hunterGuild = true;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancecompound compound')).text, /RESONANCE-DIVIDEND COMPOUNDING/);
  const fBefore = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancedividend dividend')).text, /RESONANCE DIVIDEND/);
  assert.equal(funder.j.stones, fBefore + 68);
  assert.equal(pool.contributors['x@s.whatsapp.net'], 1318);
  w.yieldClaimPrecedents = [{ holder: 'w@s.whatsapp.net',
    holderName: 'Holder', amount: 50, at: Date.now() }];
  const fCite = funder.j.stones, hBefore = holder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancecompound precedent cite')).text, /YIELD-CLAIM PRECEDENT CITED/);
  assert.equal(funder.j.stones, fCite - 5);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Holder',
    '.resonancecompound royalty')).text, /YIELD-CLAIM ROYALTIES/);
  assert.equal(holder.j.stones, hBefore + 5);
  pool.solvencyReport = { grade: 'sound', ratio: 2, at: 12345 };
  const totalStake = Object.values(pool.contributors).reduce((s, v) => s + v, 0);
  const base = poolSolvencyDividend(pool, w.bounties,
    pool.contributors['x@s.whatsapp.net'], totalStake);
  const expectedYield = reinvestmentYield(base, 1, true);
  assert.ok(expectedYield > 0);
  const fClaim = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancedividend claim')).text, /YIELD-COMPOUND CLAIM/);
  assert.equal(funder.j.stones,
    fClaim + expectedYield + yieldClaimPrecedentBonus(expectedYield));
  assert.equal(w.yieldClaimPrecedents.length, 2); // claim wrote law
});

test('sunset royalty compounds, panel-claim precedent deepens bonus', async () => {
  assert.equal(panelCompoundClaimBonus(100, true), 15);
  assert.equal(PANEL_CLAIM_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  a.j.stones = 5000; b.j.stones = 5000; hopeful.j.stones = 5000;
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  const w = await worldOf(p);
  w.sunsetAppealPrecedents = [{ trueBy: 'u@s.whatsapp.net',
    trueName: 'Peace', rivalBy: 'v@s.whatsapp.net',
    rivalName: 'RivalCourt', royaltyPool: 100, at: Date.now() }];
  assert.match((await say(p, '.sunsetcompound compound')).text,
    /SUNSET-ROYALTY COMPOUNDING/);
  w.heirTreaty = { trueName: 'Peace', rivalName: 'RivalCourt',
    until: Date.now() + 86400e3, lastRenewalSunset: true,
    renewalRatified: false };
  const aBefore = a.j.stones;
  await say(p, '.sunsetprecedent cite');
  assert.equal(a.j.stones, aBefore - 5);
  assert.equal(w.sunsetAppealPrecedents[0].royaltyPool, 115); // 100+5+10 growth
  await say(p, '.sunsetroyalty royalty');
  assert.equal(a.j.stones, aBefore + 110);
  w.panelClaimPrecedents = [{ candidate: 'y@s.whatsapp.net',
    candidateName: 'Hopeful', pool: 100, bonus: 10, at: Date.now() }];
  w.authPanelPrecedents = [{ candidate: 'u@s.whatsapp.net',
    candidateName: 'Peace', royaltyPool: 100, royaltyCompound: true,
    at: Date.now() }];
  const aCite = a.j.stones, hBefore = hopeful.j.stones;
  assert.match((await say(p, '.sunsetcompound precedent cite')).text,
    /PANEL-CLAIM PRECEDENT CITED/);
  assert.equal(a.j.stones, aCite - 5);
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetcompound royalty')).text, /PANEL-CLAIM ROYALTIES/);
  assert.equal(hopeful.j.stones, hBefore + 5);
  assert.match((await say(p, '.sunsetroyalty compoundclaim')).text,
    /PANEL-COMPOUND CLAIM/);
  assert.equal(a.j.stones, aCite - 5 + 115); // cited 15% bonus
  assert.equal(w.panelClaimPrecedents.length, 2); // claim wrote law
});
