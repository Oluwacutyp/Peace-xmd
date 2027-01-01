import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, IMMORTAL_SECTS, immortalRankFor, guildRaidHp,
  buildingCondition, effectiveBuilding, repairCost, tideBossHp, tideScarLevel,
  ANTIDOTE_RECIPES, antidotePotency, cleansingTraitFor, impurityGain,
  impurityGainFor, gen3Form, pactActive, inheritedTalent,
  PAST_LIFE_QUESTS } from '../src/novelsystems.js';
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

test('registry carries wave 4, 3691 commands with wave 8, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['immortalsect', 'guildraid', 'mayor', 'tideboss',
    'antidote', 'petfusion', 'factionpact', 'pastlife'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('native immortal sect: join on its ground beyond gate, tribute ranks, stipend', async () => {
  const p = mk(); const { j, n } = rich(p);
  j.realm = 6;
  assert.match((await say(p, '.immortalsect join jadecourt')).text, /gate is sealed/);
  await openGate(p, j);
  j.realm = 6;
  // Gate open is not enough: natives take you standing in their region.
  assert.match((await say(p, '.immortalsect join jadecourt')).text, /stand on their ground/);
  await say(p, '.higherworld travel jadeheaven');
  const joined = await say(p, '.immortalsect join jadecourt');
  assert.match(joined.text, /Joined the Jade Court Sect/);
  assert.equal(n.immortalSect.id, 'jadecourt');
  assert.equal(IMMORTAL_SECTS.jadecourt.region, 'jadeheaven');
  assert.equal(immortalRankFor(0), 0); assert.equal(immortalRankFor(60), 1);
  const stones = j.stones;
  const tribute = await say(p, '.immortalsect tribute stones 60');
  assert.match(tribute.text, /Inner Disciple of the Jade Court Sect/);
  assert.equal(j.stones, stones - 60); assert.equal(n.immortalSect.rank, 1);
  // Exploring native ground feeds native merit.
  const merit = n.immortalSect.merit;
  assert.match((await say(p, '.higherworld explore')).text, /Native sect merit \+5/);
  assert.equal(n.immortalSect.merit, merit + 5);
  const before = j.stones, crystals = n.beastCrystals;
  assert.match((await say(p, '.immortalsect stipend')).text, /Native stipend/);
  assert.equal(j.stones - before, 80); assert.equal(n.beastCrystals - crystals, 2);
  await say(p, '.higherworld return');
  assert.match((await say(p, '.immortalsect stipend')).text, /beyond the gate/);
});

test('immortal-market auction tier: stones only, beyond gate, 10% fee burned', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Buyer');
  assert.match((await say(p, '.immortalsect market')).text, /beyond the ascension gate/);
  await openGate(p, a.j);
  a.j.realm = 6; b.j.realm = 6;
  await say(p, '.higherworld travel jadeheaven');
  await sayAs(p, 'v@s.whatsapp.net', 'Buyer', '.higherworld travel jadeheaven');
  const crystals = a.n.beastCrystals;
  const listed = await say(p, '.immortalsect market consign crystals 5 200');
  assert.match(listed.text, /Immortal lot #\d+ consigned/);
  assert.equal(a.n.beastCrystals, crystals - 5);
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Buyer', `.immortalsect market bid ${lotId} 150`)).text, /Minimum bid 200/);
  const bStones = b.j.stones, bCrystals = b.n.beastCrystals;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Buyer', `.immortalsect market bid ${lotId} 220`)).text, /Leading immortal lot/);
  assert.equal(b.j.stones, bStones - 220); // escrowed
  const aStones = a.j.stones;
  const sold = await say(p, `.immortalsect market close ${lotId}`);
  assert.match(sold.text, /IMMORTAL LOT SOLD/);
  assert.equal(a.j.stones - aStones, 198); // 220 - 10% gate fee
  assert.equal(b.n.beastCrystals - bCrystals, 5);
});

test('guild S-rank raid party: S leader, A+ party, boss grades bodies, pool splits', async () => {
  assert.equal(guildRaidHp(1), 11500);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Raider');
  const c = rich(p, 'w@s.whatsapp.net', 'Novice');
  assert.match((await say(p, '.guildraid open')).text, /Only an \*S-tag\*/);
  a.n.guildTag = 'S'; a.j.realm = 8; a.j.stage = 9;
  b.n.guildTag = 'A'; b.j.realm = 8; b.j.stage = 9;
  c.n.guildTag = 'B';
  assert.match((await say(p, '.guildraid open')).text, /S-RANK RAID OPEN/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Novice', '.guildraid join')).text, /A-tag or better/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Raider', '.guildraid join')).text, /joins the S-rank party/);
  const aWallet = a.u.wallet, bWallet = b.u.wallet;
  let last;
  for (let i = 0; i < 40 && !/CLEARED/.test(last?.text || ''); i++) {
    last = await say(p, '.guildraid strike');
    if (!/CLEARED/.test(last.text)) last = await sayAs(p, 'v@s.whatsapp.net', 'Raider', '.guildraid strike');
  }
  assert.match(last.text, /S-RANK RAID CLEARED/);
  assert.ok(a.u.wallet > aWallet && b.u.wallet > bWallet);
  assert.equal(a.n.guildRaidsDone, 1); assert.equal(b.n.guildRaidsDone, 1);
  assert.ok(a.n.guildMerit >= 80);
});

