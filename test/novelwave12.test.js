import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, regaliaPower, setEscrowNet,
  REGENCY_SUCCESSION_WEIGHT, DISSENT_BOND_DISCOUNT, chainAppealBond,
  CURSE_OVERRIDE_VOTES, comboUltimateDamage, fusionUltimateDamage,
  ultimateDamage, REGENT_REMOVAL_APPEAL_SUPPORTERS, auditThresholdFor,
  PUBLIC_LEDGER_AUDIT_THRESHOLD, playoffEntryFor, playoffPromotionPts,
  leagueDivisionFor, royaltyAuditRebate, CROSS_STRAIN_COURSE_HERBS,
  poisonResistanceFor, gen10StudPower, gen10Form, dividendBuybackPrice,
  HALL_CAPSTONE_TIER, capstoneCost, hallUpgradeTier, poolSolvencyRatio,
  poolSolvencyGrade, hallUpgradeBondBonus, hunterPayoutRate,
  underwritingFee, TREATY_RENEWAL_DAYS, AUTH_TRIAL_PANEL }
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

test('registry carries wave 12, 3675 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['relicprovenance', 'precedentdissent', 'curseoverride',
    'regentappeal', 'leagueplayoff', 'royaltyaudit', 'gen10syndicate',
    'hallcapstone', 'treatyrenewal'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('provenance stamps deepen heir power, set escrow sells whole, succession votes dismiss regent', async () => {
  assert.equal(setEscrowNet(300), 285);
  assert.equal(REGENCY_SUCCESSION_WEIGHT, 3);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Successor');
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'x@s.whatsapp.net', 'Sectmate');
  a.n.crownedHeir = true;
  a.n.immortalSect = { id: 'jadecourt', merit: 500, rank: 4, joinedAt: 0, stipendAt: 0 };
  a.n.regalia = ['crown', 'robe'];
  b.n.immortalSect = { id: 'jadecourt', merit: 100, rank: 2, joinedAt: 0, stipendAt: 0 };
  c.n.immortalSect = { id: 'jadecourt', merit: 50, rank: 1, joinedAt: 0, stipendAt: 0 };
  d.n.immortalSect = { id: 'jadecourt', merit: 50, rank: 1, joinedAt: 0, stipendAt: 0 };
  await say(p, '.heirinherit designate @v', { mentions: ['v@s.whatsapp.net'] });
  await say(p, '.heirinherit abdicate');
  assert.deepEqual(b.n.relicProvenance.robe, ['Peace', 'Successor']);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.relicprovenance vote dismiss')).text, /SUCCESSION VOTE/);
  assert.ok(p.db.novelWorld.sectRegencies.jadecourt);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Sectmate',
    '.relicprovenance vote dismiss')).text, /SUCCESSION SETTLED/);
  assert.equal(p.db.novelWorld.sectRegencies.jadecourt, undefined);
  assert.equal(regaliaPower(b.n), 120);
  const listed = await sayAs(p, 'v@s.whatsapp.net', 'Successor',
    '.relicprovenance set list 200');
  const lotId = listed.text.match(/SET ESCROW #(\d+)/)[1];
  assert.equal(regaliaPower(b.n), 0); // whole set escrowed
  await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    `.relicprovenance set bid ${lotId} 300`);
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Successor',
    `.relicprovenance set close ${lotId}`)).text, /SET SOLD/);
  assert.equal(b.j.stones, bStones + 285);
  assert.deepEqual(c.n.regalia, ['crown', 'robe']);
  assert.equal(regaliaPower(c.n), 120);
  assert.deepEqual(c.n.relicProvenance.robe,
    ['Peace', 'Successor', 'Collector']);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.relicprovenance stamp robe')).text, /PROVENANCE VERIFIED/);
  assert.equal(regaliaPower(c.n), 130); // verified provenance +10
});

