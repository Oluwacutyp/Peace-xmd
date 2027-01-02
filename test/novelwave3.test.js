import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, breakthroughChance } from '../src/jianghu.js';
import { ensureNovel, citizenTier, HIGHER_REGIONS, guildQuestUnlocked,
  buildingCost, beastTideHp, impurityGain, impurityBand, gen2Form,
  treeWarHp, legacyPointsFor } from '../src/novelsystems.js';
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
// Open the gate the honest way: first ascension at Immortal Ascension.
const openGate = async (p, j) => { j.realm = 10; await say(p, '.ascension claim'); };

test('registry carries wave 3, 3699 commands with wave 8, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['higherworld', 'guildboard', 'settlementbuild', 'beasttide',
    'pillpoison', 'petbreed', 'factionwar', 'reincarnate'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('higher-world regions sealed before gate, realm-graded after it opens', async () => {
  const p = mk(); const { j, n } = rich(p);
  j.realm = 6;
  assert.match((await say(p, '.higherworld travel jadeheaven')).text, /gate is sealed/);
  assert.equal(n.higherRegion, null);
  await openGate(p, j); // realm 10, gate open for everyone
  j.realm = 4; // gate open is not a free pass: regions grade the body
  assert.match((await say(p, '.higherworld travel jadeheaven')).text, /demands Soul Formation/);
  j.realm = 6;
  const crossed = await say(p, '.higherworld travel jadeheaven');
  assert.match(crossed.text, /Jade Heaven Steps/);
  assert.equal(n.higherRegion, 'jadeheaven');
  assert.equal(j.region, 'qinghe'); // lower region untouched, existing systems safe
  const stones = j.stones, crystals = n.beastCrystals;
  assert.match((await say(p, '.higherworld explore')).text, /yields/);
  assert.ok(j.stones > stones && n.beastCrystals > crystals);
  assert.match((await say(p, '.higherworld return')).text, /descend/);
  assert.equal(n.higherRegion, null);
  assert.equal(HIGHER_REGIONS.primordial.realm, 10);
});

test('guild board graded by lagging tag: real power does not unlock quests', async () => {
  const p = mk(); const { u, j, n } = rich(p);
  j.realm = 6; j.stage = 9; // body fights far above F, tag still F
  assert.equal(guildQuestUnlocked(null, 'F'), true);
  assert.equal(guildQuestUnlocked('F', 'E'), false);
  assert.equal(guildQuestUnlocked('C', 'D'), true);
  assert.match((await say(p, '.guildboard take E')).text, /board reads your tag/);
  const wallet = u.wallet;
  const done = await say(p, '.guildboard take F');
  assert.match(done.text, /F-rank quest complete/);
  assert.ok(u.wallet > wallet); assert.equal(n.guildQuestsDone, 1);
  assert.ok(n.guildMerit >= 5); assert.ok(n.citizen.pts >= 2); // guild service is citizenship
  // Assess climbs one grade at a time (first paper is F); only then E opens.
  await say(p, '.guildtag assess');
  assert.equal(n.guildTag, 'F');
  assert.match((await say(p, '.guildboard take E')).text, /locked/);
  await say(p, '.guildtag assess');
  assert.equal(n.guildTag, 'E');
  assert.match((await say(p, '.guildboard take E')).text, /E-rank quest complete/);
  assert.match((await say(p, '.guildboard take D')).text, /locked/);
});

test('settlement buildings spend citizen points, lifetime tier holds, effects live', async () => {
  const p = mk(() => 0.9); const { u, j, n } = rich(p);
  assert.equal(buildingCost(0), 30); assert.equal(buildingCost(4), 150);
  assert.match((await say(p, '.settlementbuild build wall')).text, /Resident/);
  for (let i = 0; i < 6; i++) await say(p, '.settlement serve');
  const lifetime = n.citizen.lifetime, spendable = n.citizen.pts;
  assert.ok(spendable >= 60, String(spendable));
  assert.equal(citizenTier(lifetime), 2);
  const built = await say(p, '.settlementbuild build market');
  assert.match(built.text, /Spirit Market Lv1 raised/);
  assert.equal(n.citizen.pts, spendable - 30); // points spent
  assert.equal(n.citizen.lifetime, lifetime); // tier basis untouched
  assert.equal(citizenTier(n.citizen.lifetime), 2);
  // Market effect is real: stipend carries the +10%.
  const before = u.wallet;
  assert.match((await say(p, '.settlement claim')).text, /market Lv1 \+10%/);
  assert.equal(u.wallet - before, Math.round(60000 * 1.1));
  // Shared by the region: another citizen sees the building standing.
  rich(p, 'v@s.whatsapp.net', 'Neighbour');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Neighbour', '.settlementbuild')).text, /Spirit Market Lv1\/5/);
  assert.ok(j.energy < 10015);
});

test('beast tide scaled by world-evolution stage, wall helps, pool splits', async () => {
  assert.equal(beastTideHp(0), 600); assert.equal(beastTideHp(4), 4600);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Defender');
  a.j.realm = 3; b.j.realm = 3;
  assert.match((await say(p, '.beasttide')).text, /Dormant Qi/);
  // Evolve the world, then the tide scales with it.
  await say(p, '.worldevo feed cores 100'); // worldQi 300 -> Qi Awakening
  const started = await say(p, '.beasttide start');
  assert.match(started.text, /BEAST TIDE/);
  assert.match(started.text, /Qi Awakening/);
  assert.match(started.text, /HP 1600/); // beastTideHp(1)
  // Build a wall first: citizen points become tide damage.
  a.n.citizen.pts = 100; a.n.citizen.lifetime = 100;
  await say(p, '.settlementbuild build wall');
  const aWallet = a.u.wallet, bWallet = b.u.wallet;
  let last;
  for (let i = 0; i < 6 && !/REPELLED/.test(last?.text || ''); i++) {
    last = await say(p, '.beasttide defend');
    if (!/REPELLED/.test(last.text))
      last = await sayAs(p, 'v@s.whatsapp.net', 'Defender', '.beasttide defend');
  }
  assert.match(last.text, /BEAST TIDE REPELLED/);
  assert.ok(a.u.wallet > aWallet && b.u.wallet > bWallet); // pool split by contribution
  assert.ok(a.n.citizen.pts > 70); // citizenship for defenders (100-30 wall +15 tide)
  assert.match((await say(p, '.beasttide')).text, /Tides repelled so far: 1/);
});

test('pill impurity: cloudy pills poison, penalty binds breakthrough, detox cleans', async () => {
  assert.ok(impurityGain({ tier: 'saint', purity: 40 }) > impurityGain({ tier: 'mortal', purity: 40 }));
  assert.equal(impurityGain({ tier: 'mortal', purity: 100 }), 0);
  assert.match(impurityBand(80), /POISONED/);
  const p = mk(); const { u, j, n } = rich(p);
  await say(p, '.pillforge brew heaven');
  const purity = n.gradedPills[0].purity;
  const used = await say(p, '.pillforge use');
  assert.match(used.text, /Impurity \+\d+/);
  assert.equal(n.impurity, impurityGain({ tier: 'heaven', purity }));
  // Heavy impurity drags breakthrough chance down; detox lifts it back.
  n.impurity = 100; n.pillBonus = 0;
  const poisoned = breakthroughChance(u, true);
  assert.match((await say(p, '.pillpoison')).text, /PILL POISONED/);
  const herbs = j.mats.herbs;
  assert.match((await say(p, '.pillpoison detox')).text, /DETOX complete/);
  assert.equal(n.impurity, 55); assert.equal(j.mats.herbs, herbs - 8);
  assert.ok(breakthroughChance(u, true) > poisoned);
  assert.match((await say(p, '.pillpoison vent')).text, /vent impurity/);
  assert.equal(n.impurity, 40);
});

test('pet breeding: evolved parents, gen2 form table, offspring branch', async () => {
  assert.equal(gen2Form('swift', 'armored'), 'Sky-Fortress Tortoise');
  assert.equal(gen2Form('armored', 'swift'), 'Sky-Fortress Tortoise');
  assert.equal(gen2Form('arcane', 'arcane'), 'Void-Eyed Dragonling');
  const p = mk(); const { j, n } = rich(p);
  await say(p, '.pet adopt Shadow');
  assert.match((await say(p, '.petbreed breed Tempest')).text, /branch-evolved pets breed true/);
  n.pet.xp = 120;
  await say(p, '.pet evolve swift');
  const crystals = n.beastCrystals;
  const born = await say(p, '.petbreed breed Tempest'); // wild mate, rng 0.5 -> armored
  assert.match(born.text, /SECOND GENERATION BORN — Tempest, a Sky-Fortress Tortoise/);
  assert.equal(n.beastCrystals, crystals - 5); // wild mate costs more
  assert.equal(n.offspring.length, 1);
  assert.equal(n.offspring[0].gen, 2);
  assert.ok(j.servants.some(s => s.offspring)); // fights beside, no party slot
  assert.match((await say(p, '.petbreed breed Second')).text, /needs rest/); // cooldown
  // Offspring grows its own second-generation branch.
  for (let i = 0; i < 3; i++) await say(p, '.petbreed feed');
  assert.equal(n.offspring[0].xp, 120);
  const str = j.stats.str;
  assert.match((await say(p, '.petbreed evolve apex')).text, /SECOND-GENERATION EVOLUTION/);
  assert.equal(n.offspring[0].branch2, 'apex');
  assert.ok(j.stats.str > str || j.stats.str === 25); // capped bond gain
  assert.ok(j.servants.some(s => s.offspring && /Apex Predator/.test(s.name)));
});

test('pet breeding with a partner pet uses both lineages, cheaper', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Partner');
  await say(p, '.pet adopt Shadow');
  a.n.pet.xp = 120; await say(p, '.pet evolve arcane');
  await sayAs(p, 'v@s.whatsapp.net', 'Partner', '.pet adopt Ember');
  b.n.pet.xp = 120; await sayAs(p, 'v@s.whatsapp.net', 'Partner', '.pet evolve arcane');
  const crystals = a.n.beastCrystals;
  const born = await say(p, '.petbreed breed Starling @v', { mentions: ['v@s.whatsapp.net'] });
  assert.match(born.text, /Void-Eyed Dragonling/);
  assert.equal(a.n.beastCrystals, crystals - 3); // partnered price
  assert.deepEqual(a.n.offspring[0].parents, ['Shadow', 'Ember']);
});

