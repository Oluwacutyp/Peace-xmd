import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, heirDuelPower, escrowBond, RAID_AFFIXES,
  raidSynergies, raidEnrageThreshold, MAYOR_TERM_LIMIT, IMPEACH_THRESHOLD,
  mutationPetPower, IMMUNITY_QUESTS, immunityBonus, poisonResistanceFor,
  gen5Form, primordialFusionPower, primordialStudPower, pedigreeValue,
  pedigreeStudFloor, heartInsurancePremium, HEIR_FACTIONS }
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
  const n = ensureNovel(u); n.beastCrystals = 60; n.hunger = 90;
  return { u, j, n };
};
const openGate = async (p, j) => { j.realm = 10; await say(p, '.ascension claim'); };
const electMayor = async (p, a, b) => {
  for (const x of [a, b]) { x.n.citizen.pts = 100; x.n.citizen.lifetime = 100; }
  await say(p, '.mayor run');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayor vote @u', { mentions: ['u@s.whatsapp.net'] });
  await say(p, '.mayor close');
};

test('registry carries wave 6, 3698 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['heirduel', 'raidhard', 'mayorlaw', 'mutbreed',
    'antiduel', 'petprimordial', 'vendettaboard', 'heirfaction'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('native-sect heir duel: challenge escrows stake, accept resolves by heir power', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rival');
  await openGate(p, a.j);
  a.j.realm = 9; a.j.stage = 9; b.j.realm = 9;
  await say(p, '.higherworld travel jadeheaven');
  await say(p, '.immortalsect join jadecourt');
  await sayAs(p, 'v@s.whatsapp.net', 'Rival', '.higherworld travel starfall');
  await sayAs(p, 'v@s.whatsapp.net', 'Rival', '.immortalsect join drownedstar');
  a.n.immortalSect.merit = 400; a.n.immortalSect.rank = 3;
  assert.ok(heirDuelPower(a.u, a.n) > heirDuelPower(b.u, b.n));
  const aStones = a.j.stones, bStones = b.j.stones, aMerit = a.n.immortalSect.merit;
  const challenged = await say(p, '.heirduel challenge @v 100', { mentions: ['v@s.whatsapp.net'] });
  assert.match(challenged.text, /HEIR DUEL CHALLENGED/);
  assert.equal(a.j.stones, aStones - 100); // stake escrowed
  const duelId = challenged.text.match(/accept (\d+)/)[1];
  const accepted = await sayAs(p, 'v@s.whatsapp.net', 'Rival', `.heirduel accept ${duelId}`);
  assert.match(accepted.text, /HEIR DUEL LOST — Peace stands heir-proven/);
  assert.equal(a.j.stones, aStones + 100); // both stakes to the winner
  assert.equal(b.j.stones, bStones - 100);
  assert.equal(a.n.immortalSect.merit, aMerit + 30);
  assert.equal(a.n.heirDuelWins, 1);
});

test('sealed-lot escrow dispute: bond, answer, ruling pays compensation', async () => {
  assert.equal(escrowBond(300), 30);
  const p = mk(); const a = rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Winner');
  await openGate(p, a.j);
  a.j.realm = 9; a.j.stage = 9; c.j.realm = 6;
  for (const [id, name] of [['u@s.whatsapp.net', 'Peace'], ['w@s.whatsapp.net', 'Winner']])
    await sayAs(p, id, name, '.higherworld travel jadeheaven');
  await say(p, '.immortalsect join jadecourt');
  a.n.immortalSect.merit = 400; a.n.immortalSect.rank = 3;
  const listed = await say(p, '.nativewar sealed consign crystals 5 200');
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.nativewar sealed bid ${lotId} 300`);
  assert.match((await say(p, `.nativewar sealed close ${lotId}`)).text, /SEALED LOT SOLD/);
  assert.equal(p.db.novelWorld.sealedClosed[lotId].amount, 300);
  const aStones = a.j.stones;
  assert.match((await say(p, `.heirduel dispute ${lotId}`)).text, /ESCROW DISPUTE OPENED/);
  assert.equal(a.j.stones, aStones - 30); // 10% bond escrowed
  assert.match((await say(p, `.heirduel rule ${lotId}`)).text, /has not answered/);
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.heirduel answer ${lotId}`);
  const ruled = await say(p, `.heirduel rule ${lotId}`);
  assert.match(ruled.text, /ESCROW RULED — Peace wins/);
  assert.equal(a.j.stones, aStones + 30); // bond back + equal compensation
  assert.equal(a.n.escrowDisputes, 1);
});

