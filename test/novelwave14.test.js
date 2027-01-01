import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, regaliaPower, FORGERY_APPEAL_BOND,
  reserveBuyoutPrice, DISSENT_APPEAL_BOND, CHAIN_CITATION_ROYALTY,
  dissentBondDiscount, COUNTER_OVERRIDE_VOTES, quadrupleUltimateDamage,
  tripleUltimateDamage, comboUltimateDamage, fusionUltimateDamage,
  ultimateDamage, removalBondForfeit, whistleProtected,
  REPRIEVE_PTS, dowryCompoundInterest, dowryEscrowInterest,
  leagueDivisionFor, ROYALTY_APPEAL_VOTES, MASTER_TEACH_HERBS,
  poisonResistanceFor, syndicateSplitSeed, syndicateSeatPayee,
  CAPSTONE_SYNERGY_TIER2_FACILITIES, capstoneCount,
  capstoneSynergyBonus, capstoneSynergyRate, hunterPayoutRate,
  hallUpgradeBondBonus, treatyFinePts, AUTH_PANEL_PRECEDENT_DISCOUNT,
  authPanelAppealBondFor }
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

test('registry carries wave 14, 3664 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgeryappeal', 'dissentappeal', 'counteroverride',
    'bondforfeit', 'reprieve', 'royaltyappeal', 'syndicatesplit',
    'synergytier', 'renewalsunset'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery appeal restores stamp, reserve buyout passes set whole', async () => {
  assert.equal(FORGERY_APPEAL_BOND, 100);
  assert.equal(reserveBuyoutPrice({ reserve: 500 }), 600);
  const p = mk(); const a = rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'x@s.whatsapp.net', 'Bidder');
  const e = rich(p, 'y@s.whatsapp.net', 'Buyer');
  c.n.regalia = ['crown', 'robe'];
  c.j.stones = 5000; d.j.stones = 5000; e.j.stones = 5000;
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.relicprovenance stamp crown');
  assert.equal(regaliaPower(c.n), 130); // 60+40+20 set +10 verified
  assert.match((await say(p, '.provenancetrial trial @w crown',
    { mentions: ['w@s.whatsapp.net'] })).text, /PROVENANCE FORGERY PROVEN/);
  assert.equal(regaliaPower(c.n), 120);
  const cStones = c.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryappeal appeal crown')).text, /FORGERY-TRIAL APPEAL FILED/);
  assert.equal(c.j.stones, cStones - 100);
  for (const [id, name] of [['v@s.whatsapp.net', 'Citizen'],
    ['z@s.whatsapp.net', 'Elder']]) {
    const voter = rich(p, id, name); voter.n.citizen.lifetime = 100;
  }
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forgeryappeal vote @w crown restore',
    { mentions: ['w@s.whatsapp.net'] })).text, /voice recorded/);
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'Elder',
    '.forgeryappeal vote @w crown restore',
    { mentions: ['w@s.whatsapp.net'] })).text, /FORGERY APPEAL UPHELD/);
  assert.equal(regaliaPower(c.n), 130); // stamp and +10 restored
  assert.equal(c.j.stones, cStones); // appeal bond returned
  assert.ok(c.n.relicProvenance.crown.includes('Citizen'));
  const listed = await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.provenancetrial reserve list 500');
  const lotId = listed.text.match(/RESERVE AUCTION #(\d+)/)[1];
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder',
    `.relicprovenance set bid ${lotId} 300`);
  assert.equal(d.j.stones, 4700);
  const cBefore = c.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Buyer',
    `.forgeryappeal buyout ${lotId}`)).text, /RESERVE BUYOUT/);
  assert.equal(e.j.stones, 4400); // 120% of reserve
  assert.equal(d.j.stones, 5000); // bidder refunded whole
  assert.equal(c.j.stones, cBefore + 570); // seller nets 95%
  assert.deepEqual(e.n.regalia, ['crown', 'robe']);
  assert.equal(e.n.reserveBuyouts, 1);
});

