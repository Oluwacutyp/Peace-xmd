import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, regaliaPower, FORGERY_PRECEDENT_DISCOUNT,
  forgeryAppealBondFor, counterBidFloor, reserveBuyoutPrice,
  DISSENT_PRECEDENT_DISCOUNT, dissentAppealBondFor,
  royaltyPoolCompound, OVERRIDE_LOCK_VOTES, comboChainDamage,
  FORFEIT_APPEAL_VOTES, forfeitAppealRefund, WHISTLE_STIPEND,
  whistleProtected, REPRIEVE_BOND_MIN, reprieveBondReturn,
  dowryCompoundTierInterest, leagueDivisionFor,
  ROYALTY_PRECEDENT_DISCOUNT, royaltyAppealBondFor,
  poisonResistanceFor, SEAT_LENDING_FEE_RATE, seatLendingFee,
  capstoneCount, capstoneSynergyBonus, capstoneSynergyRate,
  reinvestmentYield, treatyFinePts, PANEL_PRECEDENT_ROYALTY }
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

test('registry carries wave 15, 3671 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgeryprecedent', 'dissentprecedent', 'overridelock',
    'forfeitappeal', 'reprievebond', 'royaltyprecedent', 'splitreunion',
    'synergyresonance', 'sunsetappeal'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery precedent discounts bond, counter-bid lifts buyout', async () => {
  assert.equal(FORGERY_PRECEDENT_DISCOUNT, 20);
  assert.equal(counterBidFloor({ reserve: 500 }), 660);
  assert.equal(reserveBuyoutPrice({ reserve: 500, counterBid: 660 }), 726);
  const p = mk(); const a = rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'x@s.whatsapp.net', 'Bidder');
  const e = rich(p, 'y@s.whatsapp.net', 'Buyer');
  c.n.regalia = ['crown', 'robe'];
  c.j.stones = 5000; d.j.stones = 5000; e.j.stones = 5000;
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.relicprovenance stamp crown');
  await say(p, '.provenancetrial trial @w crown', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryappeal appeal crown');
  for (const [id, name] of [['v@s.whatsapp.net', 'Citizen'],
    ['z@s.whatsapp.net', 'Elder']]) {
    const voter = rich(p, id, name); voter.n.citizen.lifetime = 100;
  }
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forgeryappeal vote @w crown restore', { mentions: ['w@s.whatsapp.net'] });
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'Elder',
    '.forgeryappeal vote @w crown restore',
    { mentions: ['w@s.whatsapp.net'] })).text, /FORGERY APPEAL UPHELD/);
  assert.equal(p.db.novelWorld.forgeryAppealPrecedents.length, 1);
  assert.equal(forgeryAppealBondFor(p.db.novelWorld, true), 80);
  // A second struck piece cites the precedent for a cheaper bond.
  await say(p, '.provenancetrial trial @w robe', { mentions: ['w@s.whatsapp.net'] });
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryprecedent cite')).text, /FORGERY-APPEAL PRECEDENT CITED/);
  const cStones = c.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryappeal appeal robe')).text, /appeal bond 80 escrowed/);
  assert.equal(c.j.stones, cStones - 80);
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forgeryappeal vote @w robe restore', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'z@s.whatsapp.net', 'Elder',
    '.forgeryappeal vote @w robe restore', { mentions: ['w@s.whatsapp.net'] });
  assert.equal(c.j.stones, cStones);
  assert.equal(regaliaPower(c.n), 140); // both pieces verified
  const listed = await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.provenancetrial reserve list 500');
  const lotId = listed.text.match(/RESERVE AUCTION #(\d+)/)[1];
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Bidder',
    `.forgeryprecedent counterbid ${lotId} 660`)).text, /BUYOUT COUNTER-BID/);
  assert.equal(d.j.stones, 4340);
  const cBefore = c.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Buyer',
    `.forgeryappeal buyout ${lotId}`)).text, /RESERVE BUYOUT/);
  assert.equal(e.j.stones, 5000 - 726); // lifted buyout, not 600
  assert.equal(d.j.stones, 5000); // counter-bid refunded whole
  assert.equal(c.j.stones, cBefore + 690); // seller nets 95% of 726
  assert.deepEqual(e.n.regalia, ['crown', 'robe']);
});