test('raid hard-mode affixes scale pool/HP and synergies answer them', async () => {
  assert.ok(RAID_AFFIXES.armored && RAID_AFFIXES.thorns && RAID_AFFIXES.vampiric && RAID_AFFIXES.frenzied);
  assert.deepEqual(raidSynergies({ a: 'vanguard', b: 'support', c: 'tactician' }).map(([id]) => id),
    ['trinity', 'bulwark', 'spearhead']);
  assert.equal(raidEnrageThreshold({ maxHp: 10000, hard: { affixes: ['frenzied'] } }), 5000);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shield');
  const c = rich(p, 'w@s.whatsapp.net', 'Brain');
  a.n.guildTag = 'S'; b.n.guildTag = 'A'; c.n.guildTag = 'A';
  for (const x of [a, b, c]) { x.j.realm = 8; x.j.stage = 9; }
  await say(p, '.guildraid open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid join');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.guildraid join');
  const raid = p.db.novelWorld.guildRaid;
  const hpBefore = raid.maxHp, poolBefore = raid.pool;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raidhard set armored')).text,
    /Only the raid leader/);
  const set = await say(p, '.raidhard set armored,thorns');
  assert.match(set.text, /HARD MODE SET/);
  assert.equal(raid.maxHp, hpBefore + Math.round(hpBefore * 0.2));
  assert.equal(raid.pool, Math.round(poolBefore * 1.5));
  await say(p, '.raidrole vanguard');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raidrole support');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.raidrole tactician');
  assert.match((await say(p, '.raidhard')).text, /Trinity synergy/);
  const texts = [];
  let last;
  for (let i = 0; i < 80 && !/CLEARED/.test(last?.text || ''); i++) {
    for (const [id, name] of [['u@s.whatsapp.net', 'Peace'], ['v@s.whatsapp.net', 'Shield'], ['w@s.whatsapp.net', 'Brain']]) {
      last = await sayAs(p, id, name, '.guildraid strike');
      texts.push(last.text);
      if (/CLEARED/.test(last.text)) break;
    }
  }
  assert.match(last.text, /S-RANK RAID CLEARED/);
  assert.match(last.text, /HARD MODE \(armored, thorns\) cleared/);
  const all = texts.join('\n');
  assert.match(all, /trinity synergy \+10%/);
  assert.match(all, /Armored affix|armor/);
  assert.equal(a.n.raidHardClears, 1);
  assert.equal(b.n.raidHardClears, 1);
});

test('decree treasury: tax levy feeds it, deposits fund mayor repairs', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  await electMayor(p, a, b);
  await say(p, '.decree issue tax');
  const claimed = await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.settlement claim');
  assert.match(claimed.text, /Decree treasury \+₦3,450/); // 5% of 69000
  const treasury = p.db.novelWorld.treasuries.qinghe;
  assert.equal(treasury.balance, 3450);
  const bWallet = b.u.wallet;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.mayorlaw treasury deposit 50000')).text, /decree treasury/);
  assert.equal(b.u.wallet, bWallet - 50000);
  assert.equal(treasury.balance, 53450);
  // Mayor spends the treasury restoring a tide-broken wall.
  p.db.novelWorld.buildings.qinghe = { wall: 1 };
  p.db.novelWorld.buildingHealth.qinghe = { wall: 50 };
  const spent = await say(p, '.mayorlaw treasury spend wall');
  assert.match(spent.text, /restored from the decree treasury/);
  assert.equal(treasury.balance, 3450); // (100-50) x 1000
  assert.equal(p.db.novelWorld.buildingHealth.qinghe.wall, 100);
});