test('higher-faction war over a spirit tree: declare, strike, capture, harvest share', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Planter');
  // Planter pledges Dragon Palace and plants the tree.
  b.n.fame = 30;
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.higherfaction pledge dragonpalace');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree plant');
  assert.equal(treeWarHp({ level: 1 }), 700);
  // Unpledged cannot declare; pledged rival can.
  assert.match((await say(p, '.factionwar declare')).text, /Pledge first/);
  a.n.fame = 30; a.j.realm = 4; // body strong enough to take a Lv1 tree
  await say(p, '.higherfaction pledge voidtower');
  assert.match((await say(p, '.factionwar declare')).text, /FACTION WAR DECLARED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.factionwar strike')).text, /Only Void Tower/);
  const merit = a.n.higher.merit;
  let last;
  for (let i = 0; i < 5 && !/CAPTURED/.test(last?.text || ''); i++)
    last = await say(p, '.factionwar strike');
  assert.match(last.text, /TREE CAPTURED — Void Tower takes/);
  assert.ok(a.n.higher.merit > merit);
  assert.match((await say(p, '.factionwar')).text, /control Void Tower/);
  // Captured tree pays the controlling faction the owner harvest share.
  assert.match((await say(p, '.spirittree harvest')).text, /owner share/);
  // Peace after war: no instant re-declare.
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.factionwar declare')).text, /still heals/);
});