test('dissent precedent discounts bond, royalty pool compounds', async () => {
  assert.equal(DISSENT_PRECEDENT_DISCOUNT, 10);
  assert.equal(royaltyPoolCompound(100), 10);
  const p = mk(); const x = rich(p);
  const y = rich(p, 'w@s.whatsapp.net', 'Winner');
  const dissenter = rich(p, 'x@s.whatsapp.net', 'Dissenter');
  x.j.stones = 2000; y.j.stones = 2000; dissenter.j.stones = 2000;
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
    royaltyPool: 100, at: Date.now() }];
  const jurors = [['y@s.whatsapp.net', 'JurorTwo'], ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of jurors) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100; jr.j.stones = 2000;
  }
  assert.match((await say(p, '.dissentprecedent compound 9')).text,
    /ROYALTY-POOL COMPOUNDING/);
  const jurorStones = p.db.users['y@s.whatsapp.net'].jianghu.stones;
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentoverrule cite 9');
  assert.equal(p.db.users['y@s.whatsapp.net'].jianghu.stones, jurorStones - 15);
  assert.equal(p.db.novelWorld.precedents[0].royaltyPool, 115);
  const xStones = x.j.stones;
  await say(p, '.dissentappeal royalty 9');
  assert.equal(x.j.stones, xStones + 115);
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentoverrule overrule 7');
  await sayAs(p, 'z@s.whatsapp.net', 'JurorThree', '.dissentoverrule overrule 7');
  await sayAs(p, 'x@s.whatsapp.net', 'Dissenter', '.dissentappeal appeal 7');
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentappeal vote 7 restore');
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JurorThree',
    '.dissentappeal vote 7 restore')).text, /DISSENT RESTORED/);
  assert.equal(p.db.novelWorld.dissentAppealPrecedents.length, 1);
  assert.equal(dissentAppealBondFor(p.db.novelWorld, true), 30);
  p.db.novelWorld.arbitrationRulings[8] = ruling(8);
  p.db.novelWorld.arbitrationRulings[8].dissent.overruled = true;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.dissentprecedent cite')).text, /DISSENT-APPEAL PRECEDENT CITED/);
  const dStones = dissenter.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.dissentappeal appeal 8')).text, /bond 30 escrowed/);
  assert.equal(dissenter.j.stones, dStones - 30);
});

test('override lock seals curse, combo chain rides next ultimate', async () => {
  assert.equal(OVERRIDE_LOCK_VOTES, 2);
  assert.equal(comboChainDamage(1955, 1), 2014);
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
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.overridelock lock ironroot')).text, /OVERRIDE-LOCK VOICE/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain',
    '.overridelock lock ironroot')).text, /COUNTER-OVERRIDE LOCKED/);
  assert.deepEqual(raid.lockedCurses, ['ironroot']);
  assert.match((await say(p, '.counterveto counter ironroot')).text, /LOCKED/);
  assert.match((await say(p, '.curseveto veto ironroot')).text, /LOCKED/);
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion pick ironroot');
  await say(p, '.raiddraft pick armored');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raiddraft ban thorns');
  await say(p, '.raiddraft pick vampiric');
  assert.match((await say(p, '.raiddraft curse ironroot')).text, /DRAFT SEALED/);
  await say(p, '.cursefusion fuse bloodmoon');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion fuse bloodmoon');
  raid.roles = { 'u@s.whatsapp.net': 'vanguard',
    'v@s.whatsapp.net': 'support', 'w@s.whatsapp.net': 'tactician' };
  await say(p, '.curseoverride combo bulwarkslam');
  await say(p, '.counterveto triple spearheadpierce');
  await say(p, '.counteroverride quadruple trinitynova');
  raid.ultCharge = 6;
  assert.match((await say(p, '.raiddraft ultimate')).text, /2822 damage/);
  assert.equal(raid.comboChain, 1);
  assert.match((await say(p, '.overridelock chain')).text, /1 link/);
  await say(p, '.curseoverride combo bulwarkslam');
  raid.ultCharge = 6;
  const ult2 = await say(p, '.raiddraft ultimate');
  assert.match(ult2.text, /2014 damage/); // combo 1955 + 3% chain
  assert.match(ult2.text, /combo chain/);
  assert.equal(raid.comboChain, 2);
});