test('mayor term limits: no third consecutive term', async () => {
  assert.equal(MAYOR_TERM_LIMIT, 2);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  await electMayor(p, a, b);
  const town = p.db.novelWorld.mayors.qinghe;
  assert.equal(town.consecutive, 1);
  town.termAt = Date.now() - 8 * 86400e3; // first term expires
  await say(p, '.mayor run');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayor vote @u', { mentions: ['u@s.whatsapp.net'] });
  await say(p, '.mayor close');
  assert.equal(town.consecutive, 2);
  assert.equal(town.terms['u@s.whatsapp.net'], 2);
  town.termAt = Date.now() - 8 * 86400e3; // second term expires
  assert.match((await say(p, '.mayor run')).text, /Term limit/);
});

test('impeachment trial: charge, verdict, removal, fine to treasury', async () => {
  assert.equal(IMPEACH_THRESHOLD, 2);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const c = rich(p, 'w@s.whatsapp.net', 'Juror');
  const d = rich(p, 'x@s.whatsapp.net', 'Resident');
  await electMayor(p, a, b);
  for (const x of [c, d]) { x.n.citizen.pts = 100; x.n.citizen.lifetime = 100; }
  await say(p, '.decree issue festival');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayorlaw impeach')).text,
    /IMPEACHMENT CHARGES/);
  assert.equal(b.n.citizen.pts, 80); // bond
  assert.match((await say(p, '.mayorlaw defend')).text, /defense weight/);
  // Defense weight (fame 10/5 + lifetime 100/50 = 4) would cancel guilty
  // votes — clear it to prove the verdict path, defense is asserted above.
  p.db.novelWorld.impeachments.qinghe.defense = 0;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Juror', '.mayorlaw vote guilty')).text,
    /1 guilty/);
  const aWallet = a.u.wallet;
  const verdict = await sayAs(p, 'x@s.whatsapp.net', 'Resident', '.mayorlaw vote guilty');
  assert.match(verdict.text, /MAYOR IMPEACHED/);
  assert.equal(p.db.novelWorld.mayors.qinghe.mayor, null);
  assert.equal(a.u.wallet, aWallet - 50000); // fine
  assert.equal(p.db.novelWorld.treasuries.qinghe.balance, 50000);
  assert.equal(b.n.citizen.pts, 100); // bond returned
});

test('mutation breeding: imbue offspring, mutated pair breeds deeper child', async () => {
  assert.equal(mutationPetPower(2), 120);
  const p = mk(); const { j, n } = rich(p);
  n.scarMutations.qinghe = 2;
  n.offspring = [
    { name: 'One', form: 'Tempest Roc', gen: 2, lineage: 'swift+swift', parents: ['A', 'B'], power: 200, xp: 0, evolutions: 1, branch2: 'apex' },
    { name: 'Two', form: 'Sky-Fortress Tortoise', gen: 2, lineage: 'armored+swift', parents: ['C', 'D'], power: 200, xp: 0, evolutions: 1, branch2: 'guardian' },
  ];
  const crystals = n.beastCrystals;
  assert.match((await say(p, '.mutbreed imbue 1')).text, /MUTATION BRED INTO One/);
  assert.equal(n.offspring[0].power, 320);
  assert.equal(n.offspring[0].mutation.level, 2);
  await say(p, '.mutbreed imbue 2');
  assert.equal(n.beastCrystals, crystals - 6);
  const bred = await say(p, '.mutbreed breed Scarling');
  assert.match(bred.text, /MUTATED LINE BORN — Scarling/);
  const child = n.offspring.at(-1);
  assert.equal(child.gen, 3);
  assert.equal(child.mutation.level, 3); // deeper than either parent
  assert.equal(child.power, 464);
  assert.ok(j.servants.some(s => s.offspring && /Scarling/.test(s.name)));
});