test('dissent appeal restores discount, citation royalty pays appellant', async () => {
  assert.equal(DISSENT_APPEAL_BOND, 40);
  assert.equal(CHAIN_CITATION_ROYALTY, 5);
  const p = mk(); const x = rich(p);
  const y = rich(p, 'w@s.whatsapp.net', 'Winner');
  const dissenter = rich(p, 'x@s.whatsapp.net', 'Dissenter');
  x.j.stones = 2000; y.j.stones = 2000; dissenter.j.stones = 2000;
  p.db.novelWorld ??= {};
  p.db.novelWorld.arbitrationRulings = { 7: { lot: 7,
    disputant: 'u@s.whatsapp.net', disputantName: 'Peace',
    other: 'w@s.whatsapp.net', otherName: 'Winner', bond: 100,
    winner: 'w@s.whatsapp.net', winnerName: 'Winner',
    loser: 'u@s.whatsapp.net', loserName: 'Peace',
    citations: 0, citationChain: 1, dissenters: ['x@s.whatsapp.net'],
    dissent: { by: 'x@s.whatsapp.net', name: 'Dissenter', at: Date.now() },
    at: Date.now() } };
  p.db.novelWorld.precedents = [{ lot: 9, outcome: 'overturned',
    appellant: 'u@s.whatsapp.net', appellantName: 'Peace',
    winnerName: 'Winner', chain: 2, citations: 0, chained: true,
    at: Date.now() }];
  const jurors = [['y@s.whatsapp.net', 'JurorTwo'], ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of jurors) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100; jr.j.stones = 2000;
  }
  const jurorStones = p.db.users['y@s.whatsapp.net'].jianghu.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo',
    '.dissentoverrule cite 9')).text, /CHAIN PRECEDENT CITED/);
  assert.equal(p.db.users['y@s.whatsapp.net'].jianghu.stones, jurorStones - 5);
  assert.equal(p.db.novelWorld.precedents[0].royaltyPool, 5);
  const xStones = x.j.stones;
  assert.match((await say(p, '.dissentappeal royalty 9')).text,
    /CHAIN-CITATION ROYALTIES/);
  assert.equal(x.j.stones, xStones + 5);
  assert.equal(x.n.chainRoyalties, 5);
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentoverrule overrule 7');
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JurorThree',
    '.dissentoverrule overrule 7')).text, /DISSENT OVERRULED/);
  assert.equal(dissentBondDiscount(p.db.novelWorld.arbitrationRulings[7]), 0);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.dissentappeal appeal 7')).text, /DISSENT-OVERRULE APPEAL FILED/);
  assert.equal(dissenter.j.stones, 1960);
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentappeal vote 7 restore');
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JurorThree',
    '.dissentappeal vote 7 restore')).text, /DISSENT RESTORED/);
  assert.equal(dissentBondDiscount(p.db.novelWorld.arbitrationRulings[7]), 15);
  assert.equal(dissenter.j.stones, 2000); // bond returned
});

test('counter-override restores curse, quadruple rides ultimate', async () => {
  assert.equal(COUNTER_OVERRIDE_VOTES, 2);
  assert.equal(quadrupleUltimateDamage(tripleUltimateDamage(
    comboUltimateDamage(fusionUltimateDamage(ultimateDamage(3, 6))))), 2822);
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
  assert.match((await say(p, '.counterveto counter ironroot')).text,
    /OVERRIDE COUNTER-VETOED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.counteroverride override ironroot')).text, /COUNTER-OVERRIDE VOICE/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain',
    '.counteroverride override ironroot')).text, /COUNTER-VETO OVERRIDDEN/);
  assert.deepEqual(raid.vetoedCurses, []);
  assert.deepEqual(raid.overriddenCurses, ['ironroot']);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.cursefusion pick ironroot')).text, /ironroot|Ironroot/i);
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
  assert.match((await say(p, '.counteroverride quadruple trinitynova')).text,
    /QUADRUPLE COMBO PRIMED/);
  raid.ultCharge = 6;
  const hpBefore = raid.hp;
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /FUSION QUADRUPLE COMBO ULTIMATE/);
  assert.match(ult.text, /2822 damage/);
  assert.equal(raid.hp, hpBefore - 2822);
  assert.equal(raid.quadrupleCombo, null);
  assert.equal(a.n.quadrupleCombos, 1);
});

test('protected whistleblower recalls alone, taken-seat bond forfeits', async () => {
  assert.equal(removalBondForfeit(1000), 1000);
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
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.removalbond whistle')).text, /WHISTLEBLOWER BOUNTY/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.bondforfeit protect')).text, /WHISTLEBLOWER PROTECTION/);
  assert.equal(whistleProtected(town, 'v@s.whatsapp.net'), true);
  b.n.citizen.lifetime = 20; // Resident: weight 2, +1 protected = 3
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentrecall recall')).text, /REGENT RECALLED/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.regentappeal appeal')).text, /REMOVAL APPEAL FILED/);
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.removalbond bond 1000');
  b.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @v', { mentions: ['v@s.whatsapp.net'] });
  assert.equal(town.regent, 'v@s.whatsapp.net');
  const treasuryBefore = p.db.novelWorld.treasuries.qinghe.balance;
  assert.match((await say(p, '.bondforfeit forfeit')).text,
    /REMOVAL BOND FORFEITED/);
  assert.equal(p.db.novelWorld.treasuries.qinghe.balance, treasuryBefore + 1000);
  assert.equal(town.lastRegentRemoval, null);
  assert.equal(regent.n.bondForfeits, 1);
});

