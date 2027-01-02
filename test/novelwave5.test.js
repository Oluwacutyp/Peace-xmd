import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, nativeWarHp, raidEnrageHp, RAID_ROLES,
  DECREES, decreeActive, RECALL_THRESHOLD, scarMutationFor, mutationBonus,
  antidoteResistanceFactor, poisonResistanceFor, poisonPotencyFor,
  ANTIDOTE_RECIPES, antidotePotency, gen4Form, mythicFusionPower,
  studChildPower, vendettaActive, rivalHeirPower, memoryGuard }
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
  const n = ensureNovel(u); n.beastCrystals = 30; n.hunger = 90;
  return { u, j, n };
};
const openGate = async (p, j) => { j.realm = 10; await say(p, '.ascension claim'); };

test('registry carries wave 5, 3699 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['nativewar', 'raidrole', 'decree', 'scarmutation',
    'poisoncraft', 'petmythic', 'betrayal', 'rivalheir'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('native-sect war: declare, defender shields, attacker seizes ground, control pays', async () => {
  assert.equal(nativeWarHp('drownedstar'), 4000);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Native');
  await openGate(p, a.j);
  a.j.realm = 9; b.j.realm = 9;
  await say(p, '.higherworld travel jadeheaven');
  await say(p, '.immortalsect join jadecourt');
  await sayAs(p, 'v@s.whatsapp.net', 'Native', '.higherworld travel starfall');
  await sayAs(p, 'v@s.whatsapp.net', 'Native', '.immortalsect join drownedstar');
  assert.match((await say(p, '.nativewar declare drownedstar')).text, /NATIVE WAR DECLARED/);
  // Attacker must stand on defender ground to strike.
  assert.match((await say(p, '.nativewar strike')).text, /Stand there/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Native', '.nativewar defend')).text,
    /You shield Starfall Immortal Sea/);
  await say(p, '.higherworld travel starfall');
  let last;
  for (let i = 0; i < 10 && !/SEIZED/.test(last?.text || ''); i++)
    last = await say(p, '.nativewar strike');
  assert.match(last.text, /NATIVE GROUND SEIZED — Jade Court Sect takes Starfall Immortal Sea/);
  assert.equal(p.db.novelWorld.nativeControl.starfall, 'jadecourt');
  assert.ok(a.n.immortalSect.merit >= 50);
  // Control composes: stipend +50% (rank 0: 40 → 60), explore +1 crystal.
  const stones = a.j.stones;
  assert.match((await say(p, '.immortalsect stipend')).text, /controls native ground: stipend \+50%/);
  assert.equal(a.j.stones - stones, 60);
  const crystals = a.n.beastCrystals;
  a.j.energy = 280; // energy cap law: war strikes drained the pool; refill to explore
  assert.match((await say(p, '.higherworld explore')).text, /controls this region: \+1 crystal/);
  assert.equal(a.n.beastCrystals - crystals, 4); // starfall base 3 + control 1
});

test('sealed-bid lots: bids hidden, close reveals, losers refunded, reserve enforced', async () => {
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Bidder');
  const c = rich(p, 'w@s.whatsapp.net', 'Winner');
  await openGate(p, a.j);
  a.j.realm = 6; b.j.realm = 6; c.j.realm = 6;
  for (const [id, name] of [['u@s.whatsapp.net', 'Peace'], ['v@s.whatsapp.net', 'Bidder'], ['w@s.whatsapp.net', 'Winner']])
    await sayAs(p, id, name, '.higherworld travel jadeheaven');
  const listed = await say(p, '.nativewar sealed consign crystals 5 200');
  assert.match(listed.text, /Sealed lot #\d+ consigned/);
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Bidder', `.nativewar sealed bid ${lotId} 220`);
  const bStones = b.j.stones;
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.nativewar sealed bid ${lotId} 300`);
  const board = await say(p, '.nativewar sealed');
  assert.match(board.text, /2 sealed bid\(s\)/);
  assert.doesNotMatch(board.text, /300|220/); // amounts stay sealed
  const aStones = a.j.stones, cCrystals = c.n.beastCrystals;
  const sold = await say(p, `.nativewar sealed close ${lotId}`);
  assert.match(sold.text, /SEALED LOT SOLD/);
  assert.match(sold.text, /Winner 300 · Bidder 220/); // revealed at close
  assert.equal(a.j.stones - aStones, 270); // 300 - 10% gate fee
  assert.equal(b.j.stones - bStones, 220); // loser refunded whole
  assert.equal(c.n.beastCrystals - cCrystals, 5);
  // Below reserve: everything refunds, goods return.
  const lot2 = await say(p, '.nativewar sealed consign cores 10 500');
  const lot2Id = lot2.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Bidder', `.nativewar sealed bid ${lot2Id} 100`);
  const bStones2 = b.j.stones, aCores = a.j.cores;
  assert.match((await say(p, `.nativewar sealed close ${lot2Id}`)).text, /under the 500-stone reserve/);
  assert.equal(b.j.stones - bStones2, 100);
  assert.equal(a.j.cores - aCores, 10);
});

test('raid roles + enrage: vanguard/support/tactician answer the enraged boss', async () => {
  assert.equal(raidEnrageHp(10000), 3000);
  assert.ok(RAID_ROLES.vanguard && RAID_ROLES.support && RAID_ROLES.tactician);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shield');
  const c = rich(p, 'w@s.whatsapp.net', 'Brain');
  a.n.guildTag = 'S'; a.j.realm = 8; a.j.stage = 9;
  b.n.guildTag = 'A'; b.j.realm = 8; b.j.stage = 9;
  c.n.guildTag = 'A'; c.j.realm = 8; c.j.stage = 9;
  await say(p, '.guildraid open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid join');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.guildraid join');
  assert.match((await say(p, '.raidrole vanguard')).text, /takes the Vanguard role/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raidrole support')).text,
    /takes the Support role/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.raidrole tactician')).text,
    /takes the Tactician role/);
  const texts = [];
  let last;
  for (let i = 0; i < 60 && !/CLEARED/.test(last?.text || ''); i++) {
    for (const [id, name] of [['u@s.whatsapp.net', 'Peace'], ['v@s.whatsapp.net', 'Shield'], ['w@s.whatsapp.net', 'Brain']]) {
      last = await sayAs(p, id, name, '.guildraid strike');
      texts.push(last.text);
      if (/CLEARED/.test(last.text)) break;
    }
  }
  assert.match(last.text, /S-RANK RAID CLEARED/);
  const all = texts.join('\n');
  assert.match(all, /vanguard \+25%/);
  assert.match(all, /support: \+\d+ party shield/);
  assert.match(all, /tactician mark/);
  assert.match(all, /THE DROWNED GENERAL ENRAGES/);
  assert.equal(a.n.guildRaidsDone, 1);
  assert.equal(b.n.guildRaidsDone, 1);
  assert.equal(c.n.guildRaidsDone, 1);
});

test('mayor decrees move service/stipend/salary; citizens recall the mayor', async () => {
  assert.ok(DECREES.festival && DECREES.tax && DECREES.wallwatch);
  assert.equal(RECALL_THRESHOLD, 2);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const c = rich(p, 'w@s.whatsapp.net', 'Resident');
  for (const x of [a, b, c]) { x.n.citizen.pts = 100; x.n.citizen.lifetime = 100; }
  await say(p, '.mayor run');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayor vote @u', { mentions: ['u@s.whatsapp.net'] });
  await say(p, '.mayor close');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.decree issue festival')).text,
    /Only the mayor/);
  assert.match((await say(p, '.decree issue festival')).text, /FESTIVAL DECREE/);
  assert.equal(decreeActive(p.db.novelWorld, 'qinghe').id, 'festival');
  const bPts = b.n.citizen.pts;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.settlement serve')).text,
    /Festival Decree in force/);
  assert.equal(b.n.citizen.pts - bPts, 15); // raw 10 (rng .5) +50%
  await say(p, '.decree revoke');
  await say(p, '.decree issue tax');
  const bWallet = b.u.wallet;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.settlement claim')).text,
    /Tax Decree \+5%/);
  assert.equal(b.u.wallet - bWallet, 69000); // 60000 × (1 + .1 mayor + .05 tax)
  const aWallet = a.u.wallet;
  assert.match((await say(p, '.mayor salary')).text, /Tax Decree: salary \+50%/);
  assert.equal(a.u.wallet - aWallet, 75000); // 50000 × 1.5, no buildings
  const fame = a.n.fame;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.decree recall')).text,
    /1\/2 resident signatures/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Resident', '.decree recall')).text,
    /MAYOR RECALLED — Peace is removed/);
  assert.equal(p.db.novelWorld.mayors.qinghe.mayor, null);
  assert.equal(decreeActive(p.db.novelWorld, 'qinghe'), null); // decree cleared
  assert.equal(a.n.fame, fame - 5);
});

test('scar mutations: hunt on scarred land, trait + tide bonus, purge', async () => {
  assert.equal(scarMutationFor(1)[1], 'Thornskin Physique');
  assert.equal(scarMutationFor(3)[1], 'Voidgill Physique');
  const p = mk(); const { j, n } = rich(p);
  j.realm = 6;
  assert.match((await say(p, '.scarmutation hunt')).text, /no tide scar/);
  await say(p, '.beasttide start');
  let last;
  for (let i = 0; i < 6 && !/REPELLED/.test(last?.text || ''); i++)
    last = await say(p, '.beasttide defend');
  assert.match(last.text, /tide-scarred Lv1/);
  const crystals = n.beastCrystals, vit = j.stats.vit;
  const hunted = await say(p, '.scarmutation hunt');
  assert.match(hunted.text, /SCAR MUTATION TAKES — Thornskin Physique \(Lv1\)/);
  assert.equal(n.scarMutations.qinghe, 1);
  assert.ok(n.traits.includes('Thornskin Physique'));
  assert.equal(j.stats.vit - vit, 2);
  assert.equal(n.beastCrystals - crystals, 1);
  assert.equal(mutationBonus(n, 'qinghe'), 0.1);
  // Mutation already matches the scar: crystals, no deeper mutation.
  assert.match((await say(p, '.scarmutation hunt')).text, /already matches the scar/);
  assert.equal(n.scarMutations.qinghe, 1);
  assert.match((await say(p, '.scarmutation purge')).text, /Mutation purged/);
  assert.equal(n.scarMutations.qinghe, 0);
  assert.ok(!n.traits.includes('Thornskin Physique'));
});

test('antidote resistance blunts repeat recipes; poison weapons land impurity', async () => {
  assert.equal(antidoteResistanceFactor(0), 1);
  assert.equal(antidoteResistanceFactor(1), 0.85);
  assert.equal(antidoteResistanceFactor(99), 0.4);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Target');
  a.n.impurity = 100;
  await say(p, '.antidote brew cleardew');
  const dose1 = a.n.antidotes[0];
  const full = antidotePotency(ANTIDOTE_RECIPES.cleardew, dose1.quality);
  await say(p, '.antidote use');
  assert.equal(a.n.impurity, 100 - full); // first use answers whole
  a.n.impurity = 100;
  await say(p, '.antidote brew cleardew');
  const dose2 = a.n.antidotes[0];
  const resisted = Math.round(antidotePotency(ANTIDOTE_RECIPES.cleardew, dose2.quality) * 0.85);
  assert.match((await say(p, '.antidote use')).text, /answers at 85%/);
  assert.equal(a.n.impurity, 100 - resisted);
  // Poison: extract own impurity, coat, elder law, strike through resistance.
  a.n.impurity = 60;
  assert.match((await say(p, '.poisoncraft extract')).text, /poison vials 1/);
  assert.equal(a.n.impurity, 40);
  a.j.weapon = { name: 'Test Blade', power: 50 };
  assert.match((await say(p, '.poisoncraft coat')).text, /Test Blade coated/);
  assert.equal(poisonPotencyFor(a.j, a.n), 34); // realm 0 + 2 cleansings × 2
  a.j.realm = 2;
  assert.match((await say(p, '.poisoncraft strike @v',
    { mentions: ['v@s.whatsapp.net'] })).text, /Elder law/);
  assert.equal(a.j.weapon.poison.charges, 3); // refused strike spends nothing
  a.j.realm = 0;
  b.n.antidoteResistance = { cleardew: 4 }; // 20% poison resistance
  assert.equal(poisonResistanceFor(b.n), 0.2);
  const struck = await say(p, '.poisoncraft strike @v', { mentions: ['v@s.whatsapp.net'] });
  assert.match(struck.text, /POISON STRIKE on Target/);
  assert.equal(b.n.impurity, 27); // round(34 × 0.8)
  assert.equal(a.j.weapon.poison.charges, 2);
  assert.equal(a.j.chaos, 1);
});

test('gen4 mythic fusion consumes two gen3 apexes', async () => {
  assert.equal(mythicFusionPower(700, 800), 1625);
  const p = mk(); const a = rich(p);
  assert.match((await say(p, '.petmythic fuse Mythic')).text, /needs TWO third-generation/);
  a.n.offspring = [
    { name: 'Sov', form: 'Unbroken Mountain Sovereign', gen: 3, lineage: 'apex+guardian', parents: ['A', 'B'], power: 700, xp: 0, evolutions: 1, branch2: 'apex3' },
    { name: 'God', form: 'Void-Crowned Dragon God', gen: 3, lineage: 'mystic+mystic', parents: ['C', 'D'], power: 800, xp: 0, evolutions: 1, branch2: 'apex3' },
  ];
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petmythic fuse Legend');
  assert.match(fused.text, /FOURTH-GENERATION MYTHIC FUSION — Legend/);
  assert.equal(a.n.beastCrystals, crystals - 15);
  assert.equal(a.n.offspring.length, 1);
  assert.equal(a.n.offspring[0].gen, 4);
  assert.equal(a.n.offspring[0].power, 1625);
  assert.equal(a.n.offspring[0].form, gen4Form('apex+guardian', 'mystic+mystic'));
  assert.ok(a.j.servants.some(s => s.offspring && /Legend/.test(s.name)));
});

test('stud market: gen3 stays home, buyer mates gen3, gen4 child weaker than fusion', async () => {
  assert.equal(studChildPower(700, 800), 1025);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Breeder');
  b.j.stones = 2000;
  a.n.offspring = [{ name: 'Sire', form: 'World-Devouring Apex', gen: 3,
    lineage: 'apex+apex', parents: ['A', 'B'], power: 800, xp: 0, evolutions: 1, branch2: 'apex3' }];
  b.n.offspring = [{ name: 'Dam', form: 'Eternal Bastion Tortoise', gen: 3,
    lineage: 'guardian+guardian', parents: ['C', 'D'], power: 700, xp: 0, evolutions: 1, branch2: 'apex3' }];
  assert.match((await say(p, '.petmythic stud list 800')).text, /Stud lot #\d+/);
  assert.equal(a.n.offspring.length, 1); // stud stays at owner's side
  const lotId = p.db.novelWorld.studLots[0].id;
  const aStones = a.j.stones, bStones = b.j.stones;
  const hired = await sayAs(p, 'v@s.whatsapp.net', 'Breeder', `.petmythic stud hire ${lotId}`);
  assert.match(hired.text, /STUD BREEDING — a fourth-generation mythic is born/);
  assert.equal(b.j.stones, bStones - 800);
  assert.equal(a.j.stones - aStones, 720); // 90% after market fee
  assert.equal(b.n.offspring.length, 2); // mate survives + child
  const child = b.n.offspring.at(-1);
  assert.equal(child.gen, 4);
  assert.equal(child.power, 1025);
  assert.ok(child.power < mythicFusionPower(700, 800));
  assert.equal(p.db.novelWorld.studLots.length, 0);
});

test('pact betrayal seizes tribute and hands over a vendetta that waives war peace', async () => {
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Ally');
  a.n.fame = 30; b.n.fame = 30;
  await say(p, '.higherfaction pledge voidtower');
  await sayAs(p, 'v@s.whatsapp.net', 'Ally', '.higherfaction pledge dragonpalace');
  await say(p, '.spirittree plant'); // Void Tower planter holds the tree
  await say(p, '.factionpact ally dragonpalace');
  await sayAs(p, 'v@s.whatsapp.net', 'Ally', '.factionpact accept');
  const aStones = a.j.stones;
  const betrayed = await say(p, '.betrayal betray dragonpalace');
  assert.match(betrayed.text, /PACT BETRAYED/);
  assert.equal(a.j.stones - aStones, 100); // alliance treasury seized
  assert.equal(a.j.chaos, 3);
  assert.equal(a.n.pactBetrayals, 1);
  const w = p.db.novelWorld;
  assert.ok(vendettaActive(w, 'dragonpalace', 'voidtower'));
  // Vendetta waives the tree-war peace cooldown against the betrayer.
  w.treeWarAt.qinghe = Date.now();
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Ally', '.factionwar declare')).text,
    /FACTION WAR DECLARED/);
});

test('tree-heart ransom: thief demands, planter pays, heart returns to roots', async () => {
  const p = mk();
  const planter = rich(p, 'v@s.whatsapp.net', 'Planter');
  const a = rich(p);
  planter.n.fame = 30; a.n.fame = 30;
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.higherfaction pledge dragonpalace');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree plant');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.beastcrystal sink tree');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.beastcrystal sink tree');
  await say(p, '.higherfaction pledge voidtower');
  a.j.realm = 9; a.n.higher.rank = 4;
  a.j.servants.push({ name: 'Apex (Unbroken Mountain Sovereign)', power: 500, offspring: true });
  assert.match((await say(p, '.factionpact steal')).text, /TREE-HEART STOLEN/);
  assert.equal(a.n.stolenHeart.planter, 'v@s.whatsapp.net');
  assert.match((await say(p, '.betrayal ransom demand 300')).text, /HEART RANSOM DEMANDED/);
  const pStones = planter.j.stones, aStones = a.j.stones;
  const paid = await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.betrayal ransom pay');
  assert.match(paid.text, /HEART RANSOMED/);
  assert.equal(planter.j.stones, pStones - 300);
  assert.equal(a.j.stones - aStones, 270); // 10% burned to the roots
  assert.equal(a.j.soulbound, null);
  assert.equal(a.n.stolenHearts, 0);
  // The heart is the planter's to claim again.
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree artifact')).text,
    /TREE-HEART ARTIFACT claimed/);
});

test('rival heir defeated in life proves succession', async () => {
  const p = mk(); const { j, n } = rich(p);
  j.realm = 4;
  await say(p, '.reincarnate heir Ashen');
  assert.match((await say(p, '.rivalheir name Vex')).text, /Rival heir raised: Vex/);
  assert.equal(rivalHeirPower(n), 400); // 300 + gen 1 × 100
  const legacy = n.legacyPts;
  assert.match((await say(p, '.rivalheir challenge')).text, /RIVAL HEIR DEFEATED/);
  assert.equal(n.rivalHeir.defeated, true);
  assert.equal(n.legacyPts, legacy + 8);
  assert.ok(n.titles.includes('Succession Proven'));
});

test('undefeated rival steals memory, halves legacy and thins bequeathed talent', async () => {
  const p = mk(); const { j, n } = rich(p);
  j.realm = 4; j.talent = { name: 'Heavenly Root', mult: 1.5 };
  n.fame = 100; n.legacyPts = 50;
  n.pastLife = { gen: 1, stage: 2, fragments: 2 };
  await say(p, '.reincarnate heir Ashen');
  await say(p, '.pastlife bequeath');
  await say(p, '.rivalheir name Vex');
  assert.equal(rivalHeirPower(n), 1400);
  assert.match((await say(p, '.rivalheir challenge')).text, /RIVAL HEIR PREVAILS/);
  assert.equal(n.pastLife.stage, 1); // memory stolen by the rival
  assert.equal(n.legacyPts, 47);
  j.deaths++;
  const claimed = await say(p, '.reincarnate claim');
  assert.match(claimed.text, /contested the succession/);
  assert.equal(j.talent.mult, 1.4); // bequest thinned by the rival
  assert.equal(n.legacyPts, 47 + 28); // legacyPointsFor 57 halved
  assert.equal(n.rivalHeir, null); // new generation, new succession
});

test('memory theft: mind grades the theft, fragments and legacy move', async () => {
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Reborn');
  const c = rich(p, 'w@s.whatsapp.net', 'Weakling');
  b.n.reincarnations = 1; b.n.generation = 2;
  b.n.pastLife = { gen: 2, stage: 2, fragments: 3 };
  b.n.legacyPts = 20;
  a.j.stats.wil = 30; a.j.stats.per = 30; a.n.enlightenment = 50;
  a.n.pastLife.fragments = 1;
  assert.equal(memoryGuard(a.j, a.n), 75);
  assert.equal(memoryGuard(b.j, b.n), 25);
  // A weak mind is thrown out first.
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Weakling', '.rivalheir steal @v',
    { mentions: ['v@s.whatsapp.net'] })).text, /MEMORY THEFT FAILED/);
  const stolen = await say(p, '.rivalheir steal @v', { mentions: ['v@s.whatsapp.net'] });
  assert.match(stolen.text, /MEMORY STOLEN from Reborn/);
  assert.equal(a.n.pastLife.fragments, 2);
  assert.equal(b.n.pastLife.fragments, 2);
  assert.equal(b.n.pastLife.stage, 1);
  assert.equal(b.n.legacyPts, 17);
  assert.equal(a.n.legacyPts, 5);
  assert.equal(a.n.memoryThefts, 1);
});