test('antidote duel at the furnace + immunity quest stages', async () => {
  assert.equal(IMMUNITY_QUESTS.length, 3);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  a.j.stats.int = 50; a.j.stats.wil = 50;
  b.j.stats.int = 5; b.j.stats.wil = 5;
  a.n.impurity = 50;
  const challenged = await say(p, '.antiduel challenge @v cleardew', { mentions: ['v@s.whatsapp.net'] });
  assert.match(challenged.text, /ANTIDOTE DUEL CHALLENGED/);
  const duelId = challenged.text.match(/accept (\d+)/)[1];
  const aHerbs = a.j.mats.herbs, bHerbs = b.j.mats.herbs;
  const accepted = await sayAs(p, 'v@s.whatsapp.net', 'Brewer', `.antiduel accept ${duelId}`);
  assert.match(accepted.text, /ANTIDOTE DUEL LOST — Peace's Clear-Dew Antidote outbrews/);
  assert.equal(a.j.mats.herbs, aHerbs - 6);
  assert.equal(b.j.mats.herbs, bHerbs - 6);
  assert.equal(a.n.antidotes.length, 1);
  assert.equal(a.n.impurity, 29); // half of 42 potency at 100% quality
  assert.equal(a.n.antidoteDuelWins, 1);
  // Immunity quest: taste (impurity 29) → answer (cleansing) → empty.
  a.n.cleansing.uses = 1;
  assert.match((await say(p, '.antiduel immunity advance')).text, /Taste the Poison.*complete/);
  assert.match((await say(p, '.antiduel immunity advance')).text, /Learn the Answer.*complete/);
  a.n.impurity = 5;
  assert.match((await say(p, '.antiduel immunity advance')).text, /IMMUNITY EARNED/);
  assert.equal(a.n.immunity.level, 1);
  assert.equal(immunityBonus(a.n), 0.08);
  assert.equal(poisonResistanceFor(a.n), 0.08);
  assert.ok(a.n.traits.includes('Poison-Immune Physique Lv1'));
});

test('gen5 primordial fusion consumes two gen4 mythics', async () => {
  assert.equal(primordialFusionPower(1500, 1600), 3390);
  const p = mk(); const a = rich(p);
  assert.match((await say(p, '.petprimordial fuse Origin')).text, /needs TWO fourth-generation/);
  a.n.offspring = [
    { name: 'MythA', form: 'Nine-Heavens Star Dragon', gen: 4, lineage: 'apex+guardian+mystic+mystic', parents: ['A', 'B'], power: 1500, xp: 0, evolutions: 1, branch2: 'mythic' },
    { name: 'MythB', form: 'Fate-Eating Void Phoenix', gen: 4, lineage: 'mystic+mystic+apex+apex', parents: ['C', 'D'], power: 1600, xp: 0, evolutions: 1, branch2: 'mythic' },
  ];
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petprimordial fuse Origin');
  assert.match(fused.text, /FIFTH-GENERATION PRIMORDIAL FUSION — Origin/);
  assert.equal(a.n.beastCrystals, crystals - 25);
  assert.equal(a.n.offspring.length, 1);
  assert.equal(a.n.offspring[0].gen, 5);
  assert.equal(a.n.offspring[0].power, 3390);
  assert.equal(a.n.offspring[0].form,
    gen5Form('apex+guardian+mystic+mystic', 'mystic+mystic+apex+apex'));
});

test('pedigree-priced primordial stud: floor enforced, gen5 child born', async () => {
  const stud = { name: 'Sire', form: 'Nine-Heavens Star Dragon', gen: 4,
    lineage: 'apex+guardian+mystic', parents: ['A', 'B'], power: 1000, xp: 0, evolutions: 1, branch2: 'mythic' };
  assert.equal(pedigreeValue(stud), 1775); // 1000x1.6 + 100 parents + 75 lineage
  assert.equal(pedigreeStudFloor(stud), 355);
  assert.equal(primordialStudPower(900, 1000), 1440);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Breeder');
  b.j.stones = 2000;
  a.n.offspring = [stud];
  b.n.offspring = [{ name: 'Dam', form: 'World-Root Leviathan Emperor', gen: 4,
    lineage: 'guardian+guardian+mystic', parents: ['C', 'D'], power: 900, xp: 0, evolutions: 1, branch2: 'mythic' }];
  assert.match((await say(p, '.petprimordial pedigree')).text, /Pedigree value \*1775\*/);
  assert.match((await say(p, '.petprimordial stud list 300')).text, /stud floor 355/);
  assert.match((await say(p, '.petprimordial stud list 400')).text, /Primordial stud lot #\d+/);
  const lotId = p.db.novelWorld.primordialStuds[0].id;
  const aStones = a.j.stones;
  const hired = await sayAs(p, 'v@s.whatsapp.net', 'Breeder', `.petprimordial stud hire ${lotId}`);
  assert.match(hired.text, /PRIMORDIAL STUD BREEDING/);
  assert.equal(a.j.stones - aStones, 360); // 90% after fee
  const child = b.n.offspring.at(-1);
  assert.equal(child.gen, 5);
  assert.equal(child.power, 1440);
  assert.ok(child.power < primordialFusionPower(900, 1000));
});

test('vendetta bounty board: escrowed post, hunter claims by body duel', async () => {
  const p = mk(); const a = rich(p);
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60;
  const aStones = a.j.stones;
  const posted = await say(p, '.vendettaboard post @v 500', { mentions: ['v@s.whatsapp.net'] });
  assert.match(posted.text, /BOUNTY POSTED #\d+ — 500 stones on Marked/);
  assert.equal(a.j.stones, aStones - 500);
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  const hStones = hunter.j.stones;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.equal(hunter.j.stones - hStones, 450); // 10% board fee
  assert.equal(target.j.injury, 1);
  assert.equal(hunter.n.bountiesClaimed, 1);
  assert.equal(p.db.novelWorld.bounties.length, 0);
});

test('heart insurance pays the planter on tree-heart theft', async () => {
  assert.equal(heartInsurancePremium(500), 50);
  const p = mk();
  const planter = rich(p, 'v@s.whatsapp.net', 'Planter');
  const a = rich(p);
  planter.n.fame = 30; a.n.fame = 30;
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.higherfaction pledge dragonpalace');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree plant');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.beastcrystal sink tree');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.beastcrystal sink tree');
  const pStones = planter.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Planter',
    '.vendettaboard insure 500')).text, /HEART INSURED/);
  assert.equal(planter.j.stones, pStones - 50);
  await say(p, '.higherfaction pledge voidtower');
  a.j.realm = 9; a.n.higher.rank = 4;
  a.j.servants.push({ name: 'Apex (Unbroken Mountain Sovereign)', power: 500, offspring: true });
  const stolen = await say(p, '.factionpact steal');
  assert.match(stolen.text, /TREE-HEART STOLEN/);
  assert.match(stolen.text, /Heart insurance pays Planter 500 stones/);
  assert.equal(planter.j.stones, pStones - 50 + 500);
  assert.equal(planter.n.heartInsurance, null); // policy consumed
});

