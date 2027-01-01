import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, regaliaPower, FORGERY_TRIAL_BOND, forgeryProven,
  reserveOpening, reserveMet, DISSENT_OVERRULE_VOTES, chainCitationDiscount,
  precedentBond, dissentBondDiscount, COUNTER_VETO_VOTES,
  tripleUltimateDamage, comboUltimateDamage, fusionUltimateDamage,
  ultimateDamage, REMOVAL_APPEAL_BOND_MIN, removalBondReturn, whistleBounty,
  RELEGATION_PTS, dowryEscrowInterest, leagueDivisionFor,
  royaltySuitDamages, MASTER_COURSE_HERBS, masterResistance,
  poisonResistanceFor, syndicateMergerPrice, buybackAuctionNet,
  CAPSTONE_SYNERGY_FACILITIES, capstoneCount, capstoneSynergyBonus,
  poolSolvencyDividend, hunterPayoutRate, hallUpgradeBondBonus,
  TREATY_RENEWAL_RATIFY_DAYS, TREATY_RENEWAL_RATIFIED_FINE_PTS,
  treatyFinePts, AUTH_PANEL_APPEAL_BOND, AUTH_PANEL_APPEAL_APPROVALS }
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

test('registry carries wave 13, 3669 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['provenancetrial', 'dissentoverrule', 'counterveto',
    'removalbond', 'playoffrelegation', 'royaltysuit', 'syndicatemerger',
    'capstonesynergy', 'renewalratify'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery trial strikes short chain, reserve auction returns unmet set', async () => {
  assert.equal(FORGERY_TRIAL_BOND, 50);
  assert.equal(forgeryProven(['Peace', 'Collector'], true), false);
  assert.equal(forgeryProven(['Collector'], true), true);
  assert.equal(reserveOpening(500), 250);
  assert.equal(reserveMet({ reserve: 500, price: 300 }), false);
  const p = mk(); const a = rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'x@s.whatsapp.net', 'Bidder');
  c.n.regalia = ['crown', 'robe'];
  c.n.relicProvenance = { robe: ['Peace', 'Collector'] };
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.relicprovenance stamp robe');
  assert.equal(regaliaPower(c.n), 130);
  const aStones = a.j.stones, cStones = c.j.stones;
  assert.match((await say(p, '.provenancetrial trial @w robe',
    { mentions: ['w@s.whatsapp.net'] })).text, /FORGERY TRIAL FAILED/);
  assert.equal(a.j.stones, aStones - 50);
  assert.equal(c.j.stones, cStones + 50);
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.relicprovenance stamp crown');
  assert.equal(regaliaPower(c.n), 140); // short chain stamped +10
  assert.match((await say(p, '.provenancetrial trial @w crown',
    { mentions: ['w@s.whatsapp.net'] })).text, /PROVENANCE FORGERY PROVEN/);
  assert.equal(regaliaPower(c.n), 130); // stamp struck, power with it
  assert.equal(a.n.forgeryTrialsWon, 1);
  const listed = await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.provenancetrial reserve list 500');
  const lotId = listed.text.match(/RESERVE AUCTION #(\d+)/)[1];
  assert.equal(regaliaPower(c.n), 0);
  d.j.stones = 5000;
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder',
    `.relicprovenance set bid ${lotId} 300`);
  assert.equal(d.j.stones, 4700);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    `.relicprovenance set close ${lotId}`)).text, /RESERVE NOT MET/);
  assert.equal(d.j.stones, 5000); // bidder refunded whole
  assert.deepEqual(c.n.regalia, ['crown', 'robe']); // set returns whole
  const relisted = await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.provenancetrial reserve list 500');
  const lot2 = relisted.text.match(/RESERVE AUCTION #(\d+)/)[1];
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder',
    `.relicprovenance set bid ${lot2} 600`);
  const cBefore = c.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    `.relicprovenance set close ${lot2}`)).text, /SET SOLD/);
  assert.equal(c.j.stones, cBefore + 570);
  assert.deepEqual(d.n.regalia, ['crown', 'robe']);
});