test('faction war repelled by defender shield', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Planter');
  b.n.fame = 30; b.j.realm = 5; // strong defender
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.higherfaction pledge dragonpalace');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree plant');
  a.n.fame = 30;
  await say(p, '.higherfaction pledge voidtower');
  await say(p, '.factionwar declare');
  let last;
  for (let i = 0; i < 5 && !/REPELLED/.test(last?.text || ''); i++)
    last = await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.factionwar defend');
  assert.match(last.text, /WAR REPELLED — Dragon Palace holds/);
  assert.match((await say(p, '.factionwar')).text, /No wars raging/);
});

test('reincarnation: heir named in life, death claimed, legacy spent', async () => {
  const p = mk(); const { j, n } = rich(p);
  assert.match((await say(p, '.reincarnate heir Ashen')).text, /Foundation/);
  j.realm = 4; j.stage = 7; n.fame = 50; j.stats.str = 20; n.impurity = 60;
  assert.match((await say(p, '.reincarnate heir Ashen')).text, /Legacy heir named: Ashen/);
  assert.equal(j.flags.heirNamed, true); // composes .legacy heir
  assert.match((await say(p, '.reincarnate claim')).text, /you still live/);
  const expected = legacyPointsFor(j, n);
  j.deaths++; // death in the Jianghu (.explore) — the line can now be claimed
  const claimed = await say(p, '.reincarnate claim');
  assert.match(claimed.text, /REINCARNATION — generation 2/);
  assert.equal(n.legacyPts, expected);
  assert.equal(j.realm, 2); assert.equal(j.stage, 1); // realm -2, young body
  assert.equal(j.stats.str, 14); // 70% tempered
  assert.equal(n.impurity, 30); // halved
  assert.ok(n.titles.includes('Reborn'));
  assert.match((await say(p, '.reincarnate claim')).text, /you still live/); // no double claim
  const wil = j.stats.wil;
  assert.match((await say(p, '.reincarnate spend wil')).text, /Ancestral memory/);
  assert.ok(j.stats.wil > wil);
  assert.equal(n.legacyPts, expected - 5);
  assert.match((await say(p, '.reincarnate spend citizen')).text, /citizen pts \+20/);
});