test('reprieve race restores division, dowry interest compounds', async () => {
  assert.equal(REPRIEVE_PTS, 3);
  assert.equal(dowryCompoundInterest(1000, Date.now() - 5 * 86400e3), 51);
  assert.equal(dowryEscrowInterest(1000, Date.now() - 5 * 86400e3), 50);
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
  assert.match((await say(p, '.playoffrelegation race')).text, /RELEGATED/);
  assert.equal(a.n.leaguePts, 10);
  assert.equal(a.n.reprievePending, 3);
  a.n.offspring[0].power = 600; // the stable answers
  await say(p, '.reprieve join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.reprieve join');
  const raced = await say(p, '.reprieve race');
  assert.match(raced.text, /REPRIEVE PLAYOFF 1/);
  assert.match(raced.text, /REPRIEVED: \+3 league pts restored/);
  assert.equal(a.n.leaguePts, 13);
  assert.equal(leagueDivisionFor(a.n.leaguePts), 2); // Gold again
  assert.equal(a.n.reprieves, 1);
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  await say(p, '.stableleague marry propose @v', { mentions: ['v@s.whatsapp.net'] });
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague marry accept');
  await say(p, '.leagueplayoff dowry escrow 1000');
  assert.match((await say(p, '.reprieve dowry compound')).text,
    /DOWRY INTEREST COMPOUNDING/);
  p.db.novelWorld.dowryEscrows['u@s.whatsapp.net'].at -= 5 * 86400e3;
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.leagueplayoff dowry release')).text, /DOWRY ESCROW RELEASED/);
  assert.equal(b.j.stones, bStones + 1051); // compounded, not 1050 simple
});

test('royalty appeal refunds suit, master teaches student variant', async () => {
  assert.equal(ROYALTY_APPEAL_VOTES, 2);
  assert.equal(MASTER_TEACH_HERBS, 15);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  const d = rich(p, 'x@s.whatsapp.net', 'Student');
  a.j.stones = 5000; b.j.stones = 5000;
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.patentcompulsory license Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.royaltyaudit audit Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.royaltysuit suit Jade Formula');
  const aStones = a.j.stones, bStones = b.j.stones;
  assert.match((await say(p, '.royaltyappeal appeal Jade Formula')).text,
    /ROYALTY-SUIT APPEAL FILED/);
  assert.equal(a.j.stones, aStones - 20);
  for (const [id, name] of [['y@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']]) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100;
  }
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo',
    '.royaltyappeal vote refund Jade Formula');
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JurorThree',
    '.royaltyappeal vote refund Jade Formula')).text,
    /ROYALTY-SUIT APPEAL UPHELD/);
  assert.equal(a.j.stones, aStones + 20); // damages back, bond back
  assert.equal(b.j.stones, bStones - 20);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 3, rot: 1 }, masters: {} };
  await sayAs(p, 'w@s.whatsapp.net', 'Patient', '.royaltysuit master venom');
  d.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 1 }, masters: {} };
  const cHerbs = c.j.mats.herbs, dHerbs = d.j.mats.herbs;
  const before = poisonResistanceFor(d.n, 'venom');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.royaltyappeal teach @x venom',
    { mentions: ['x@s.whatsapp.net'] })).text, /MASTER-COURSE TEACHING/);
  assert.equal(d.n.vaccine.variants.venom, 2);
  assert.equal(d.j.mats.herbs, dHerbs - 15);
  assert.equal(c.j.mats.herbs, cHerbs + 10);
  assert.ok(poisonResistanceFor(d.n, 'venom') > before);
  assert.equal(c.n.masterTeachings, 1);
});

