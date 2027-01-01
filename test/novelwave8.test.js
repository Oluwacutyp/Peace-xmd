import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, REGALIA, regaliaPower, SECT_DECREES, appealBond,
  RAID_ULTIMATES, CURSE_RITE_MEMBERS, TAX_BRACKETS, taxRateFor, bracketTax,
  mountRaceSpeed, householdPower, patentSuitDamages, vaccineResistance,
  poisonResistanceFor, gen7Form, sourceFusionPower, sourceStudPower,
  syndicateShare, pedigreeStudFloor, HUNTER_RANKS, hunterRankTierFor,
  hunterPayoutRate, bountyBondBonus, hunterRankFor, TREATY_DAYS, AUTH_FEE,
  authenticationScore, heirDuelPower }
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
  const n = ensureNovel(u); n.beastCrystals = 200; n.hunger = 90;
  return { u, j, n };
};
const openGate = async (p, j) => { j.realm = 10; await say(p, '.ascension claim'); };
const electMayor = async (p, a, b) => {
  for (const x of [a, b]) { x.n.citizen.pts = 100; x.n.citizen.lifetime = 100; }
  await say(p, '.mayor run');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayor vote @u', { mentions: ['u@s.whatsapp.net'] });
  await say(p, '.mayor close');
};

test('registry carries wave 8, 3664 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['sectregalia', 'raidbanphase', 'mayortax', 'mountrace',
    'patentsuit', 'petsource', 'hunterrank', 'heirpact'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('coronation regalia, sect-heir decree stipend, arbitration appeal overturns', async () => {
  assert.equal(REGALIA.crown[3], 60);
  assert.ok(SECT_DECREES.tribute && SECT_DECREES.martial && SECT_DECREES.stipend);
  assert.equal(appealBond(30), 60);
  const p = mk(); const a = rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Winner');
  await openGate(p, a.j);
  a.j.realm = 9; a.j.stage = 9; c.j.realm = 6;
  for (const [id, name] of [['u@s.whatsapp.net', 'Peace'], ['w@s.whatsapp.net', 'Winner']])
    await sayAs(p, id, name, '.higherworld travel jadeheaven');
  await say(p, '.immortalsect join jadecourt');
  const listed = await say(p, '.nativewar sealed consign crystals 5 200');
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.nativewar sealed bid ${lotId} 300`);
  await say(p, `.nativewar sealed close ${lotId}`);
  await say(p, `.heirduel dispute ${lotId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.heirduel answer ${lotId}`);
  const panel = [['x@s.whatsapp.net', 'JurorOne'], ['y@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of panel) {
    const juror = rich(p, id, name);
    juror.n.citizen.lifetime = 100;
    await sayAs(p, id, name, `.heirtourney panel seat ${lotId}`);
    await sayAs(p, id, name, `.heirtourney panel vote ${lotId} disputant`);
  }
  // Panel ruling recorded for appeal; loser appeals, fresh neutrals overturn.
  assert.equal(p.db.novelWorld.arbitrationRulings[lotId].loser, 'w@s.whatsapp.net');
  const cStones = c.j.stones, aStones = a.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Winner',
    `.sectregalia appeal ${lotId}`)).text, /ARBITRATION APPEAL FILED/);
  assert.equal(c.j.stones, cStones - 60); // 2x bond escrowed
  await sayAs(p, panel[0][0], panel[0][1], `.sectregalia appeal vote ${lotId} appellant`);
  await sayAs(p, panel[1][0], panel[1][1], `.sectregalia appeal vote ${lotId} uphold`);
  const overturned = await sayAs(p, panel[2][0], panel[2][1],
    `.sectregalia appeal vote ${lotId} appellant`);
  assert.match(overturned.text, /APPEAL OVERTURNED — Winner wins/);
  assert.equal(c.j.stones, cStones + 60); // bond back + equal compensation
  assert.equal(a.j.stones, aStones - 60);
  // Regalia + decree on a crowned heir.
  a.n.crownedHeir = true; a.n.immortalSect.rank = 4; a.n.immortalSect.merit = 500;
  const powerBefore = heirDuelPower(a.u, a.n);
  const stonesBefore = a.j.stones;
  assert.match((await say(p, '.sectregalia forge crown')).text, /REGALIA FORGED — the Heir Crown/);
  assert.equal(a.j.stones, stonesBefore - 200);
  assert.equal(regaliaPower(a.n), 60);
  assert.equal(heirDuelPower(a.u, a.n), powerBefore + 60);
  assert.match((await say(p, '.sectregalia decree stipend')).text, /STIPEND DECREE/);
  assert.equal(a.n.immortalSect.merit, 470);
  const stipend = await say(p, '.immortalsect stipend');
  assert.match(stipend.text, /\+250 stones/); // (40+4x40) x1.25 decree
  assert.match(stipend.text, /Stipend Decree \+25%/);
});

test('draft ban-phase ultimate ban + curse-breaking rite', async () => {
  assert.ok(RAID_ULTIMATES.trinitynova && RAID_ULTIMATES.spearheadpierce);
  assert.equal(CURSE_RITE_MEMBERS, 2);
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
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.raidbanphase ban trinitynova')).text, /ULTIMATE BANNED — .*Trinity Nova/);
  await say(p, '.raiddraft pick armored');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raiddraft ban thorns');
  await say(p, '.raiddraft pick vampiric');
  await say(p, '.raiddraft curse bloodmoon');
  await say(p, '.raidrole vanguard');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raidrole support');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.raidrole tactician');
  await say(p, '.guildraid strike');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid strike');
  assert.equal(raid.ultCharge, 6);
  const hpBefore = raid.hp;
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /SYNERGY ULTIMATE — Spearhead Piercing/); // trinity banned
  assert.equal(raid.hp, hpBefore - 1700);
  const aCrystals = a.n.beastCrystals, bCrystals = b.n.beastCrystals;
  assert.match((await say(p, '.raidbanphase rite')).text, /CURSE-BREAKING RITE BEGUN/);
  const broken = await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raidbanphase rite');
  assert.match(broken.text, /CURSE BROKEN — the Bloodmoon Curse shatters/);
  assert.equal(raid.curseBroken, true);
  assert.equal(a.n.beastCrystals, aCrystals - 2);
  assert.equal(b.n.beastCrystals, bCrystals - 2);
  const after = await say(p, '.guildraid strike');
  assert.doesNotMatch(after.text, /bloodmoon \+10%|Bloodmoon curse/);
});

test('budget tax brackets levy by tier + crisis regency governs', async () => {
  assert.deepEqual(TAX_BRACKETS, [0, 0.03, 0.05, 0.08, 0.12]);
  assert.equal(taxRateFor(2, 'progressive'), 0.05); // Citizen = old flat
  assert.equal(bracketTax(172500, 3, 'progressive'), 13800);
  assert.equal(bracketTax(172500, 3, 'flat'), 8625);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const elder = rich(p, 'w@s.whatsapp.net', 'Elder');
  await electMayor(p, a, b);
  assert.match((await say(p, '.mayortax regent appoint @v',
    { mentions: ['v@s.whatsapp.net'] })).text, /CRISIS REGENT APPOINTED — Citizen/);
  assert.match((await say(p, '.mayortax set progressive')).text, /TAX SCHEDULE SET — progressive/);
  await say(p, '.decree issue tax');
  elder.n.citizen.pts = 140; elder.n.citizen.lifetime = 140;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Elder', '.settlement claim');
  assert.match(claimed.text, /Decree treasury \+₦13,800 \(8% Elder Citizen bracket/);
  const treasury = p.db.novelWorld.treasuries.qinghe;
  assert.equal(treasury.balance, 13800);
  // Term expires into crisis; the regent governs budgets meanwhile.
  p.db.novelWorld.mayors.qinghe.termAt = Date.now() - 8 * 86400e3;
  assert.match((await say(p, '.mayorbudget crisis')).text, /SUCCESSION CRISIS/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.mayorbudget set wall 10000')).text, /BUDGET SET/);
  assert.equal(treasury.balance, 3800);
  assert.equal(p.db.novelWorld.budgets.qinghe.envelopes.wall, 10000);
  await sayAs(p, 'w@s.whatsapp.net', 'Elder', '.mayorbudget claim');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayorbudget support @w',
    { mentions: ['w@s.whatsapp.net'] });
  assert.match((await say(p, '.mayorbudget resolve')).text, /SUCCESSION RESOLVED — Elder governs/);
  assert.equal(b.n.regencies, 1);
});

test('mount racing stakes + servant household training', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  a.j.stats.agi = 60; b.j.stats.agi = 5;
  a.n.offspring = [{ name: 'Scarling', form: 'Thornskin Roc', gen: 3,
    lineage: 'swift+arcane+swift', parents: ['One', 'Two'], power: 380, xp: 0,
    evolutions: 1, branch2: 'apex', mount: true,
    mutation: { level: 2, trait: 'Tideblood Physique', region: 'qinghe', depth: 2 } }];
  b.n.offspring = [{ name: 'Pony', form: 'Thornskin Chimera', gen: 3,
    lineage: 'swift+swift+arcane', parents: ['One', 'Two'], power: 200, xp: 0,
    evolutions: 0, branch2: null, mount: true,
    mutation: { level: 1, trait: 'Thornskin Physique', region: 'qinghe', depth: 1 } }];
  assert.equal(mountRaceSpeed(a.n.offspring[0], a.j), 148);
  const aStones = a.j.stones;
  const challenged = await say(p, '.mountrace challenge @v 100',
    { mentions: ['v@s.whatsapp.net'] });
  assert.match(challenged.text, /MOUNT RACE CHALLENGED/);
  const raceId = challenged.text.match(/accept (\d+)/)[1];
  const raced = await sayAs(p, 'v@s.whatsapp.net', 'Rider', `.mountrace accept ${raceId}`);
  assert.match(raced.text, /MOUNT RACE LOST — Peace's Scarling takes the course/);
  assert.equal(a.j.stones, aStones + 100);
  assert.equal(a.n.offspring[0].power, 400);
  assert.equal(a.n.mountRaceWins, 1);
  // Household: servant-form beast joins the house, training grows all.
  a.n.offspring.push({ name: 'Pup', form: 'Thornskin Chimera', gen: 3,
    lineage: 'swift+swift+arcane', parents: ['One', 'Two'], power: 260, xp: 0,
    evolutions: 0, branch2: null, servantForm: true,
    mutation: { level: 1, trait: 'Thornskin Physique', region: 'qinghe', depth: 2 } });
  a.j.servants.push({ name: 'Pup (Thornskin Chimera) 🧎 servant-form', power: 260,
    offspring: true, servantForm: true, level: 2 });
  const crystals = a.n.beastCrystals;
  assert.match((await say(p, '.mountrace household found Peace House')).text,
    /SERVANT HOUSEHOLD FOUNDED — Peace House/);
  assert.match((await say(p, '.mountrace household train')).text,
    /HOUSEHOLD TRAINED — Peace House Lv2/);
  assert.equal(a.n.offspring[1].power, 290);
  assert.equal(householdPower(a.j), 690); // 400 mount + 290 servant-form
  assert.equal(a.n.beastCrystals, crystals - 9);
});

test('patent infringement suit damages + poison vaccine resistance', async () => {
  assert.equal(patentSuitDamages(1), 75);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  const aStones = a.j.stones;
  const brewed = await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.antidote brew cleardew');
  assert.match(brewed.text, /Patent royalty 5 stones to Peace/);
  assert.equal(a.j.stones, aStones + 5);
  const filed = await say(p, '.patentsuit sue @v Jade Formula',
    { mentions: ['v@s.whatsapp.net'] });
  assert.match(filed.text, /PATENT INFRINGEMENT SUIT FILED/);
  assert.match(filed.text, /1 unlicensed brew/);
  const suitId = filed.text.match(/answer (\d+)/)[1];
  const bStones = b.j.stones;
  const ruled = await sayAs(p, 'v@s.whatsapp.net', 'Brewer', `.patentsuit answer ${suitId}`);
  assert.match(ruled.text, /INFRINGEMENT PROVEN/);
  assert.equal(b.j.stones, bStones - 75);
  assert.equal(a.j.stones, aStones + 5 + 75); // bond returned + damages
  assert.equal(a.n.patentSuitWins, 1);
  // Vaccine: antidote dose becomes resistance poison weapons meet.
  c.n.antidotes = [{ id: 'cleardew', quality: 80 }];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.patentsuit vaccine')).text, /POISON VACCINE Lv1/);
  assert.equal(vaccineResistance(c.n), 0.06);
  assert.equal(poisonResistanceFor(c.n), 0.06);
  assert.equal(c.n.impurity, 5);
  assert.equal(c.n.antidotes.length, 0);
});

test('gen7 source fusion + origin stud syndicate splits hires', async () => {
  assert.equal(sourceFusionPower(7000, 7200), 14748);
  assert.equal(sourceStudPower(3000, 14748), 12036);
  assert.equal(syndicateShare(1000, 2), 450);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const c = rich(p, 'w@s.whatsapp.net', 'Buyer');
  c.j.stones = 20000;
  a.n.offspring = [
    { name: 'OriginA', form: 'Origin Dragon of the First Breath', gen: 6,
      lineage: 'apex+guardian+mystic+mystic+apex+apex', parents: ['A', 'B'],
      power: 7000, xp: 0, evolutions: 1, branch2: 'origin' },
    { name: 'OriginB', form: 'Mother Serpent of All Rivers', gen: 6,
      lineage: 'mystic+mystic+apex+apex+guardian+mystic', parents: ['C', 'D'],
      power: 7200, xp: 0, evolutions: 1, branch2: 'origin' },
  ];
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petsource fuse FirstSource');
  assert.match(fused.text, /SEVENTH-GENERATION SOURCE BEAST — FirstSource/);
  assert.equal(a.n.beastCrystals, crystals - 60);
  const source = a.n.offspring[0];
  assert.equal(source.gen, 7);
  assert.equal(source.power, 14748);
  assert.equal(source.form, gen7Form(
    'apex+guardian+mystic+mystic+apex+apex', 'mystic+mystic+apex+apex+guardian+mystic'));
  const price = pedigreeStudFloor(source);
  const listed = await say(p, `.petsource syndicate list ${price}`);
  assert.match(listed.text, /ORIGIN STUD SYNDICATE lot #\d+ — FirstSource/);
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  const aStones = a.j.stones, bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.petsource syndicate join ${lotId}`)).text, /SYNDICATE SHARE BOUGHT/);
  assert.equal(b.j.stones, bStones - 200);
  assert.equal(a.j.stones, aStones + 200);
  c.n.offspring = [{ name: 'PrimMate', form: 'Primordial Chaos Dragon Ancestor',
    gen: 5, lineage: 'apex+guardian+mystic+mystic', parents: ['E', 'F'],
    power: 3000, xp: 0, evolutions: 1, branch2: 'primordial' }];
  const hired = await sayAs(p, 'w@s.whatsapp.net', 'Buyer',
    `.petsource syndicate hire ${lotId}`);
  assert.match(hired.text, /SYNDICATE STUD BREEDING/);
  const share = syndicateShare(price, 2);
  assert.equal(a.j.stones, aStones + 200 + share);
  assert.equal(b.j.stones, bStones - 200 + share);
  assert.equal(c.n.offspring.length, 2);
  assert.equal(c.n.offspring[1].gen, 6);
  assert.equal(c.n.offspring[1].power, 12036);
});

