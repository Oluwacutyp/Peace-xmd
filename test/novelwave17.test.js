import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, royaltyCompoundGrowth, counterBidBuybackPrice,
  compoundClaimBonusFor, lockBreakVotesFor, cashoutReinvestmentCharge,
  FORFEIT_PRECEDENT_ROYALTY, stipendEndowmentBonus,
  reprievePoolReturnFor, dowryReleaseBonus, SCHOOL_COURSE_MAX,
  feeAuctionRoyalty, resonanceDividendFor, panelCompoundClaimBonus,
  SUNSET_PRECEDENT_ROYALTY, poisonResistanceFor, capstoneCount,
  poolSolvencyDividend, reinvestmentYield }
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
const electMayor = async (p, a, b) => {
  for (const x of [a, b]) { x.n.citizen.pts = 100; x.n.citizen.lifetime = 100; }
  await say(p, '.mayor run');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayor vote @u', { mentions: ['u@s.whatsapp.net'] });
  await say(p, '.mayor close');
};

test('registry carries wave 17, 3685 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgerycompound', 'dissentcompound', 'lockprecedent',
    'forfeitroyalty', 'reprievedividend', 'royaltycompound',
    'reunionreinvest', 'resonancedividend', 'sunsetroyalty'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery royalty compounds, counter-bid set buys back', async () => {
  assert.equal(royaltyCompoundGrowth(100), 10);
  assert.equal(counterBidBuybackPrice(660), 726);
  const p = mk(); rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'x@s.whatsapp.net', 'Bidder');
  c.n.regalia = ['crown', 'robe'];
  c.j.stones = 5000; d.j.stones = 5000;
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.relicprovenance stamp crown');
  await say(p, '.provenancetrial trial @w crown', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryappeal appeal crown');
  for (const [id, name] of [['v@s.whatsapp.net', 'Citizen'],
    ['z@s.whatsapp.net', 'Elder']]) {
    const voter = rich(p, id, name); voter.n.citizen.lifetime = 100;
  }
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forgeryappeal vote @w crown restore', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'z@s.whatsapp.net', 'Elder',
    '.forgeryappeal vote @w crown restore', { mentions: ['w@s.whatsapp.net'] });
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgerycompound compound')).text, /FORGERY-ROYALTY COMPOUNDING/);
  p.db.novelWorld.forgeryAppealPrecedents[0].royaltyPool = 100;
  await say(p, '.provenancetrial trial @w robe', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryprecedent cite');
  assert.equal(p.db.novelWorld.forgeryAppealPrecedents[0].royaltyPool, 115);
  const cBefore = c.j.stones;
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryroyalty royalty');
  assert.equal(c.j.stones, cBefore + 115);
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryappeal appeal robe');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forgeryappeal vote @w robe restore', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'z@s.whatsapp.net', 'Elder',
    '.forgeryappeal vote @w robe restore', { mentions: ['w@s.whatsapp.net'] });
  const listed = await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.provenancetrial reserve list 500');
  const lotId = listed.text.match(/RESERVE AUCTION #(\d+)/)[1];
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder',
    `.forgeryprecedent counterbid ${lotId} 660`);
  await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    `.forgeryroyalty auction ${lotId}`);
  assert.deepEqual(d.n.regalia, ['crown', 'robe']);
  const cBuy = c.j.stones, dBuy = d.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    `.forgerycompound buyback ${lotId}`)).text,
    /COUNTER-BID AUCTION BUYBACK/);
  assert.equal(c.j.stones, cBuy - 726);
  assert.equal(d.j.stones, dBuy + 726);
  assert.deepEqual(c.n.regalia, ['crown', 'robe']);
  assert.deepEqual(d.n.regalia, []);
});