test('forfeit appeal refunds half, protected whistleblower stipend', async () => {
  assert.equal(FORFEIT_APPEAL_VOTES, 2);
  assert.equal(forfeitAppealRefund(1000), 500);
  assert.equal(WHISTLE_STIPEND, 50);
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
  assert.equal(whistleProtected(town, 'v@s.whatsapp.net'), true);
  b.n.citizen.lifetime = 20;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentrecall recall');
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.regentappeal appeal');
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.removalbond bond 1000');
  b.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @v', { mentions: ['v@s.whatsapp.net'] });
  await say(p, '.bondforfeit forfeit');
  assert.equal(town.lastBondForfeit.forfeit, 1000);
  const bStones = b.j.stones;
  const treasuryBefore = p.db.novelWorld.treasuries.qinghe.balance;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forfeitappeal stipend')).text, /WHISTLEBLOWER STIPEND/);
  assert.equal(b.j.stones, bStones + 50);
  assert.equal(p.db.novelWorld.treasuries.qinghe.balance, treasuryBefore - 50);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.forfeitappeal appeal')).text, /BOND-FORFEIT APPEAL FILED/);
  const rStones = regent.j.stones;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.forfeitappeal vote refund');
  assert.match((await say(p, '.forfeitappeal vote refund')).text,
    /FORFEIT APPEAL UPHELD/);
  assert.equal(regent.j.stones, rStones + 500);
  assert.equal(town.lastBondForfeit, null);
});

test('reprieve bond returns +10%, dowry compound tier 2 releases deeper', async () => {
  assert.equal(REPRIEVE_BOND_MIN, 100);
  assert.equal(reprieveBondReturn(500), 550);
  assert.equal(dowryCompoundTierInterest(1000, Date.now() - 5 * 86400e3, 2), 77);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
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
  a.j.stones = 5000; b.j.stones = 5000;
  await say(p, '.playoffrelegation join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.playoffrelegation join');
  await say(p, '.playoffrelegation race');
  assert.equal(a.n.reprievePending, 3);
  assert.match((await say(p, '.reprievebond bond 500')).text,
    /REPRIEVE BOND STAKED/);
  a.n.offspring[0].power = 600;
  await say(p, '.reprieve join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.reprieve join');
  const aStones = a.j.stones;
  const raced = await say(p, '.reprieve race');
  assert.match(raced.text, /REPRIEVED: \+3 league pts restored/);
  assert.match(raced.text, /Reprieve bond 500 returns 550/);
  assert.ok(a.j.stones >= aStones + 550); // bond back + prize
  assert.equal(a.n.reprieveBond, 0);
  assert.equal(leagueDivisionFor(a.n.leaguePts), 2);
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  await say(p, '.stableleague marry propose @v', { mentions: ['v@s.whatsapp.net'] });
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague marry accept');
  await say(p, '.leagueplayoff dowry escrow 1000');
  await say(p, '.reprieve dowry compound');
  assert.match((await say(p, '.reprievebond dowry tier')).text,
    /DOWRY COMPOUND TIER 2/);
  p.db.novelWorld.dowryEscrows['u@s.whatsapp.net'].at -= 5 * 86400e3;
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.leagueplayoff dowry release')).text, /DOWRY ESCROW RELEASED/);
  assert.equal(b.j.stones, bStones + 1077); // tier-2 compounded
});