test('dissent overruling kills discount, chain citation discounts bond', async () => {
  assert.equal(DISSENT_OVERRULE_VOTES, 2);
  const p = mk(); const x = rich(p);
  const y = rich(p, 'w@s.whatsapp.net', 'Winner');
  x.j.stones = 2000; y.j.stones = 2000;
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
    appellantName: 'Peace', winnerName: 'Winner', chain: 2,
    citations: 0, chained: true, at: Date.now() }];
  assert.equal(precedentBond(200, p.db.novelWorld.precedents), 190);
  const jurors = [['y@s.whatsapp.net', 'JurorTwo'], ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of jurors) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100;
  }
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo',
    '.dissentoverrule cite 9')).text, /CHAIN PRECEDENT CITED/);
  assert.equal(chainCitationDiscount(p.db.novelWorld.precedents), 5);
  assert.equal(precedentBond(200, p.db.novelWorld.precedents), 185);
  assert.equal(dissentBondDiscount(p.db.novelWorld.arbitrationRulings[7]), 15);
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo',
    '.dissentoverrule overrule 7')).text, /DISSENT OVERRULING VOICE/);
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JurorThree',
    '.dissentoverrule overrule 7')).text, /DISSENT OVERRULED/);
  assert.equal(dissentBondDiscount(p.db.novelWorld.arbitrationRulings[7]), 0);
  // 185 = precedent/citation-discounted bond, no dissent discount left
  assert.match((await say(p, '.sectregalia appeal 7')).text,
    /appeal bond 185 escrowed/);
});

test('counter-veto re-strikes restored curse, triple combo rides ultimate', async () => {
  assert.equal(COUNTER_VETO_VOTES, 2);
  assert.equal(tripleUltimateDamage(comboUltimateDamage(
    fusionUltimateDamage(ultimateDamage(3, 6)))), 2688);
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
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.curseoverride override ironroot')).text, /CURSE VETO OVERRIDDEN/);
  assert.deepEqual(raid.overriddenCurses, ['ironroot']);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain',
    '.counterveto counter ironroot')).text, /COUNTER-VETO VOICE/);
  assert.match((await say(p, '.counterveto counter ironroot')).text,
    /OVERRIDE COUNTER-VETOED/);
  assert.deepEqual(raid.vetoedCurses, ['ironroot']);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.cursefusion pick ironroot')).text, /vetoed/);
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion pick silence');
  await say(p, '.raiddraft pick armored');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raiddraft ban thorns');
  await say(p, '.raiddraft pick vampiric');
  assert.match((await say(p, '.raiddraft curse silence')).text, /DRAFT SEALED/);
  await say(p, '.cursefusion fuse bloodmoon');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion fuse bloodmoon');
  raid.roles = { 'u@s.whatsapp.net': 'vanguard',
    'v@s.whatsapp.net': 'support', 'w@s.whatsapp.net': 'tactician' };
  assert.match((await say(p, '.curseoverride combo bulwarkslam')).text,
    /ULTIMATE COMBO PRIMED/);
  assert.match((await say(p, '.counterveto triple spearheadpierce')).text,
    /TRIPLE COMBO PRIMED/);
  raid.ultCharge = 6;
  const hpBefore = raid.hp;
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /FUSION TRIPLE COMBO ULTIMATE/);
  assert.match(ult.text, /2688 damage/);
  assert.equal(raid.hp, hpBefore - 2688);
  assert.equal(raid.ultimateCombo, null);
  assert.equal(raid.tripleCombo, null);
  assert.equal(a.n.tripleCombos, 1);
});