test('failed assessment demotes the guild tag and docks merit', async () => {
  const p = mk(); const { j, n } = rich(p);
  n.guildTag = 'S'; n.guildMerit = 100; // paper from a stronger life
  j.realm = 0; j.stage = 1; // body no longer earns it
  const assessed = await say(p, '.guildtag assess');
  assert.match(assessed.text, /FAILED ASSESSMENT — tag demoted S → A-rank/);
  assert.equal(n.guildTag, 'A');
  assert.equal(n.guildDemotions, 1);
  assert.equal(n.guildMerit, 30); // docked 70
  assert.match((await say(p, '.guildboard take S')).text, /locked/); // demotion binds the board
  // A body that earns its paper re-climbs one grade, no demotion.
  j.realm = 10; j.stage = 9; j.evolution = 3; j.sysLevel = 20;
  j.stats.str = 200; j.stats.agi = 200; j.aura = 50; j.cells = 200;
  await say(p, '.guildtag assess');
  assert.equal(n.guildTag, 'S'); assert.equal(n.guildDemotions, 1);
});

test('mayor election: run, vote, close, stipend bonus, salary, half-price repair', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Voter');
  assert.match((await say(p, '.mayor run')).text, /Visitors do not run/);
  a.n.citizen.pts = 100; a.n.citizen.lifetime = 100;
  b.n.citizen.pts = 100; b.n.citizen.lifetime = 100;
  assert.match((await say(p, '.mayor run')).text, /stands for mayor of Qinghe Village/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Voter', '.mayor vote @u',
    { mentions: ['u@s.whatsapp.net'] })).text, /Vote cast for \*Peace\*/);
  assert.match((await say(p, '.mayor close')).text, /MAYOR ELECTED — Peace governs Qinghe Village/);
  // Stipend carries the mayor +10% (Citizen 60000, no market standing).
  const before = a.u.wallet;
  assert.match((await say(p, '.settlement claim')).text, /mayor Peace \+10%/);
  assert.equal(a.u.wallet - before, 66000);
  // Build a wall, scar it by hand to half effect, repair at mayor rate.
  await say(p, '.settlementbuild build wall');
  const w = p.db.novelWorld;
  (w.buildingHealth.qinghe ??= {}).wall = 40;
  assert.equal(buildingCondition(w, 'qinghe', 'wall'), 40);
  assert.equal(effectiveBuilding(w, 'qinghe', 'wall'), 0); // Lv1 at half = 0
  assert.equal(repairCost(40), 30);
  assert.match((await say(p, '.settlementbuild')).text, /condition 40 ⚠️ half effect/);
  const pts = a.n.citizen.pts;
  assert.match((await say(p, '.mayor repair wall')).text, /repaired in Qinghe Village/);
  assert.equal(a.n.citizen.pts, pts - 15); // mayor half of 30
  assert.equal(buildingCondition(w, 'qinghe', 'wall'), 100);
  assert.equal(effectiveBuilding(w, 'qinghe', 'wall'), 1);
  const wallet = a.u.wallet;
  assert.match((await say(p, '.mayor salary')).text, /Mayor salary/);
  assert.equal(a.u.wallet - wallet, 75000); // 50000 + 1 effective level × 25000
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Voter', '.mayor salary')).text, /Only the mayor/);
});