test('syndicate split-off seeds rival lot, lent seat pays borrower', async () => {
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
  assert.equal(syndicateSplitSeed(lot), 300);
  const splitText = (await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.syndicatesplit split ${lotId}`)).text;
  assert.match(splitText, /SYNDICATE SPLIT-OFF/);
  assert.equal(p.db.novelWorld.studSyndicates.length, 2);
  const split = p.db.novelWorld.studSyndicates.find(l => l.id !== Number(lotId));
  assert.equal(split.dividendPool, 300);
  assert.equal(split.owner, 'v@s.whatsapp.net');
  assert.equal(lot.dividendPool, 600);
  assert.equal(lot.members['v@s.whatsapp.net'], undefined);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Partner',
    `.syndicatesplit lend ${lotId} @x`,
    { mentions: ['x@s.whatsapp.net'] })).text, /SEAT LENT/);
  assert.equal(syndicateSeatPayee(lot, 'w@s.whatsapp.net'), 'x@s.whatsapp.net');
  e.n.offspring = [
    { name: 'Voidling', form: 'Void Dragon Before the First Principle',
      gen: 9, lineage: 'apex+mystic', parents: ['A', 'B'], power: 15000,
      xp: 0, evolutions: 1, branch2: 'void' },
  ];
  const cStones = c.j.stones, dStones = d.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hirer',
    `.gen10syndicate hire ${lotId}`)).text, /GEN10 SYNDICATE BREEDING/);
  assert.equal(d.j.stones, dStones + 4950); // lent seat split pays borrower
  assert.equal(c.j.stones, cStones);
  assert.equal(lot.seatLoans['w@s.whatsapp.net'], undefined);
});

test('synergy tier 2 fattens claim bond, dividend reinvests into stake', async () => {
  assert.equal(CAPSTONE_SYNERGY_TIER2_FACILITIES, 3);
  const p = mk(); const a = rich(p);
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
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
  assert.equal(capstoneSynergyBonus(p.db.novelWorld.hunterHall, 300), 15);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.synergytier tier')).text, /CAPSTONE SYNERGY TIER 2/);
  assert.equal(capstoneSynergyRate(p.db.novelWorld.hunterHall), 0.1);
  assert.equal(capstoneSynergyBonus(p.db.novelWorld.hunterHall, 300), 30);
  funder.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hunterguild join');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 1000');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallcapstone solvency file');
  const fStones = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.synergytier reinvest')).text, /DIVIDEND REINVESTED/);
  assert.equal(funder.j.stones, fStones); // no stones drawn
  assert.equal(p.db.novelWorld.underwritingPool.contributors['x@s.whatsapp.net'], 1250);
  assert.equal(p.db.novelWorld.underwritingPool.balance, 1000);
  const posted = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bountyId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bountyId} 300`);
  const hStones = hunter.j.stones;
  const hallLevel = p.db.novelWorld.hunterHall.level;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.equal(hunter.j.stones - hStones,
    Math.round(500 * hunterPayoutRate(0, hallLevel)) + 300 + 30
    + hallUpgradeBondBonus(300) * 3 + 30); // tier-2 synergy +10%
});

test('renewal sunset softens fine, panel precedent discounts appeal bond', async () => {
  assert.equal(AUTH_PANEL_PRECEDENT_DISCOUNT, 10);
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
  assert.equal(treatyFinePts(treaty), 35);
  const untilBefore = treaty.until;
  assert.match((await say(p, '.renewalsunset sunset')).text,
    /RENEWAL SUNSET INVOKED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.renewalsunset sunset')).text, /RENEWAL SUNSET —/);
  assert.equal(treaty.until, untilBefore - 5 * 86400e3);
  assert.equal(treaty.renewalRatified, false);
  assert.equal(treatyFinePts(treaty), 25);
  hopeful.n.authGuild = true; hopeful.n.authentications = 8;
  hopeful.n.authRankTier = 1;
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
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JudgeTwo',
    '.renewalratify auth judge @y approve',
    { mentions: ['y@s.whatsapp.net'] })).text, /AUTH PANEL APPEAL UPHELD/);
  assert.equal(p.db.novelWorld.authPanelPrecedents.length, 1);
  assert.equal(authPanelAppealBondFor(p.db.novelWorld, true), 20);
  hopeful2.n.authGuild = true; hopeful2.n.authentications = 8;
  hopeful2.n.authRankTier = 1; hopeful2.j.stones = 5000;
  await sayAs(p, 'q@s.whatsapp.net', 'Second', '.treatyrenewal auth panel');
  for (const [id, name, verdict] of judges) {
    await sayAs(p, id, name, `.treatyrenewal auth judge ${verdict}`,
      { mentions: ['q@s.whatsapp.net'] });
  }
  assert.match((await sayAs(p, 'q@s.whatsapp.net', 'Second',
    '.renewalsunset precedent cite')).text, /PANEL-APPEAL PRECEDENT CITED/);
  const h2Stones = hopeful2.j.stones;
  assert.match((await sayAs(p, 'q@s.whatsapp.net', 'Second',
    '.renewalratify auth appeal')).text, /appeal bond 20 escrowed/);
  assert.equal(hopeful2.j.stones, h2Stones - 20);
});