test('whistleblower bounty pays from treasury, appeal bond returns +10%', async () => {
  assert.equal(REMOVAL_APPEAL_BOND_MIN, 100);
  assert.equal(removalBondReturn(1000), 1100);
  assert.equal(whistleBounty(9000, 8000), 100);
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
  const bWallet = b.u.wallet;
  const treasuryBefore = p.db.novelWorld.treasuries.qinghe.balance;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.removalbond whistle')).text, /WHISTLEBLOWER BOUNTY/);
  assert.equal(b.u.wallet, bWallet + 100);
  assert.equal(p.db.novelWorld.treasuries.qinghe.balance, treasuryBefore - 100);
  assert.equal(b.n.whistleBounties, 1);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentaudit audit')).text, /REGENT AUDIT FINDING/);
  a.n.citizen.lifetime = 20; b.n.citizen.lifetime = 20;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentrecall recall');
  assert.match((await say(p, '.regentrecall recall')).text, /REGENT RECALLED/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.regentappeal appeal')).text, /REMOVAL APPEAL FILED/);
  const regentStones = regent.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.removalbond bond 1000')).text, /REMOVAL APPEAL BOND POSTED/);
  assert.equal(regent.j.stones, regentStones - 1000);
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentappeal support');
  assert.match((await say(p, '.regentappeal support')).text,
    /REMOVAL APPEAL UPHELD/);
  assert.equal(town.regent, 'w@s.whatsapp.net');
  assert.equal(regent.j.stones, regentStones + 100); // bond back +10%
});

test('relegation playoff drops division, dowry escrow interest pays on release', async () => {
  assert.equal(RELEGATION_PTS, 3);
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
  const raced = await say(p, '.playoffrelegation race');
  assert.match(raced.text, /RELEGATION PLAYOFF 1/);
  assert.match(raced.text, /RELEGATED: Gold Division → Silver Division/);
  assert.equal(a.n.leaguePts, 10);
  assert.equal(leagueDivisionFor(a.n.leaguePts), 1);
  assert.equal(a.n.relegations, 1);
  assert.equal(b.n.leaguePts, 11);
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  await say(p, '.stableleague marry propose @v', { mentions: ['v@s.whatsapp.net'] });
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague marry accept');
  assert.match((await say(p, '.leagueplayoff dowry escrow 1000')).text,
    /DOWRY ESCROWED/);
  p.db.novelWorld.dowryEscrows['u@s.whatsapp.net'].at -= 5 * 86400e3;
  assert.match((await say(p, '.playoffrelegation dowry')).text,
    /interest accrued 50 stones/);
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.leagueplayoff dowry release')).text, /DOWRY ESCROW RELEASED/);
  assert.equal(b.j.stones, bStones + 1050); // escrow + 5 days interest
  assert.match((await say(p, '.mountrace household train')).text,
    /Servant-form beasts \+45 power/); // interest-fattened dowry tier 2
});

test('royalty-audit suit collects double rebate, master course deepens strain', async () => {
  assert.equal(royaltySuitDamages(10), 20);
  assert.equal(MASTER_COURSE_HERBS, 30);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.patentcompulsory license Jade Formula');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.royaltyaudit audit Jade Formula')).text, /COMPULSORY-ROYALTY AUDIT/);
  const aStones = a.j.stones, bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.royaltysuit suit Jade Formula')).text, /ROYALTY-AUDIT SUIT SETTLED/);
  assert.equal(b.j.stones, bStones + 20);
  assert.equal(a.j.stones, aStones - 20);
  assert.equal(b.n.royaltySuits, 1);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 3, rot: 1 } };
  const herbs = c.j.mats.herbs;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.royaltysuit master venom')).text, /MASTER COURSE/);
  assert.equal(c.j.mats.herbs, herbs - 30);
  assert.equal(masterResistance(c.n, 'venom'), 0.03);
  assert.equal(Math.round(poisonResistanceFor(c.n, 'venom') * 100), 21);
});