test('royalty precedent discounts bond, lineage passes deeper', async () => {
  assert.equal(ROYALTY_PRECEDENT_DISCOUNT, 10);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  const d = rich(p, 'x@s.whatsapp.net', 'Student');
  const e = rich(p, 'y@s.whatsapp.net', 'Heir');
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
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JurorThree',
    '.royaltyappeal vote refund Jade Formula')).text,
    /ROYALTY-SUIT APPEAL UPHELD/);
  assert.equal(p.db.novelWorld.royaltyAppealPrecedents.length, 1);
  assert.equal(royaltyAppealBondFor(20, p.db.novelWorld, true), 10);
  // A second suit cites the precedent for half bond.
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltyaudit audit Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltysuit suit Jade Formula');
  assert.match((await say(p, '.royaltyprecedent cite')).text,
    /ROYALTY-APPEAL PRECEDENT CITED/);
  const aStones = a.j.stones;
  assert.match((await say(p, '.royaltyappeal appeal Jade Formula')).text,
    /bond 10 escrowed/);
  assert.equal(a.j.stones, aStones - 10);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 3, rot: 1 }, masters: {} };
  await sayAs(p, 'w@s.whatsapp.net', 'Patient', '.royaltysuit master venom');
  d.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 1 }, masters: {} };
  const before = poisonResistanceFor(d.n, 'venom');
  await sayAs(p, 'w@s.whatsapp.net', 'Patient', '.royaltyappeal teach @x venom',
    { mentions: ['x@s.whatsapp.net'] });
  assert.equal(d.n.vaccine.lineage.venom.depth, 1);
  assert.equal(d.n.vaccine.lineage.venom.teacherName, 'Patient');
  assert.ok(poisonResistanceFor(d.n, 'venom') >= before + 0.05);
  e.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: {}, masters: {} };
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Student',
    '.royaltyprecedent lineage @y venom',
    { mentions: ['y@s.whatsapp.net'] })).text, /TEACHING LINEAGE PASSED/);
  assert.equal(e.n.vaccine.lineage.venom.depth, 2);
  assert.ok(poisonResistanceFor(e.n, 'venom') >= 0.02);
});

test('split-off reunion unions seats, lending fee skims to lender', async () => {
  assert.equal(SEAT_LENDING_FEE_RATE, 0.1);
  assert.equal(seatLendingFee(3300), 330);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const c = rich(p, 'w@s.whatsapp.net', 'Partner');
  const d = rich(p, 'x@s.whatsapp.net', 'Borrower');
  const e = rich(p, 'y@s.whatsapp.net', 'Hirer');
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
  const splitText = (await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.syndicatesplit split ${lotId}`)).text;
  const splitId = splitText.match(/founds #(\d+)/)[1];
  assert.equal(p.db.novelWorld.studSyndicates.length, 2);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.splitreunion reunite ${splitId}`)).text, /SYNDICATE REUNION/);
  assert.equal(p.db.novelWorld.studSyndicates.length, 1);
  assert.equal(Object.keys(lot.members).length, 3);
  assert.equal(lot.dividendPool, 900); // seed pool came home whole
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Partner',
    `.splitreunion lendfee ${lotId} @x`,
    { mentions: ['x@s.whatsapp.net'] })).text, /SEAT LENT FOR A FEE/);
  e.n.offspring = [
    { name: 'Voidling', form: 'Void Dragon Before the First Principle',
      gen: 9, lineage: 'apex+mystic', parents: ['A', 'B'], power: 15000,
      xp: 0, evolutions: 1, branch2: 'void' },
  ];
  const cStones = c.j.stones, dStones = d.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hirer',
    `.gen10syndicate hire ${lotId}`)).text, /GEN10 SYNDICATE BREEDING/);
  assert.equal(d.j.stones, dStones + 2970); // 3300 split - 10% fee
  assert.equal(c.j.stones, cStones + 330); // fee skimmed to lender
  assert.equal(c.n.seatLendingFees, 330);
});