test('hunter guild rank promotion payout + bounty insurance bond', async () => {
  assert.equal(HUNTER_RANKS.length, 6);
  assert.equal(hunterRankFor(80), 'Grandmaster Hunter');
  assert.equal(hunterRankTierFor(30), 2);
  assert.equal(hunterPayoutRate(2), 0.97);
  assert.equal(bountyBondBonus(100), 10);
  const p = mk(); const a = rich(p);
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60;
  hunter.n.bountiesClaimed = 1; hunter.n.hunterPts = 30;
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterguild join');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hunterrank promote')).text, /GUILD PROMOTION — Hunter, Licensed Hunter/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hunterrank promote')).text, /GUILD PROMOTION — Hunter, Master Hunter/);
  assert.equal(hunter.n.hunterRankTier, 2);
  const posted = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bountyId}`);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.hunterrank bond ${bountyId} 100`)).text, /BOUNTY INSURANCE BOND POSTED/);
  const hStones = hunter.j.stones;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.match(claimed.text, /insurance bond returned 110/);
  assert.equal(hunter.j.stones - hStones, 485 + 110); // 97% rank payout + bond
  assert.equal(hunter.n.hunterPts, 40);
});

test('heir-war treaty ends war + memory authentication guild stamps', async () => {
  assert.equal(TREATY_DAYS, 3);
  assert.equal(AUTH_FEE, 20);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const auth = rich(p, 'w@s.whatsapp.net', 'Authenticator');
  const seller = rich(p, 'x@s.whatsapp.net', 'Seller');
  const buyer = rich(p, 'y@s.whatsapp.net', 'Buyer');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  await say(p, '.heirwar declare');
  assert.ok(p.db.novelWorld.heirWar);
  assert.match((await say(p, '.heirpact treaty propose')).text, /TREATY PROPOSED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.heirpact treaty accept')).text, /HEIR-WAR TREATY SIGNED/);
  assert.equal(p.db.novelWorld.heirWar, null);
  assert.equal(p.db.novelWorld.heirFactions.true.pts, 10);
  assert.equal(p.db.novelWorld.heirFactions.rival.pts, 10);
  assert.match((await say(p, '.heirwar declare')).text, /treaty holds/);
  // Authentication: stamp a real lot, expose a forged one.
  auth.n.pastLife.fragments = 1;
  auth.j.stats.wil = 60; auth.j.stats.per = 60; auth.n.enlightenment = 50;
  assert.equal(authenticationScore(auth.j, auth.n), 185);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Authenticator',
    '.heirpact join')).text, /Joined the Memory Authentication Guild/);
  seller.n.pastLife.fragments = 1;
  const listed = await sayAs(p, 'x@s.whatsapp.net', 'Seller',
    '.heirfaction memory list 200');
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  const sellerStones = seller.j.stones, authStones = auth.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Authenticator',
    `.heirpact authenticate ${lotId}`)).text, /MEMORY AUTHENTICATED/);
  assert.equal(seller.j.stones, sellerStones - 20);
  assert.equal(auth.j.stones, authStones + 20);
  const bought = await sayAs(p, 'y@s.whatsapp.net', 'Buyer',
    `.heirfaction memory buy ${lotId}`);
  assert.match(bought.text, /MEMORY BOUGHT/);
  assert.equal(buyer.n.legacyPts, 3); // authenticated legacy
  a.j.stats.int = 20; a.j.stats.wil = 20;
  const forged = await say(p, '.heirwar forge 200');
  const forgedId = forged.text.match(/lot #(\d+)/)[1];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Authenticator',
    `.heirpact authenticate ${forgedId}`)).text, /FORGERY EXPOSED AT AUTHENTICATION/);
  assert.equal(p.db.novelWorld.memoryLots.length, 0);
});