test('dissent royalty compounds, compound-claim precedent deepens bonus', async () => {
  assert.equal(compoundClaimBonusFor(100, false), 10);
  assert.equal(compoundClaimBonusFor(100, true), 15);
  const p = mk(); const x = rich(p);
  rich(p, 'w@s.whatsapp.net', 'Winner');
  const dissenter = rich(p, 'x@s.whatsapp.net', 'Dissenter');
  x.j.stones = 2000; dissenter.j.stones = 2000;
  p.db.novelWorld ??= {};
  const ruling = lot => ({ lot, disputant: 'u@s.whatsapp.net',
    disputantName: 'Peace', other: 'w@s.whatsapp.net', otherName: 'Winner',
    bond: 100, winner: 'w@s.whatsapp.net', winnerName: 'Winner',
    loser: 'u@s.whatsapp.net', loserName: 'Peace', citations: 0,
    citationChain: 1, dissenters: ['x@s.whatsapp.net'],
    dissent: { by: 'x@s.whatsapp.net', name: 'Dissenter', at: Date.now() },
    at: Date.now() });
  p.db.novelWorld.arbitrationRulings = { 7: ruling(7) };
  p.db.novelWorld.precedents = [{ lot: 9, outcome: 'overturned',
    appellant: 'u@s.whatsapp.net', appellantName: 'Peace',
    winnerName: 'Winner', chain: 2, citations: 0, chained: true,
    royaltyPool: 100, royaltyCompound: true, at: Date.now() }];
  const jurors = [['y@s.whatsapp.net', 'JurorTwo'], ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of jurors) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100; jr.j.stones = 2000;
  }
  const xBefore = x.j.stones;
  await say(p, '.dissentroyalty compoundclaim 9');
  assert.equal(x.j.stones, xBefore + 110);
  assert.equal(p.db.novelWorld.compoundClaimPrecedents.length, 1);
  p.db.novelWorld.precedents[0].royaltyPool = 100;
  assert.match((await say(p, '.dissentcompound precedent cite')).text,
    /COMPOUND-CLAIM PRECEDENT CITED/);
  await say(p, '.dissentroyalty compoundclaim 9');
  assert.equal(x.j.stones, xBefore + 220); // 110 + 115 cited bonus - 5 claim-precedent royalty (wave 18)
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentoverrule overrule 7');
  await sayAs(p, 'z@s.whatsapp.net', 'JurorThree', '.dissentoverrule overrule 7');
  await sayAs(p, 'x@s.whatsapp.net', 'Dissenter', '.dissentappeal appeal 7');
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentappeal vote 7 restore');
  await sayAs(p, 'z@s.whatsapp.net', 'JurorThree', '.dissentappeal vote 7 restore');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.dissentcompound compound')).text, /DISSENT-ROYALTY COMPOUNDING/);
  p.db.novelWorld.dissentAppealPrecedents[0].royaltyPool = 100;
  p.db.novelWorld.arbitrationRulings[8] = ruling(8);
  p.db.novelWorld.arbitrationRulings[8].dissent.overruled = true;
  await sayAs(p, 'x@s.whatsapp.net', 'Dissenter', '.dissentprecedent cite');
  assert.equal(p.db.novelWorld.dissentAppealPrecedents[0].royaltyPool, 115);
  const dBefore = dissenter.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Dissenter', '.dissentroyalty royalty');
  assert.equal(dissenter.j.stones, dBefore + 115);
});

test('lock-break precedent breaks with one voice, chain reinvests', async () => {
  assert.equal(lockBreakVotesFor(true), 1);
  assert.equal(lockBreakVotesFor(false), 2);
  assert.equal(cashoutReinvestmentCharge(3), 3);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shield');
  const c = rich(p, 'w@s.whatsapp.net', 'Brain');
  a.n.guildTag = 'S'; b.n.guildTag = 'A'; c.n.guildTag = 'A';
  for (const x of [a, b, c]) { x.j.realm = 8; x.j.stage = 9; }
  await say(p, '.guildraid open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid join');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.guildraid join');
  const raid = p.db.novelWorld.guildRaid;
  await say(p, '.raiddraft open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion pick ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.curseveto veto ironroot');
  await say(p, '.curseoverride override ironroot');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.curseoverride override ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.counterveto counter ironroot');
  await say(p, '.counterveto counter ironroot');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.counteroverride override ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.counteroverride override ironroot');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.overridelock lock ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.overridelock lock ironroot');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.lockbreak break ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.lockbreak break ironroot');
  assert.equal(p.db.novelWorld.lockBreakPrecedents.length, 1);
  // Re-lock, cite the precedent, one voice breaks it.
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.overridelock lock ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.overridelock lock ironroot');
  assert.deepEqual(raid.lockedCurses, ['ironroot']);
  assert.match((await say(p, '.lockprecedent cite')).text,
    /LOCK-BREAK PRECEDENT CITED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.lockbreak break ironroot')).text, /OVERRIDE LOCK BROKEN/);
  assert.deepEqual(raid.lockedCurses, []);
  raid.comboChain = 3;
  const chargeBefore = raid.ultCharge || 0;
  assert.match((await say(p, '.lockprecedent reinvest')).text,
    /CASHOUT REINVESTMENT/);
  assert.equal(raid.ultCharge, chargeBefore + 3);
  assert.equal(raid.comboChain, 0);
});