test('dissent discounts appeal bond, chain-of-appeals flips precedent', async () => {
  assert.equal(DISSENT_BOND_DISCOUNT, 15);
  assert.equal(chainAppealBond(185), 370);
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
    at: Date.now() } };
  const juror = rich(p, 'x@s.whatsapp.net', 'Dissenter');
  juror.n.citizen.lifetime = 100;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.precedentdissent dissent 7')).text, /DISSENT OPINION FILED/);
  assert.match((await say(p, '.sectregalia appeal 7')).text,
    /appeal bond 185 escrowed/); // 200 - 15 dissent discount
  const panel = [['x@s.whatsapp.net', 'Dissenter'],
    ['y@s.whatsapp.net', 'JurorTwo'], ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of panel.slice(1)) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100;
  }
  for (const [id, name] of panel)
    await sayAs(p, id, name, '.sectregalia appeal vote 7 uphold');
  assert.equal(p.db.novelWorld.appealOutcomes[7].outcome, 'upheld');
  assert.match((await say(p, '.precedentdissent chain 7')).text,
    /CHAIN-OF-APPEALS FILED/);
  assert.match((await say(p, '.precedentdissent chain 7')).text,
    /already stands/);
  let last;
  for (const [id, name] of panel)
    last = await sayAs(p, id, name, '.precedentdissent vote 7 appellant');
  assert.match(last.text, /CHAIN APPEAL OVERTURNED/);
  const precedent = p.db.novelWorld.precedents.at(-1);
  assert.equal(precedent.outcome, 'overturned');
  assert.equal(precedent.chain, 2);
  assert.equal(x.n.chainAppeals, 1);
});

test('curse veto override restores pick and seal, combo rides fusion ultimate', async () => {
  assert.equal(CURSE_OVERRIDE_VOTES, 2);
  assert.equal(comboUltimateDamage(fusionUltimateDamage(
    ultimateDamage(3, 6))), 2444);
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
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.cursefusion pick ironroot')).text, /vetoed/);
  assert.match((await say(p, '.curseoverride override ironroot')).text,
    /VETO OVERRIDE VOICE/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.curseoverride override ironroot')).text, /CURSE VETO OVERRIDDEN/);
  assert.equal(raid.vetoedCurses.length, 0);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.cursefusion pick ironroot')).text, /CURSE PICKED/);
  await say(p, '.raiddraft pick armored');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raiddraft ban thorns');
  await say(p, '.raiddraft pick vampiric');
  assert.match((await say(p, '.raiddraft curse ironroot')).text,
    /DRAFT SEALED/);
  await say(p, '.cursefusion fuse silence');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion fuse silence');
  raid.roles = { 'u@s.whatsapp.net': 'vanguard', 'v@s.whatsapp.net': 'support' };
  assert.match((await say(p, '.curseoverride combo bulwarkslam')).text,
    /ULTIMATE COMBO PRIMED/);
  raid.ultCharge = 6;
  const hpBefore = raid.hp;
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /FUSION COMBO ULTIMATE — Bulwark Slam/);
  assert.match(ult.text, /2444 damage/);
  assert.equal(raid.hp, hpBefore - 2444);
  assert.equal(raid.draft.fusedCurse, null);
  assert.equal(raid.ultimateCombo, null);
  assert.equal(a.n.ultimateCombos, 1);
});

test('public ledger lowers audit line, removal appeal reseats recalled regent', async () => {
  assert.equal(REGENT_REMOVAL_APPEAL_SUPPORTERS, 2);
  assert.equal(auditThresholdFor({ ledgerPublic: true }),
    PUBLIC_LEDGER_AUDIT_THRESHOLD);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const regent = rich(p, 'w@s.whatsapp.net', 'Regent');
  await electMayor(p, a, b);
  regent.n.citizen.pts = 100; regent.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @w', { mentions: ['w@s.whatsapp.net'] });
  const town = p.db.novelWorld.mayors.qinghe;
  town.termAt = Date.now() - 8 * 86400e3;
  await say(p, '.mayorbudget crisis');
  p.db.novelWorld.treasuries.qinghe.balance = 20000;
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.mayorbudget set wall 9000');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentappeal ledger publish')).text, /AUDIT LEDGER PUBLISHED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentappeal ledger')).text, /budget wall/);
  const regentWallet = regent.u.wallet;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentaudit audit')).text, /REGENT AUDIT FINDING/);
  assert.equal(regent.u.wallet, regentWallet - 900); // 9000 over public line
  a.n.citizen.lifetime = 20; b.n.citizen.lifetime = 20;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentrecall recall');
  assert.match((await say(p, '.regentrecall recall')).text, /REGENT RECALLED/);
  assert.equal(town.regent, null);
  assert.equal(town.lastRegentRemoval.reason, 'recall');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.regentappeal appeal')).text, /REMOVAL APPEAL FILED/);
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentappeal support');
  assert.match((await say(p, '.regentappeal support')).text,
    /REMOVAL APPEAL UPHELD/);
  assert.equal(town.regent, 'w@s.whatsapp.net');
  assert.equal(regent.n.regentRemovalAppeals, 1);
});

