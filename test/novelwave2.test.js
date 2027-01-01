import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, expYield, statCapFor, breakthroughChance } from '../src/jianghu.js';
import { ensureNovel, citizenTier, worldStage, guildGrade, pillBonusFor } from '../src/novelsystems.js';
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

test('registry carries wave 2, 3655 commands with wave 8, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['settlement', 'higherfaction', 'worldevo', 'branchevolve', 'majorquest',
    'statcap', 'huntlaw', 'guildtag', 'dualpath', 'beastcrystal', 'pet', 'beasthuman',
    'curse', 'traitsteal', 'ascension', 'pillforge', 'starchase', 'spirittree'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('settlement citizen tiers: serve rises, stipend once a day', async () => {
  const p = mk(() => 0.9); const { u, n } = rich(p);
  for (let i = 0; i < 5; i++) await say(p, '.settlement serve');
  assert.ok(n.citizen.pts >= 60, String(n.citizen.pts));
  assert.equal(citizenTier(n.citizen.pts), 2); // Citizen
  const before = u.wallet;
  assert.match((await say(p, '.settlement claim')).text, /Citizen stipend/);
  assert.ok(u.wallet > before);
  assert.match((await say(p, '.settlement claim')).text, /already drawn/);
  assert.match((await say(p, '.settlement')).text, /Founding Citizen/);
});

test('eight higher factions: gate, exclusive pledge, tribute rank boon, switch cost', async () => {
  const p = mk(); const { j, n } = rich(p);
  assert.match((await say(p, '.higherfaction')).text, /EIGHT HIGHER FACTIONS/);
  assert.match((await say(p, '.higherfaction pledge dragonpalace')).text, /do not take nobodies/);
  n.fame = 30;
  assert.match((await say(p, '.higherfaction pledge dragonpalace')).text, /Pledged to the Dragon Palace/);
  const vit = j.stats.vit;
  const t = await say(p, '.higherfaction tribute cores 50');
  assert.match(t.text, /Acolyte/);
  assert.ok(j.stats.vit > vit); // boon, vessel-capped
  j.rep = 10;
  assert.match((await say(p, '.higherfaction pledge voidtower')).text, /Void Tower/);
  assert.equal(j.rep, 5); // oath-breaking cost
  assert.equal(n.higher.merit, 0);
});

test('world evolution stages: feeding world qi evolves the shared world', async () => {
  const p = mk(); rich(p); rich(p, 'v@s.whatsapp.net', 'Second');
  assert.equal(worldStage(0), 0); assert.equal(worldStage(300), 1); assert.equal(worldStage(4000), 4);
  assert.match((await say(p, '.worldevo feed cores 100')).text, /WORLD EVOLUTION — Qi Awakening/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Second', '.worldevo')).text, /Qi Awakening/);
});

test('branch evolutions cost + lock per tier; stat caps by evolution bind sysstats', async () => {
  const p = mk(); const { j } = rich(p);
  await say(p, '.system choose vampire');
  const cores = j.cores, agi = j.stats.agi;
  assert.match((await say(p, '.branchevolve shadow')).text, /BRANCH EVOLUTION — Shadow Sovereign/);
  assert.equal(j.cores, cores - 20); assert.ok(j.stats.agi > agi);
  assert.match((await say(p, '.branchevolve blood')).text, /already chosen/);
  // vessel cap: evolution 0 + realm 0 = 25
  assert.equal(statCapFor(j), 25);
  j.stats.str = 25; j.statPoints = 5;
  assert.match((await say(p, '.sysstats add str')).text, /capped at 25/);
  assert.equal(j.statPoints, 5); // point not eaten
  j.evolution = 1; // vessel widens
  assert.equal(statCapFor(j), 50);
  assert.match((await say(p, '.sysstats add str')).text, /STR → 26/);
  assert.match((await say(p, '.statcap')).text, /STAT CAPS/);
});

test('choose-one major quest: one reward, rest forfeit, once per realm', async () => {
  const p = mk(); const { j, n } = rich(p);
  assert.match((await say(p, '.majorquest start')).text, /Choose ONE/);
  const vit = j.stats.vit;
  const chosen = await say(p, '.majorquest choose vessel');
  assert.match(chosen.text, /Chosen:.*Vessel Tempering/);
  assert.match(chosen.text, /Forfeited forever/);
  assert.equal(j.stats.vit, vit + 3);
  assert.equal(n.majorQuest, null);
  assert.match((await say(p, '.majorquest start')).text, /already claimed|major quest is claimed/);
  j.realm++; // next realm, heaven offers again
  assert.match((await say(p, '.majorquest start')).text, /Choose ONE/);
});

test('weak opponents give no EXP after breakthrough, loot still drops', async () => {
  assert.equal(expYield({ realm: 4 }, 1, 100), 0);
  assert.equal(expYield({ realm: 4 }, 2, 100), 0);
  assert.equal(expYield({ realm: 4 }, 3, 100), 100);
  assert.equal(expYield({ realm: 0 }, 0, 100), 100);
  const p = mk(); const { j } = rich(p);
  j.realm = 4; j.qi = 0; const cores = j.cores;
  const r = await say(p, '.huntlaw hunt 0');
  assert.match(r.text, /weak prey/);
  assert.equal(j.qi, 0); assert.ok(j.cores > cores);
  assert.match((await say(p, '.huntlaw hunt 4')).text, /worthy foe/);
  assert.ok(j.qi > 0);
});

test('guild tag F-S lags real power one grade per assessment; sash shows potential', async () => {
  const p = mk(); const { j, n } = rich(p);
  j.realm = 6; j.stage = 9; // body fights far above F
  assert.equal(guildGrade(0), 'F'); assert.equal(guildGrade(4000), 'S');
  const first = await say(p, '.guildtag assess');
  assert.equal(n.guildTag, 'F'); // lagging by design
  assert.match(first.text, /tag lags/);
  assert.match(first.text, /Potential sash/);
  await say(p, '.guildtag assess');
  assert.equal(n.guildTag, 'E'); // one grade per assessment
});

test('dual qi/mana incompatibility backlash; dragon hybrid fuses', async () => {
  const p = mk(); const { j, n } = rich(p);
  await say(p, '.dualpath qi');
  const injury = j.injury;
  assert.match((await say(p, '.dualpath mana')).text, /INCOMPATIBILITY BACKLASH/);
  assert.equal(n.dual.path, 'qi'); assert.ok(j.injury > injury);
  assert.match((await say(p, '.dualpath purge')).text, /purged/);
  await say(p, '.system choose dragon');
  await say(p, '.dualpath qi');
  assert.match((await say(p, '.dualpath mana')).text, /DRAGON HYBRID FUSION/);
  assert.equal(n.dual.path, 'fusion');
});

test('beast crystal four sinks + branching pet evolution', async () => {
  const p = mk(); const { j, n } = rich(p);
  assert.match((await say(p, '.beastcrystal hunt')).text, /beast crystals/);
  assert.ok(Number.isFinite(n.beastCrystals));
  await say(p, '.pet adopt Shadow');
  await say(p, '.beastcrystal sink pet'); // sink 1: pet
  assert.equal(n.pet.xp, 40);
  j.weapon = { name: 'Iron Sword', power: 50, tier: 1 };
  assert.match((await say(p, '.beastcrystal sink gear')).text, /combat power/); // sink 2: gear
  assert.equal(j.weapon.power, 65);
  await say(p, '.pillforge brew spirit');
  const purity = n.gradedPills[0].purity;
  assert.match((await say(p, '.beastcrystal sink pill')).text, /purifies/); // sink 3: pill
  assert.equal(n.gradedPills[0].purity, Math.min(100, purity + 10));
  await say(p, '.spirittree plant');
  assert.match((await say(p, '.beastcrystal sink tree')).text, /spirit tree drinks/); // sink 4: tree
  // branching pet evolution
  n.pet.xp = 120;
  assert.match((await say(p, '.pet evolve swift')).text, /PET EVOLUTION — Shadow becomes Stormwing/);
  assert.equal(n.pet.branch, 'swift');
  assert.ok(j.servants.some(s => s.pet)); // fights beside, no party slot
});

test('beast-human: manufactured upkeep/instability vs natural vs hunter', async () => {
  const p = mk(() => 0.1); const { j, n } = rich(p);
  assert.match((await say(p, '.beasthuman manufactured')).text, /MANUFACTURED SOLUTION/);
  n.beastCrystals = 0;
  assert.match((await say(p, '.beasthuman advance')).text, /Upkeep unpaid/);
  assert.ok(n.beastHuman.instability > 30);
  n.beastCrystals = 5;
  assert.match((await say(p, '.beasthuman advance')).text, /stabilised/);
  assert.match((await say(p, '.beasthuman natural')).text, /NATURAL LINE/); // purge paid in stones
  assert.match((await say(p, '.beasthuman advance')).text, /Natural line deepens/);
  assert.match((await say(p, '.beasthuman hunter')).text, /BEAST HUNTER/);
  assert.match((await say(p, '.beasthuman advance')).text, /Hunted a .* beast-human/);
  assert.ok(n.beastHuman.hunts >= 1); assert.ok(j.rep >= 2);
});

test('curse removal: voluntary loyalty stays, neglected freedom walks', async () => {
  const p = mk(() => 0.1); const { j, n } = rich(p);
  await say(p, '.curse accept Ashen');
  for (let i = 0; i < 5; i++) await say(p, '.curse care');
  assert.ok(n.curse.loyalty >= 60);
  assert.match((await say(p, '.curse remove')).text, /Voluntary loyalty/);
  assert.equal(n.curse.stayed, true);
  assert.ok(j.servants.some(s => s.loyal && s.power === 180));
  assert.ok(n.titles.includes('Chainbreaker'));

  const p2 = mk(() => 0.99); const b = rich(p2);
  await say(p2, '.curse accept Bound');
  assert.match((await say(p2, '.curse remove')).text, /walks into their own life/);
  assert.equal(b.n.curse.stayed, false);
  assert.ok(!b.j.servants.some(s => s.cursed));
});

test('trait-stealing physique: slots, imprints, player copy', async () => {
  const p = mk(); const { j, n } = rich(p);
  const t = p.user('t@s.whatsapp.net', 'Strong'); ensureJ(t).stats.str = 40;
  const str = j.stats.str;
  assert.match((await say(p, '.traitsteal wolf')).text, /Trait stolen: Wolf Muscle/);
  assert.equal(j.stats.str, str + 2);
  await say(p, '.traitsteal fox');
  assert.match((await say(p, '.traitsteal hawk')).text, /slots full/); // 2 slots at realm 0
  const r = await say(p, '.traitsteal player @t', { mentions: ['t@s.whatsapp.net'] });
  assert.match(r.text, /slots full|Trait stolen/);
  assert.equal(ensureJ(t).stats.str, 40); // copy, never theft
  assert.equal(n.traits.length, 2);
});

test('first ascension opens world gate for everyone (server event)', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Second');
  assert.match((await say(p, '.ascension claim')).text, /demands Immortal Ascension/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Second', '.ascension enter')).text, /sealed/);
  a.j.realm = 10;
  assert.match((await say(p, '.ascension claim')).text, /FIRST ASCENSION — SERVER EVENT/);
  assert.ok(a.n.titles.includes('First Ascendant'));
  b.j.realm = 5; const stones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Second', '.ascension enter')).text, /step through the gate/);
  assert.ok(b.j.stones > stones);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Second', '.ascension claim')).text, /already stands open/);
});

test('pill tiers with purity %: bonus scales, use feeds breakthrough', async () => {
  const p = mk(); const { u, j, n } = rich(p);
  assert.ok(pillBonusFor({ tier: 'saint', purity: 100 }) > pillBonusFor({ tier: 'mortal', purity: 50 }));
  assert.ok(pillBonusFor({ tier: 'saint', purity: 100 }) <= 0.25);
  const brewed = await say(p, '.pillforge brew heaven');
  assert.match(brewed.text, /Heaven Pill.*purity \*\d+%\*/);
  const bare = breakthroughChance(u, true);
  assert.match((await say(p, '.pillforge use')).text, /Next breakthrough \+\d+%/);
  assert.ok(n.pillBonus > 0);
  assert.ok(breakthroughChance(u, true) > bare);
  assert.equal(n.gradedPills.length, 0);
  assert.ok(j.mats.herbs < 200);
});

test('star-chase points race: shared pool to the leader', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Runner');
  b.j.stats.agi = 60; b.j.stats.per = 60; // faster chaser
  assert.match((await say(p, '.starchase start 100000')).text, /STAR-CHASE OPEN/);
  await sayAs(p, 'v@s.whatsapp.net', 'Runner', '.starchase chase');
  await say(p, '.starchase chase');
  assert.match((await say(p, '.starchase')).text, /STAR-CHASE LIVE/);
  const bWallet = b.u.wallet;
  const closed = await say(p, '.starchase close');
  assert.match(closed.text, /STAR-CHASE WON by Runner/);
  assert.equal(b.u.wallet, bWallet + 100000);
  assert.match((await say(p, '.starchase')).text, /No star-chase/);
});

test('territory spirit tree artifact: plant, tend, harvest, tree-heart', async () => {
  const p = mk(); const { j, n } = rich(p);
  assert.match((await say(p, '.spirittree plant')).text, /SPIRIT TREE PLANTED/);
  assert.match((await say(p, '.spirittree plant')).text, /already holds/);
  assert.match((await say(p, '.spirittree tend')).text, /tend the/);
  assert.match((await say(p, '.spirittree harvest')).text, /spirit fruit/);
  assert.match((await say(p, '.spirittree harvest')).text, /still fruiting/);
  await say(p, '.beastcrystal sink tree'); await say(p, '.beastcrystal sink tree'); // Lv3
  assert.match((await say(p, '.spirittree artifact')).text, /TREE-HEART ARTIFACT/);
  assert.equal(j.soulbound.grade, 'celestial');
  assert.match((await say(p, '.spirittree artifact')).text, /already claimed/);
  assert.ok(n.fame >= 5);
});