test('forfeit royalty pays regent, stipend endowment pays +10%', async () => {
  assert.equal(FORFEIT_PRECEDENT_ROYALTY, 5);
  assert.equal(stipendEndowmentBonus(50), 5);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const regent = rich(p, 'w@s.whatsapp.net', 'Regent');
  regent.j.stones = 5000;
  await electMayor(p, a, b);
  regent.n.citizen.pts = 100; regent.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @w', { mentions: ['w@s.whatsapp.net'] });
  const town = p.db.novelWorld.mayors.qinghe;
  town.termAt = Date.now() - 8 * 86400e3;
  await say(p, '.mayorbudget crisis');
  p.db.novelWorld.treasuries.qinghe.balance = 20000;
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.mayorbudget set wall 9000');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentappeal ledger publish');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.removalbond whistle');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.bondforfeit protect');
  b.n.citizen.lifetime = 20;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentrecall recall');
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.regentappeal appeal');
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.removalbond bond 1000');
  b.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @v', { mentions: ['v@s.whatsapp.net'] });
  await say(p, '.bondforfeit forfeit');
  assert.match((await say(p, '.forfeitroyalty endow 500')).text,
    /STIPEND ENDOWMENT/);
  const bBefore = b.j.stones;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.forfeitappeal stipend');
  assert.equal(b.j.stones, bBefore + 55); // endowed +10%
  assert.equal(town.stipendEndowment, 445);
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.forfeitappeal appeal');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.forfeitappeal vote refund');
  await say(p, '.forfeitappeal vote refund');
  assert.equal(p.db.novelWorld.forfeitAppealPrecedents.length, 1);
  town.lastBondForfeit = { regent: 'w@s.whatsapp.net',
    regentName: 'Regent', forfeit: 1000, appeal: null, at: Date.now() };
  const rBefore = regent.j.stones;
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.forfeitprecedent cite');
  assert.equal(regent.j.stones, rBefore - 5);
  assert.equal(p.db.novelWorld.forfeitAppealPrecedents[0].royaltyPool, 5);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.forfeitroyalty royalty')).text, /FORFEIT-PRECEDENT ROYALTIES/);
  assert.equal(regent.j.stones, rBefore);
});

test('reprieve pool dividend returns +15%, release precedent pays +5%', async () => {
  assert.equal(reprievePoolReturnFor(200, true), 230);
  assert.equal(reprievePoolReturnFor(200, false), 220);
  assert.equal(dowryReleaseBonus(1000), 50);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  const backer = rich(p, 'x@s.whatsapp.net', 'Backer');
  a.j.stats.agi = 40; b.j.stats.agi = 40;
  a.n.leaguePts = 13; b.n.leaguePts = 10;
  a.n.offspring = [
    { name: 'Slow', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 300, xp: 0, evolutions: 0, branch2: null, mount: true },
    { name: 'Pup', form: 'Thornskin Chimera', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 260, xp: 0, evolutions: 0, branch2: null, servantForm: true },
  ];
  b.n.offspring = [
    { name: 'Dusk', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 400, xp: 0, evolutions: 0, branch2: null, mount: true },
  ];
  a.j.stones = 5000; b.j.stones = 5000; backer.j.stones = 5000;
  await say(p, '.playoffrelegation join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.playoffrelegation join');
  await say(p, '.playoffrelegation race');
  await sayAs(p, 'x@s.whatsapp.net', 'Backer',
    '.reprievepool pool @u 200', { mentions: ['u@s.whatsapp.net'] });
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Backer',
    '.reprievedividend dividend @u', { mentions: ['u@s.whatsapp.net'] })).text,
    /REPRIEVE-POOL DIVIDENDS/);
  a.n.offspring[0].power = 600;
  await say(p, '.reprieve join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.reprieve join');
  const raced = await say(p, '.reprieve race');
  assert.match(raced.text, /returns \+15%/);
  assert.equal(backer.j.stones, 5030); // 200 pooled, 230 back
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  await say(p, '.stableleague marry propose @v', { mentions: ['v@s.whatsapp.net'] });
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague marry accept');
  await say(p, '.leagueplayoff dowry escrow 1000');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.leagueplayoff dowry release');
  assert.equal(p.db.novelWorld.dowryReleasePrecedents.length, 1);
  await say(p, '.leagueplayoff dowry escrow 1000');
  assert.match((await say(p, '.reprievedividend precedent cite')).text,
    /DOWRY-RELEASE PRECEDENT CITED/);
  const bBefore = b.j.stones;
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.leagueplayoff dowry release');
  assert.equal(b.j.stones, bBefore + 1050); // +5% precedent bonus
});