test('promotion playoff promotes division, dowry escrow trains only once released', async () => {
  assert.equal(playoffEntryFor(10), 400);
  assert.equal(playoffPromotionPts(10), 3);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  a.j.stats.agi = 40; b.j.stats.agi = 40;
  a.n.leaguePts = 10;
  a.n.offspring = [
    { name: 'Dawn', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 400, xp: 0, evolutions: 0, branch2: null, mount: true },
    { name: 'Pup', form: 'Thornskin Chimera', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 260, xp: 0, evolutions: 0, branch2: null, servantForm: true },
  ];
  b.n.offspring = [
    { name: 'Dusk', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 300, xp: 0, evolutions: 0, branch2: null, mount: true },
  ];
  await say(p, '.leagueplayoff join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.leagueplayoff join');
  assert.equal(p.db.novelWorld.leaguePlayoff.pool, 700);
  const raced = await say(p, '.leagueplayoff race');
  assert.match(raced.text, /PROMOTION PLAYOFF 1 — Peace's Dawn/);
  assert.match(raced.text, /PROMOTED: Silver Division → Gold Division/);
  assert.equal(a.n.leaguePts, 13);
  assert.equal(leagueDivisionFor(a.n.leaguePts), 2);
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  await say(p, '.stableleague marry propose @v', { mentions: ['v@s.whatsapp.net'] });
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague marry accept');
  a.j.stones += 2000;
  const bStones = b.j.stones;
  assert.match((await say(p, '.leagueplayoff dowry escrow 1000')).text,
    /DOWRY ESCROWED/);
  assert.equal(b.j.stones, bStones); // escrowed, not paid
  assert.match((await say(p, '.mountrace household train')).text,
    /Servant-form beasts \+35 power/); // escrow trains nobody
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.leagueplayoff dowry release')).text, /DOWRY ESCROW RELEASED/);
  assert.equal(b.j.stones, bStones + 1000);
  assert.match((await say(p, '.mountrace household train')).text,
    /Servant-form beasts \+45 power/); // released dowry tier 2
});

test('compulsory-royalty audit rebates licensee, cross-strain course raises variant', async () => {
  assert.equal(royaltyAuditRebate(108), 10);
  assert.equal(CROSS_STRAIN_COURSE_HERBS, 20);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  const patent = p.db.novelWorld.patents['jade formula'];
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.patentcompulsory license Jade Formula');
  assert.equal(patent.royalties, 108);
  assert.equal(patent.compulsoryCount, 1);
  const aStones = a.j.stones, bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.royaltyaudit audit Jade Formula')).text, /COMPULSORY-ROYALTY AUDIT/);
  assert.equal(b.j.stones, bStones + 10);
  assert.equal(a.j.stones, aStones - 10);
  assert.equal(patent.royalties, 98);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0, variants: { venom: 3 } };
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.royaltyaudit course rot')).text, /CROSS-STRAIN BOOSTER COURSE/);
  assert.equal(c.n.vaccine.variants.rot, 1);
  assert.equal(Math.round(poisonResistanceFor(c.n, 'rot') * 100), 12);
});

test('gen10 syndicate hire births gen10 young, dividend buyback leaves the split', async () => {
  assert.equal(gen10StudPower(10000, 20000), 24000);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const d = rich(p, 'x@s.whatsapp.net', 'Hirer');
  d.j.stones = 50000;
  a.n.offspring = [{ name: 'Circle', form: 'Origin-Void Dragon of the First Nothing',
    gen: 10, lineage: 'apex+mystic', parents: ['A', 'B'], power: 20000,
    xp: 0, evolutions: 1, branch2: 'originvoid' }];
  const listed = await say(p, '.gen10syndicate list 11000');
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.gen10syndicate join ${lotId}`);
  d.n.offspring = [{ name: 'VoidMate', form: 'Void Dragon Before the First Principle',
    gen: 9, lineage: 'mystic+apex', parents: ['E', 'F'], power: 10000,
    xp: 0, evolutions: 1, branch2: 'void' }];
  const hired = await sayAs(p, 'x@s.whatsapp.net', 'Hirer',
    `.gen10syndicate hire ${lotId}`);
  assert.match(hired.text, /GEN10 SYNDICATE BREEDING/);
  const child = d.n.offspring.at(-1);
  assert.equal(child.gen, 10);
  assert.equal(child.power, 24000);
  assert.equal(child.form, gen10Form('mystic+apex', 'apex+mystic'));
  const lot = p.db.novelWorld.studSyndicates.find(l => l.id === Number(lotId));
  assert.equal(lot.dividendPool, 1100);
  assert.equal(dividendBuybackPrice(lot, 'v@s.whatsapp.net'), 750);
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.gen10syndicate buyback ${lotId}`)).text, /DIVIDEND BUYBACK/);
  assert.equal(b.j.stones, bStones + 750);
  assert.equal(lot.members['v@s.whatsapp.net'], undefined);
  assert.equal(lot.dividendPool, 350);
});