test('beast tide decays buildings and scars region; boss wave cleanses scar', async () => {
  assert.equal(tideBossHp(0), 900);
  const p = mk(); const { u, j, n } = rich(p);
  j.realm = 3;
  assert.match((await say(p, '.tideboss summon')).text, /no boss circles/);
  n.citizen.pts = 100; n.citizen.lifetime = 100;
  await say(p, '.settlementbuild build wall');
  await say(p, '.beasttide start');
  let last;
  for (let i = 0; i < 6 && !/REPELLED/.test(last?.text || ''); i++)
    last = await say(p, '.beasttide defend');
  assert.match(last.text, /BEAST TIDE REPELLED/);
  assert.match(last.text, /tide-scarred Lv1/);
  const w = p.db.novelWorld;
  assert.equal(buildingCondition(w, 'qinghe', 'wall'), 75); // decayed 25
  assert.equal(tideScarLevel(w, 'qinghe'), 1);
  // Scarred service pays half (rng 0.5, fame 3: raw 10 → 5).
  const pts = n.citizen.pts;
  assert.match((await say(p, '.settlement serve')).text, /tide-scarred Lv1: service halved/);
  assert.equal(n.citizen.pts - pts, 5);
  // Boss wave over the scar.
  assert.match((await say(p, '.tideboss summon')).text, /TIDE BOSS WAVE/);
  const crystals = n.beastCrystals, wallet = u.wallet;
  for (let i = 0; i < 8 && !/SLAIN/.test(last?.text || ''); i++)
    last = await say(p, '.tideboss strike');
  assert.match(last.text, /TIDE BOSS SLAIN/);
  assert.equal(tideScarLevel(w, 'qinghe'), 0); // boss kill cleanses one scar
  assert.equal(n.beastCrystals - crystals, 3);
  assert.ok(u.wallet > wallet);
  assert.equal(buildingCondition(w, 'qinghe', 'wall'), 60); // boss decayed 15 more
  // Cleanse by citizen work after another tide scars the land again.
  await say(p, '.beasttide start');
  for (let i = 0; i < 6 && !/REPELLED/.test(last?.text || ''); i++)
    last = await say(p, '.beasttide defend');
  assert.equal(tideScarLevel(w, 'qinghe'), 1);
  assert.match((await say(p, '.tideboss cleanse')).text, /Scar cleansed/);
  assert.equal(tideScarLevel(w, 'qinghe'), 0);
});

test('antidote recipes brew/use; cleansing physique trait cuts impurity gain', async () => {
  const p = mk(); const { j, n } = rich(p);
  assert.equal(cleansingTraitFor(2), null);
  assert.equal(cleansingTraitFor(3)[1], 'Clear Meridian Physique');
  assert.equal(impurityGainFor(n, { tier: 'saint', purity: 0 }), impurityGain({ tier: 'saint', purity: 0 }));
  n.cleansing.uses = 2; n.impurity = 100;
  const herbs = j.mats.herbs, stones = j.stones;
  assert.match((await say(p, '.antidote brew cleardew')).text, /Clear-Dew Antidote.*brewed/);
  assert.equal(j.mats.herbs, herbs - 6); assert.equal(j.stones, stones - 20);
  const dose = n.antidotes[0];
  const expected = antidotePotency(ANTIDOTE_RECIPES.cleardew, dose.quality);
  const used = await say(p, '.antidote use');
  assert.match(used.text, /PHYSIQUE TRAIT AWAKENED — Clear Meridian Physique/);
  assert.equal(n.impurity, 100 - expected);
  assert.ok(n.traits.includes('Clear Meridian Physique'));
  // The trait binds pillforge: saint pill at 0 purity gains 60 → 45.
  n.gradedPills.push({ tier: 'saint', purity: 0 });
  const before = n.impurity;
  assert.match((await say(p, '.pillforge use')).text, /Impurity \+45/);
  assert.equal(n.impurity - before, 45);
  // Detox also deepens the physique.
  assert.match((await say(p, '.pillpoison detox')).text, /DETOX complete/);
  assert.equal(n.cleansing.uses, 4);
});