test('royalty royalty compounds, school course deepens resistance', async () => {
  assert.equal(SCHOOL_COURSE_MAX, 3);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  const d = rich(p, 'x@s.whatsapp.net', 'Student');
  a.j.stones = 5000; b.j.stones = 5000;
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.patentcompulsory license Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltyaudit audit Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltysuit suit Jade Formula');
  await say(p, '.royaltyappeal appeal Jade Formula');
  for (const [id, name] of [['q@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']]) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100;
  }
  await sayAs(p, 'q@s.whatsapp.net', 'JurorTwo', '.royaltyappeal vote refund Jade Formula');
  await sayAs(p, 'z@s.whatsapp.net', 'JurorThree', '.royaltyappeal vote refund Jade Formula');
  assert.match((await say(p, '.royaltycompound compound')).text,
    /ROYALTY-ROYALTY COMPOUNDING/);
  p.db.novelWorld.royaltyAppealPrecedents[0].royaltyPool = 100;
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltyaudit audit Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltysuit suit Jade Formula');
  await say(p, '.royaltyprecedent cite');
  assert.equal(p.db.novelWorld.royaltyAppealPrecedents[0].royaltyPool, 115);
  const aBefore = a.j.stones;
  await say(p, '.lineageschool royalty');
  assert.equal(a.j.stones, aBefore + 115);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 3, rot: 1 }, masters: {} };
  await sayAs(p, 'w@s.whatsapp.net', 'Patient', '.royaltysuit master venom');
  await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.lineageschool school venom');
  d.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 1 }, masters: {} };
  await sayAs(p, 'x@s.whatsapp.net', 'Student',
    '.lineageschool school venom');
  const before = poisonResistanceFor(d.n, 'venom');
  const herbsBefore = d.j.mats.herbs;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Student',
    '.royaltycompound course venom')).text, /SCHOOL COURSE/);
  assert.ok(poisonResistanceFor(d.n, 'venom') >= before + 0.009);
  assert.equal(d.j.mats.herbs, herbsBefore - 10);
  assert.equal(d.n.vaccine.schoolCourse.venom, 1);
});

test('reunion share reinvests, fee-auction royalty splits', async () => {
  assert.equal(feeAuctionRoyalty(150), 7);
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
  const splitId = (await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.syndicatesplit split ${lotId}`)).text.match(/founds #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.splitreunion reunite ${splitId}`);
  assert.match((await say(p, `.reunionreinvest reinvest ${lotId}`)).text,
    /REUNION-DIVIDEND REINVESTMENT/);
  const aBefore = a.j.stones, bBefore = b.j.stones;
  await say(p, `.reuniondividend dividend ${lotId}`);
  assert.equal(a.j.stones, aBefore); // share folded, not paid
  assert.equal(lot.reinvested['u@s.whatsapp.net'], 30);
  assert.equal(b.j.stones, bBefore + 30);
  assert.equal(lot.dividendPool, 810);
  await sayAs(p, 'w@s.whatsapp.net', 'Partner',
    `.reuniondividend auction open ${lotId}`);
  await sayAs(p, 'x@s.whatsapp.net', 'Borrower',
    `.reuniondividend auction bid ${lotId} 100`);
  await sayAs(p, 'y@s.whatsapp.net', 'Winner',
    `.reuniondividend auction bid ${lotId} 150`);
  const eBefore = e.j.stones;
  await sayAs(p, 'w@s.whatsapp.net', 'Partner',
    `.reuniondividend auction close ${lotId}`);
  assert.equal(e.j.stones, eBefore - 7); // 5% royalty atop the bid
  assert.equal(lot.feeRoyaltyPool, 7);
  const aRoy = a.j.stones;
  assert.match((await say(p, `.reunionreinvest royalty ${lotId}`)).text,
    /FEE-AUCTION ROYALTIES/);
  assert.equal(a.j.stones, aRoy + 2); // 7 across 3 seats
  assert.equal(lot.feeRoyaltyPool, 1);
});