test('gen10 syndicate merger unions seats, buyback auction transfers seat', async () => {
  assert.equal(syndicateMergerPrice(11000, 10000), 11000);
  assert.equal(buybackAuctionNet(600), 570);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const d = rich(p, 'x@s.whatsapp.net', 'Buyer');
  d.j.stones = 50000;
  a.n.offspring = [
    { name: 'Circle', form: 'Origin-Void Dragon of the First Nothing',
      gen: 10, lineage: 'apex+mystic', parents: ['A', 'B'], power: 20000,
      xp: 0, evolutions: 1, branch2: 'originvoid' },
    { name: 'Ring', form: 'River Returning to the Source of Void',
      gen: 10, lineage: 'swift+mystic', parents: ['C', 'D'], power: 18000,
      xp: 0, evolutions: 1, branch2: 'originvoid' },
  ];
  a.n.offspring.reverse(); // list stands the last gen10 beast (Circle)
  const lotA = (await say(p, '.gen10syndicate list 11000')).text
    .match(/lot #(\d+)/)[1];
  // second listing stands the other gen10 beast
  a.n.offspring = a.n.offspring.filter(o => o.name === 'Ring');
  const lotB = (await say(p, '.gen10syndicate list 10000')).text
    .match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.gen10syndicate join ${lotB}`);
  assert.match((await say(p, `.syndicatemerger merge ${lotA} ${lotB}`)).text,
    /GEN10 SYNDICATE MERGER/);
  assert.equal(p.db.novelWorld.studSyndicates.length, 1);
  const lot = p.db.novelWorld.studSyndicates[0];
  assert.equal(lot.price, 11000);
  assert.deepEqual(Object.keys(lot.members).sort(),
    ['u@s.whatsapp.net', 'v@s.whatsapp.net']);
  const auctionId = (await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.syndicatemerger auction list ${lotA} 500`)).text
    .match(/BUYBACK AUCTION #(\d+)/)[1];
  await sayAs(p, 'x@s.whatsapp.net', 'Buyer',
    `.syndicatemerger auction bid ${auctionId} 600`);
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.syndicatemerger auction close ${auctionId}`)).text,
    /BUYBACK AUCTION SOLD/);
  assert.equal(b.j.stones, bStones + 570);
  assert.equal(lot.members['v@s.whatsapp.net'], undefined);
  assert.equal(lot.members['x@s.whatsapp.net'], 'Buyer');
});

test('capstone synergy fattens claim bond, solvency dividend pays contributor', async () => {
  assert.equal(CAPSTONE_SYNERGY_FACILITIES, 2);
  assert.equal(poolSolvencyDividend({ balance: 1000 }, [], 1000, 1000), 250);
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
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hallpool upgrade infirmary');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.halltier upgrade infirmary');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hallcapstone capstone infirmary');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hallpool upgrade trainingyard');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.halltier upgrade trainingyard');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hallcapstone capstone trainingyard');
  assert.equal(capstoneCount(p.db.novelWorld.hunterHall), 2);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.capstonesynergy synergy')).text, /CAPSTONE SYNERGY/);
  assert.equal(capstoneSynergyBonus(p.db.novelWorld.hunterHall, 300), 15);
  funder.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hunterguild join');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 1000');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.hallcapstone solvency file')).text, /SOUND/);
  const fStones = funder.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.capstonesynergy dividend')).text, /SOLVENCY DIVIDEND/);
  assert.equal(funder.j.stones, fStones + 250);
  assert.equal(p.db.novelWorld.underwritingPool.balance, 750);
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
    + hallUpgradeBondBonus(300) * 3 + 15); // capstone triple + synergy
});

test('renewal ratification hardens fine, auth panel appeal banks credit', async () => {
  assert.equal(TREATY_RENEWAL_RATIFY_DAYS, 2);
  assert.equal(TREATY_RENEWAL_RATIFIED_FINE_PTS, 35);
  assert.equal(AUTH_PANEL_APPEAL_BOND, 30);
  assert.equal(AUTH_PANEL_APPEAL_APPROVALS, 2);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  await say(p, '.treatyratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyratify ratify');
  await say(p, '.treatyrenewal renew');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyrenewal renew');
  const treaty = p.db.novelWorld.heirTreaty;
  assert.equal(treaty.renewals, 1);
  const untilBefore = treaty.until;
  assert.match((await say(p, '.renewalratify ratify')).text,
    /RENEWAL RATIFICATION VOTED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.renewalratify ratify')).text, /TREATY RENEWAL RATIFIED/);
  assert.equal(treaty.until, untilBefore + TREATY_RENEWAL_RATIFY_DAYS * 86400e3);
  assert.equal(treatyFinePts(treaty), 35);
  hopeful.n.authGuild = true; hopeful.n.authentications = 8;
  hopeful.n.authRankTier = 1;
  await sayAs(p, 'y@s.whatsapp.net', 'Hopeful', '.treatyrenewal auth panel');
  const judges = [['x@s.whatsapp.net', 'JudgeOne', 'reject'],
    ['z@s.whatsapp.net', 'JudgeTwo', 'reject'],
    ['q@s.whatsapp.net', 'JudgeThree', 'approve']];
  let last;
  for (const [id, name, verdict] of judges) {
    const judge = rich(p, id, name); judge.n.authGuild = true;
    last = await sayAs(p, id, name, `.treatyrenewal auth judge ${verdict}`,
      { mentions: ['y@s.whatsapp.net'] });
  }
  assert.match(last.text, /AUTH TRIAL PANEL REJECTED/);
  const hStones = hopeful.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.renewalratify auth appeal')).text, /AUTH PANEL APPEAL FILED/);
  assert.equal(hopeful.j.stones, hStones - 30);
  await sayAs(p, 'x@s.whatsapp.net', 'JudgeOne',
    '.renewalratify auth judge @y approve', { mentions: ['y@s.whatsapp.net'] });
  assert.match((await sayAs(p, 'z@s.whatsapp.net', 'JudgeTwo',
    '.renewalratify auth judge @y approve',
    { mentions: ['y@s.whatsapp.net'] })).text, /AUTH PANEL APPEAL UPHELD/);
  assert.equal(hopeful.n.authTrialCredit, 2);
  assert.equal(hopeful.j.stones, hStones); // appeal bond returned
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.treatyratify auth promote')).text,
    /AUTHENTICATION GUILD PROMOTION — Hopeful, Seal Master/);
  assert.equal(hopeful.n.authRankTier, 2);
});