test('hall capstone triples infirmary, insolvent solvency report bars pool cover', async () => {
  assert.equal(HALL_CAPSTONE_TIER, 3);
  assert.equal(capstoneCost('infirmary'), 2500);
  assert.equal(poolSolvencyGrade(0.33), 'insolvent');
  const p = mk(); const a = rich(p); a.j.stones = 5000;
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60; hunter.j.stones = 10000;
  hunter.n.bountiesClaimed = 1; hunter.n.hunterPts = 30;
  funder.j.stones = 5000;
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterguild join');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterhall contribute 3000');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hallpool upgrade infirmary');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.halltier upgrade infirmary');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hallcapstone capstone infirmary')).text, /HALL CAPSTONE/);
  assert.equal(hallUpgradeTier(p.db.novelWorld.hunterHall, 'infirmary'), 3);
  funder.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hunterguild join');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 200');
  const posted = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bountyId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bountyId} 300`);
  await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    `.hallpool pool underwrite ${bountyId}`);
  assert.equal(poolSolvencyRatio(p.db.novelWorld.underwritingPool,
    p.db.novelWorld.bounties), 0.33);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.hallcapstone solvency file')).text, /INSOLVENT/);
  const posted2 = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bounty2 = posted2.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bounty2}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bounty2} 300`);
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 1000');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    `.hallpool pool underwrite ${bounty2}`)).text, /INSOLVENT/);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.hallcapstone solvency file')).text, /SOUND/);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    `.hallpool pool underwrite ${bounty2}`)).text, /POOL COVER POSTED/);
  const hStones = hunter.j.stones;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.equal(hunter.j.stones - hStones,
    Math.round(500 * hunterPayoutRate(0, 3)) + 300 + 30
    + hallUpgradeBondBonus(300) * 3); // capstone triples infirmary
  assert.equal(p.db.novelWorld.underwritingPool.balance,
    900 + 150 + underwritingFee(300));
});

test('treaty renewal clears sunset and extends peace, auth trial panel banks credit', async () => {
  assert.equal(TREATY_RENEWAL_DAYS, 3);
  assert.equal(AUTH_TRIAL_PANEL, 3);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  await say(p, '.treatyratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyratify ratify');
  await say(p, '.treatysunset sunset');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatysunset sunset');
  const treaty = p.db.novelWorld.heirTreaty;
  assert.ok(treaty.sunsetAt);
  const untilBefore = treaty.until;
  assert.match((await say(p, '.treatyrenewal renew')).text, /RENEWAL VOTED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.treatyrenewal renew')).text, /TREATY RENEWED/);
  assert.equal(treaty.until, untilBefore + TREATY_RENEWAL_DAYS * 86400e3);
  assert.equal(treaty.sunsetAt, null);
  assert.equal(treaty.renewals, 1);
  hopeful.n.authGuild = true; hopeful.n.authentications = 8;
  hopeful.n.authRankTier = 1;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.treatyrenewal auth panel')).text, /AUTH TRIAL PANEL OPEN/);
  const judges = [['x@s.whatsapp.net', 'JudgeOne', 'approve'],
    ['z@s.whatsapp.net', 'JudgeTwo', 'approve'],
    ['q@s.whatsapp.net', 'JudgeThree', 'reject']];
  let last;
  for (const [id, name, verdict] of judges) {
    const judge = rich(p, id, name); judge.n.authGuild = true;
    last = await sayAs(p, id, name,
      `.treatyrenewal auth judge ${verdict}`,
      { mentions: ['y@s.whatsapp.net'] });
  }
  assert.match(last.text, /AUTH TRIAL PANEL PASSED/);
  assert.equal(hopeful.n.authTrialCredit, 2);
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.treatyratify auth promote')).text,
    /AUTHENTICATION GUILD PROMOTION — Hopeful, Seal Master/);
  assert.equal(hopeful.n.authRankTier, 2);
});