test('resonance dividend pays stake share, yield claim draws stones', async () => {
  assert.equal(resonanceDividendFor(1250), 62);
  const p = mk(); rich(p);
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60; hunter.j.stones = 50000;
  hunter.n.bountiesClaimed = 1; hunter.n.hunterPts = 30;
  funder.j.stones = 5000;
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterguild join');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterhall contribute 10000');
  for (const facility of ['infirmary', 'trainingyard', 'vault']) {
    await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hallpool upgrade ${facility}`);
    await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.halltier upgrade ${facility}`);
    await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hallcapstone capstone ${facility}`);
  }
  assert.equal(capstoneCount(p.db.novelWorld.hunterHall), 3);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.capstonesynergy synergy');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.synergytier tier');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.synergyresonance resonate');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.resonancetier tier');
  funder.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hunterguild join');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 1000');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallcapstone solvency file');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.synergytier reinvest');
  assert.equal(p.db.novelWorld.underwritingPool.contributors['x@s.whatsapp.net'], 1250);
  const fBefore = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancedividend dividend')).text, /RESONANCE DIVIDEND/);
  assert.equal(funder.j.stones, fBefore + 62);
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.resonancetier compound');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallcapstone solvency file');
  const pool = p.db.novelWorld.underwritingPool;
  const totalStake = Object.values(pool.contributors).reduce((s, v) => s + v, 0);
  const base = poolSolvencyDividend(pool, p.db.novelWorld.bounties,
    pool.contributors['x@s.whatsapp.net'], totalStake);
  const expectedYield = reinvestmentYield(base, 1, true);
  assert.ok(expectedYield > 0);
  const fClaim = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancedividend claim')).text, /YIELD-COMPOUND CLAIM/);
  assert.equal(funder.j.stones, fClaim + expectedYield);
  assert.equal(funder.n.yieldCompoundClaims, 1);
});

test('sunset royalty pays camps, panel compound claim pays bonus', async () => {
  assert.equal(SUNSET_PRECEDENT_ROYALTY, 5);
  assert.equal(panelCompoundClaimBonus(100), 10);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  a.j.stones = 5000;
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  await say(p, '.treatyratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyratify ratify');
  await say(p, '.treatyrenewal renew');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyrenewal renew');
  await say(p, '.renewalratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalratify ratify');
  await say(p, '.renewalsunset sunset');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalsunset sunset');
  await say(p, '.sunsetappeal appeal');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.sunsetappeal appeal');
  assert.equal(p.db.novelWorld.sunsetAppealPrecedents.length, 1);
  await say(p, '.renewalsunset sunset');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalsunset sunset');
  const aBefore = a.j.stones;
  await say(p, '.sunsetprecedent cite');
  assert.equal(a.j.stones, aBefore - 5);
  assert.equal(p.db.novelWorld.sunsetAppealPrecedents[0].royaltyPool, 5);
  assert.match((await say(p, '.sunsetroyalty royalty')).text,
    /SUNSET-PRECEDENT ROYALTIES/);
  assert.equal(a.j.stones, aBefore);
  assert.equal(a.n.sunsetRoyalties, 5);
  hopeful.n.authGuild = true; hopeful.n.authentications = 8;
  hopeful.n.authRankTier = 1; hopeful.j.stones = 5000;
  await sayAs(p, 'y@s.whatsapp.net', 'Hopeful', '.treatyrenewal auth panel');
  const judges = [['x@s.whatsapp.net', 'JudgeOne', 'reject'],
    ['z@s.whatsapp.net', 'JudgeTwo', 'reject'],
    ['k@s.whatsapp.net', 'JudgeThree', 'approve']];
  for (const [id, name, verdict] of judges) {
    const judge = rich(p, id, name); judge.n.authGuild = true;
    await sayAs(p, id, name, `.treatyrenewal auth judge ${verdict}`,
      { mentions: ['y@s.whatsapp.net'] });
  }
  await sayAs(p, 'y@s.whatsapp.net', 'Hopeful', '.renewalratify auth appeal');
  await sayAs(p, 'x@s.whatsapp.net', 'JudgeOne',
    '.renewalratify auth judge @y approve', { mentions: ['y@s.whatsapp.net'] });
  await sayAs(p, 'z@s.whatsapp.net', 'JudgeTwo',
    '.renewalratify auth judge @y approve', { mentions: ['y@s.whatsapp.net'] });
  await sayAs(p, 'y@s.whatsapp.net', 'Hopeful', '.sunsetprecedent compound');
  p.db.novelWorld.authPanelPrecedents[0].royaltyPool = 100;
  const hBefore = hopeful.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetroyalty compoundclaim')).text, /PANEL-COMPOUND CLAIM/);
  assert.equal(hopeful.j.stones, hBefore + 110);
  assert.equal(p.db.novelWorld.authPanelPrecedents[0].royaltyPool, 0);
});