test('synergy resonance +15%, reinvestment yield deepens fold-back', async () => {
  assert.equal(reinvestmentYield(250, 1), 25);
  assert.equal(reinvestmentYield(250, 0), 0);
  const p = mk(); const a = rich(p);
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
  assert.equal(capstoneSynergyBonus(p.db.novelWorld.hunterHall, 300), 30);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.synergyresonance resonate')).text, /SYNERGY RESONANCE/);
  assert.equal(capstoneSynergyRate(p.db.novelWorld.hunterHall), 0.15);
  assert.equal(capstoneSynergyBonus(p.db.novelWorld.hunterHall, 300), 45);
  funder.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hunterguild join');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 1000');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallcapstone solvency file');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.synergytier reinvest')).text, /DIVIDEND REINVESTED/);
  assert.equal(p.db.novelWorld.underwritingPool.contributors['x@s.whatsapp.net'], 1250);
  assert.equal(p.db.novelWorld.underwritingPool.reinvestedBy['x@s.whatsapp.net'], 1);
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallcapstone solvency file');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.synergyresonance yield')).text, /REINVESTMENT YIELDS/);
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.synergytier reinvest');
  // 250 base dividend + 25 yield folds into stake.
  assert.equal(p.db.novelWorld.underwritingPool.contributors['x@s.whatsapp.net'], 1525);
  assert.equal(funder.n.reinvestmentYields, 25);
});

test('sunset appeal restores renewal, panel royalty pays candidate', async () => {
  assert.equal(PANEL_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  const hopeful2 = rich(p, 'q@s.whatsapp.net', 'Second');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  await say(p, '.treatyratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyratify ratify');
  await say(p, '.treatyrenewal renew');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyrenewal renew');
  await say(p, '.renewalratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalratify ratify');
  const treaty = p.db.novelWorld.heirTreaty;
  const untilRatified = treaty.until;
  await say(p, '.renewalsunset sunset');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalsunset sunset');
  assert.equal(treatyFinePts(treaty), 25);
  assert.match((await say(p, '.sunsetappeal appeal')).text,
    /RENEWAL-SUNSET APPEAL/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.sunsetappeal appeal')).text, /RENEWAL-SUNSET APPEAL UPHELD/);
  assert.equal(treaty.until, untilRatified);
  assert.equal(treaty.renewalRatified, true);
  assert.equal(treatyFinePts(treaty), 35);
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
  assert.equal(p.db.novelWorld.authPanelPrecedents.length, 1);
  hopeful2.n.authGuild = true; hopeful2.n.authentications = 8;
  hopeful2.n.authRankTier = 1; hopeful2.j.stones = 5000;
  await sayAs(p, 'q@s.whatsapp.net', 'Second', '.treatyrenewal auth panel');
  for (const [id, name, verdict] of judges) {
    await sayAs(p, id, name, `.treatyrenewal auth judge ${verdict}`,
      { mentions: ['q@s.whatsapp.net'] });
  }
  const h2Stones = hopeful2.j.stones;
  await sayAs(p, 'q@s.whatsapp.net', 'Second', '.renewalsunset precedent cite');
  assert.equal(hopeful2.j.stones, h2Stones - 5); // royalty paid by citer
  assert.equal(p.db.novelWorld.authPanelPrecedents[0].royaltyPool, 5);
  const hStones = hopeful.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetappeal royalty')).text, /PANEL-PRECEDENT ROYALTIES/);
  assert.equal(hopeful.j.stones, hStones + 5);
  assert.equal(hopeful.n.panelRoyalties, 5);
});