test('pet third-generation apex fusion + breeding market sale', async () => {
  assert.equal(gen3Form('apex', 'guardian'), 'Unbroken Mountain Sovereign');
  assert.equal(gen3Form('mystic', 'mystic'), 'Void-Crowned Dragon God');
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Buyer');
  assert.match((await say(p, '.petfusion fuse Apex')).text, /needs TWO second-generation/);
  a.n.offspring = [
    { name: 'Fang', form: 'Apex Predator Sky-Fortress Tortoise', gen: 2, lineage: 'swift+armored', parents: ['A', 'B'], power: 300, xp: 0, evolutions: 1, branch2: 'apex' },
    { name: 'Shell', form: 'Guardian Beast Rune-Shell Leviathan', gen: 2, lineage: 'arcane+armored', parents: ['A', 'C'], power: 320, xp: 0, evolutions: 1, branch2: 'guardian' },
  ];
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petfusion fuse Sovereign');
  assert.match(fused.text, /THIRD-GENERATION APEX FUSION — Sovereign, the Unbroken Mountain Sovereign/);
  assert.equal(a.n.beastCrystals, crystals - 8);
  assert.equal(a.n.offspring.length, 1);
  assert.equal(a.n.offspring[0].gen, 3);
  assert.equal(a.n.offspring[0].power, 696); // (300+320)×0.8 + 200
  assert.ok(a.j.servants.some(s => s.offspring && /Sovereign/.test(s.name)));
  // Breeding market: list, buyer pays stones, seller nets 90%.
  assert.match((await say(p, '.petfusion market list 500')).text, /Breeding-market lot #\d+/);
  assert.equal(a.n.offspring.length, 0);
  const lotId = p.db.novelWorld.petLots[0].id;
  const aStones = a.j.stones, bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Buyer', `.petfusion market buy ${lotId}`)).text, /BREEDING MARKET SALE/);
  assert.equal(b.j.stones, bStones - 500);
  assert.equal(a.j.stones - aStones, 450);
  assert.equal(b.n.offspring.length, 1);
  assert.equal(b.n.offspring[0].gen, 3);
  assert.ok(b.j.servants.some(s => s.offspring && /Sovereign/.test(s.name)));
});

test('faction alliance: allies strike in each other\'s tree wars', async () => {
  const p = mk();
  const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Ally');
  const c = rich(p, 'w@s.whatsapp.net', 'Planter');
  a.n.fame = 30; b.n.fame = 30; c.n.fame = 30; a.j.realm = 5;
  await say(p, '.higherfaction pledge voidtower');
  await sayAs(p, 'v@s.whatsapp.net', 'Ally', '.higherfaction pledge dragonpalace');
  await sayAs(p, 'w@s.whatsapp.net', 'Planter', '.higherfaction pledge moonshrine');
  await sayAs(p, 'w@s.whatsapp.net', 'Planter', '.spirittree plant');
  assert.match((await say(p, '.factionpact ally dragonpalace')).text, /ALLIANCE PROPOSED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Ally', '.factionpact accept')).text, /ALLIANCE SEALED/);
  const w = p.db.novelWorld;
  assert.ok(pactActive(w, 'voidtower', 'dragonpalace', 'alliance'));
  await say(p, '.factionwar declare'); // Void Tower vs Moon Shrine
  // Dragon Palace is not the attacker — but the alliance lets it strike.
  const allyStrike = await sayAs(p, 'v@s.whatsapp.net', 'Ally', '.factionwar strike');
  assert.match(allyStrike.text, /You strike the Qinghe Village tree guard/);
  // Moon Shrine's non-ally cannot defend for them.
  const d = rich(p, 'x@s.whatsapp.net', 'Outsider'); d.n.fame = 30;
  await sayAs(p, 'x@s.whatsapp.net', 'Outsider', '.higherfaction pledge beastthrone');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Outsider', '.factionwar defend')).text, /Only Moon Shrine pledged, their allies/);
});

test('tribute truce bars tree-war declarations; tribute extends it', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Planter');
  a.n.fame = 30; b.n.fame = 30;
  await say(p, '.higherfaction pledge voidtower');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.higherfaction pledge dragonpalace');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree plant');
  const stones = a.j.stones;
  assert.match((await say(p, '.factionpact truce dragonpalace 100')).text, /TRIBUTE TRUCE PROPOSED/);
  assert.equal(a.j.stones, stones - 100); // escrowed
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.factionpact accept')).text, /TRUCE SEALED/);
  assert.equal(b.j.stones - bStones, 100); // tribute passes to the acceptor
  assert.match((await say(p, '.factionwar declare')).text, /tribute truce binds/);
  const w = p.db.novelWorld;
  const until = pactActive(w, 'voidtower', 'dragonpalace', 'truce').until;
  assert.match((await say(p, '.factionpact tribute dragonpalace 50')).text, /Tribute paid/);
  assert.ok(pactActive(w, 'voidtower', 'dragonpalace', 'truce').until > until);
});