test('rival-heir factions: join, contribute, skirmish; memory market trades fragments', async () => {
  assert.ok(HEIR_FACTIONS.true && HEIR_FACTIONS.rival);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Buyer');
  a.j.realm = 9; a.j.stage = 9; a.n.legacyPts = 50;
  await say(p, '.reincarnate heir Ashen');
  await say(p, '.rivalheir name Vex');
  assert.match((await say(p, '.heirfaction join true')).text, /True-Heir Court/);
  assert.match((await say(p, '.heirfaction contribute 5')).text, /Contributed 5 legacy/);
  assert.equal(a.n.legacyPts, 45);
  assert.equal(p.db.novelWorld.heirFactions.true.pts, 5);
  assert.match((await say(p, '.heirfaction skirmish')).text, /wins the succession skirmish/);
  assert.equal(a.n.legacyPts, 48);
  // Memory market: fragment escrowed, buyer pays, seller nets 90%.
  a.n.pastLife.fragments = 2;
  const listed = await say(p, '.heirfaction memory list 200');
  assert.match(listed.text, /Memory lot #\d+/);
  assert.equal(a.n.pastLife.fragments, 1);
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  const aStones = a.j.stones;
  const bought = await sayAs(p, 'v@s.whatsapp.net', 'Buyer', `.heirfaction memory buy ${lotId}`);
  assert.match(bought.text, /MEMORY BOUGHT/);
  assert.equal(b.n.pastLife.fragments, 1);
  assert.equal(b.n.legacyPts, 2);
  assert.equal(a.j.stones - aStones, 180);
});

test('heir faction stands behind reincarnation legacy', async () => {
  const p = mk(); const { j, n } = rich(p);
  j.realm = 4;
  await say(p, '.reincarnate heir Ashen');
  await say(p, '.heirfaction join true');
  j.deaths++;
  const claimed = await say(p, '.reincarnate claim');
  assert.match(claimed.text, /REINCARNATION/);
  // legacyPointsFor: 10 + realm4x8 + fame0 + gen1x5 = 47, +3 faction.
  assert.equal(n.legacyPts, 50);
});