test('tree-heart theft: weak body caught, strong rival steals the heart', async () => {
  const p = mk();
  const planter = rich(p, 'v@s.whatsapp.net', 'Planter');
  const weak = rich(p, 'w@s.whatsapp.net', 'Weakling');
  const a = rich(p);
  planter.n.fame = 30; weak.n.fame = 30; a.n.fame = 30;
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.higherfaction pledge dragonpalace');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree plant');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.beastcrystal sink tree');
  await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.beastcrystal sink tree'); // Lv3, heart formed
  await sayAs(p, 'w@s.whatsapp.net', 'Weakling', '.higherfaction pledge moonshrine');
  weak.j.rep = 10;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Weakling', '.factionpact steal')).text, /TREE-HEART THEFT FAILED/);
  assert.equal(weak.j.rep, 7); assert.ok(weak.j.injury >= 1);
  await say(p, '.higherfaction pledge voidtower');
  a.j.realm = 9; a.n.higher.rank = 4;
  a.j.servants.push({ name: 'Apex (Unbroken Mountain Sovereign)', power: 500, offspring: true });
  const stolen = await say(p, '.factionpact steal');
  assert.match(stolen.text, /TREE-HEART STOLEN/);
  assert.equal(a.n.stolenHearts, 1);
  assert.equal(a.j.soulbound.name, 'Stolen Spirit Tree Heart');
  // The planter's claim is gone — the heart was stolen, not claimed.
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Planter', '.spirittree artifact')).text, /already claimed/);
});

test('past-life memory quests + heir talent bequest passes whole', async () => {
  assert.equal(inheritedTalent({ name: 'Heavenly Root', mult: 1.5 }, true).mult, 1.5);
  assert.equal(inheritedTalent({ name: 'Heavenly Root', mult: 1.5 }, false).mult, 1.4);
  assert.equal(PAST_LIFE_QUESTS.length, 5);
  const p = mk(); const { j, n } = rich(p);
  assert.match((await say(p, '.pastlife remember')).text, /generation 1/);
  j.realm = 4; j.talent = { name: 'Heavenly Root', mult: 1.5 };
  j.stats.wil = 20; j.stats.per = 19; n.traits.push('Monk Resolve');
  n.enlightenment = 50;
  await say(p, '.reincarnate heir Ashen');
  assert.match((await say(p, '.pastlife bequeath')).text, /Bequest sealed for Ashen/);
  j.deaths++;
  const claimed = await say(p, '.reincarnate claim');
  assert.match(claimed.text, /Heir talent inherited: \*Heavenly Root\* \(cultivation ×1\.50, bequeathed whole\)/);
  assert.equal(j.talent.mult, 1.5); assert.equal(j.talent.inherited, true);
  assert.equal(j.stats.wil, 17); // tempered 14 + bequest 3
  assert.ok(n.traits.includes('Monk Resolve'));
  assert.equal(n.generation, 2);
  const legacy = n.legacyPts;
  const remembered = await say(p, '.pastlife remember');
  assert.match(remembered.text, /PAST-LIFE MEMORY RECOVERED — The Granary Fire/);
  assert.equal(n.pastLife.stage, 1);
  assert.equal(n.legacyPts, legacy + 3);
  // Next memory grades a stat the young body has not grown yet.
  assert.match((await say(p, '.pastlife remember')).text, /the memory slips/);
  assert.equal(n.pastLife.stage, 1);
});
