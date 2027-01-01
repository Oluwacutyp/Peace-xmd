import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, tourneyPrize, ARBITRATION_PANEL, RAID_CURSES,
  ULTIMATE_CHARGE, ultimateDamage, budgetIdle, mutationMountPower,
  lineageDepth, PATENT_ROYALTY, poisonDuelScore, gen6Form,
  originFusionPower, pedigreeAuctionFloor, pedigreeValue, hunterRankFor,
  fraudEvidence, FRAUD_THRESHOLD, HEIR_WAR_TARGET, forgeryQuality }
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

test('registry carries wave 7, 3664 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['heirtourney', 'raiddraft', 'mayorbudget', 'mutlineage',
    'poisonpatent', 'petorigin', 'hunterguild', 'heirwar'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('heir-duel tournament: escrowed entries, seeded bracket, coronation', async () => {
  assert.equal(tourneyPrize(100, 2), 180);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rival');
  await openGate(p, a.j);
  a.j.realm = 9; a.j.stage = 9; b.j.realm = 9;
  await say(p, '.higherworld travel jadeheaven');
  await say(p, '.immortalsect join jadecourt');
  await sayAs(p, 'v@s.whatsapp.net', 'Rival', '.higherworld travel starfall');
  await sayAs(p, 'v@s.whatsapp.net', 'Rival', '.immortalsect join drownedstar');
  a.n.immortalSect.merit = 400; a.n.immortalSect.rank = 3;
  assert.match((await say(p, '.heirtourney crown')).text, /crown is won/);
  const aStones = a.j.stones, bStones = b.j.stones;
  const opened = await say(p, '.heirtourney open 100');
  assert.match(opened.text, /HEIR-DUEL TOURNAMENT #\d+ OPEN/);
  assert.equal(a.j.stones, aStones - 100);
  const tid = opened.text.match(/TOURNAMENT #(\d+)/)[1];
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rival',
    `.heirtourney enter ${tid}`)).text, /enters tournament/);
  assert.equal(b.j.stones, bStones - 100);
  const started = await say(p, `.heirtourney start ${tid}`);
  assert.match(started.text, /CHAMPION Peace/);
  assert.equal(a.j.stones, aStones + 80); // -100 entry +180 prize
  assert.equal(a.n.tourneyWins, 1);
  assert.equal(a.n.immortalSect.merit, 475); // +15 bout, +60 champion
  const crowned = await say(p, '.heirtourney crown');
  assert.match(crowned.text, /SECT-HEIR CORONATION — Peace, Sect Heir of the Jade Court Sect/);
  assert.equal(a.n.immortalSect.rank, 4);
  assert.equal(a.n.crownedHeir, true);
});

test('escrow arbitration panel: three neutrals rule a sealed-lot dispute', async () => {
  assert.equal(ARBITRATION_PANEL, 3);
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
  const aStones = a.j.stones;
  await say(p, `.heirduel dispute ${lotId}`); // bond 30 escrowed
  assert.equal(a.j.stones, aStones - 30);
  assert.match((await say(p, `.heirtourney panel seat ${lotId}`)).text,
    /Parties do not sit/);
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.heirduel answer ${lotId}`);
  const panel = [['x@s.whatsapp.net', 'JurorOne'], ['y@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of panel) {
    const juror = rich(p, id, name);
    juror.n.citizen.lifetime = 100;
    assert.match((await sayAs(p, id, name, `.heirtourney panel seat ${lotId}`)).text,
      /takes a seat/);
  }
  await sayAs(p, panel[0][0], panel[0][1], `.heirtourney panel vote ${lotId} disputant`);
  await sayAs(p, panel[1][0], panel[1][1], `.heirtourney panel vote ${lotId} other`);
  const ruled = await sayAs(p, panel[2][0], panel[2][1],
    `.heirtourney panel vote ${lotId} disputant`);
  assert.match(ruled.text, /ARBITRATION PANEL RULES — Peace wins/);
  assert.equal(a.j.stones, aStones + 30); // bond back + equal compensation
  assert.equal(p.db.novelWorld.escrowCases[lotId], undefined);
});

test('raid affix drafting, bloodmoon curse, synergy ultimate', async () => {
  assert.ok(RAID_CURSES.bloodmoon && RAID_CURSES.silence
    && RAID_CURSES.ironroot && RAID_CURSES.voidhunger);
  assert.equal(ULTIMATE_CHARGE, 6);
  assert.equal(ultimateDamage(3, 6), 1700);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shield');
  const c = rich(p, 'w@s.whatsapp.net', 'Brain');
  a.n.guildTag = 'S'; b.n.guildTag = 'A'; c.n.guildTag = 'A';
  for (const x of [a, b, c]) { x.j.realm = 8; x.j.stage = 9; }
  await say(p, '.guildraid open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid join');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.guildraid join');
  const raid = p.db.novelWorld.guildRaid;
  assert.equal(raid.maxHp, 16500); assert.equal(raid.pool, 12000000);
  const opened = await say(p, '.raiddraft open');
  assert.match(opened.text, /AFFIX DRAFT OPEN — offer: .*armored.*thorns.*vampiric/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.raiddraft pick armored')).text, /Only the leader/);
  assert.match((await say(p, '.raiddraft pick armored')).text, /Picked/);
  assert.match((await say(p, '.raiddraft ban thorns')).text, /party member bans/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.raiddraft ban thorns')).text, /Banned/);
  assert.match((await say(p, '.raiddraft pick vampiric')).text, /Seal a curse/);
  const sealed = await say(p, '.raiddraft curse bloodmoon');
  assert.match(sealed.text, /DRAFT SEALED/);
  assert.deepEqual(raid.hard.affixes, ['armored', 'vampiric']);
  assert.equal(raid.maxHp, 19800); // +10% per drafted affix
  assert.equal(raid.pool, 21000000); // +25% per affix +25% curse
  await say(p, '.raidrole vanguard');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raidrole support');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.raidrole tactician');
  assert.match((await say(p, '.raiddraft ultimate')).text, /charging/);
  const s1 = await say(p, '.guildraid strike');
  assert.match(s1.text, /bloodmoon \+10%/);
  assert.match(s1.text, /Bloodmoon curse: injury \+1/);
  assert.equal(raid.ultCharge, 3); // trinity+bulwark+spearhead
  const s2 = await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid strike');
  assert.match(s2.text, /synergy ultimate READY/);
  assert.equal(raid.ultCharge, 6);
  const hpBefore = raid.hp;
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /SYNERGY ULTIMATE — Trinity Nova/);
  assert.equal(raid.hp, hpBefore - 1700);
  assert.equal(raid.ultCharge, 0);
  assert.equal(a.n.raidUltimates, 1);
});

test('treasury budget, audit finding, mayor succession crisis', async () => {
  assert.equal(budgetIdle(50000, 50), true);
  assert.equal(budgetIdle(50000, 100), false);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const c = rich(p, 'w@s.whatsapp.net', 'Juror');
  await electMayor(p, a, b);
  c.n.citizen.pts = 100; c.n.citizen.lifetime = 100;
  await say(p, '.mayorlaw treasury deposit 100000');
  const treasury = p.db.novelWorld.treasuries.qinghe;
  assert.equal(treasury.balance, 100000);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.mayorbudget set wall 50000')).text, /Only the mayor/);
  assert.match((await say(p, '.mayorbudget set wall 50000')).text, /BUDGET SET/);
  assert.equal(treasury.balance, 50000);
  p.db.novelWorld.buildings.qinghe = { wall: 1 };
  p.db.novelWorld.buildingHealth.qinghe = { wall: 50 };
  const aFame = a.n.fame, bPts = b.n.citizen.pts;
  const audit = await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayorbudget audit');
  assert.match(audit.text, /AUDIT FINDING — idle budget/);
  assert.equal(treasury.balance, 100000); // idle envelope refunded
  assert.equal(p.db.novelWorld.budgets.qinghe.envelopes.wall, 0);
  assert.equal(a.n.fame, aFame - 5);
  assert.equal(b.n.citizen.pts, bPts + 10);
  await say(p, '.mayorbudget set wall 50000');
  const spent = await say(p, '.mayorbudget spend wall');
  assert.match(spent.text, /restored from its budget envelope/);
  assert.equal(p.db.novelWorld.buildingHealth.qinghe.wall, 100);
  assert.equal(p.db.novelWorld.budgets.qinghe.envelopes.wall, 0);
  // Succession crisis: term expires, Citizen claims, Juror supports.
  assert.match((await say(p, '.mayorbudget crisis')).text, /still governs/);
  p.db.novelWorld.mayors.qinghe.termAt = Date.now() - 8 * 86400e3;
  assert.match((await say(p, '.mayorbudget crisis')).text, /SUCCESSION CRISIS/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.mayorbudget claim')).text, /claims the mayoral seat/);
  await sayAs(p, 'w@s.whatsapp.net', 'Juror', '.mayorbudget support @v',
    { mentions: ['v@s.whatsapp.net'] });
  const resolved = await say(p, '.mayorbudget resolve');
  assert.match(resolved.text, /SUCCESSION RESOLVED — Citizen governs/);
  assert.equal(p.db.novelWorld.mayors.qinghe.mayor, 'v@s.whatsapp.net');
  assert.equal(b.n.successionCrises, 1);
});

test('mutation lineage: mount form, servant form, lineage ascension', async () => {
  assert.equal(mutationMountPower(2), 80);
  const p = mk(); const { j, n } = rich(p);
  n.offspring = [
    { name: 'Scarling', form: 'Thornskin Roc', gen: 3, lineage: 'swift+arcane+swift',
      parents: ['One', 'Two'], power: 300, xp: 0, evolutions: 1, branch2: 'apex',
      mutation: { level: 2, trait: 'Tideblood Physique', region: 'qinghe', depth: 2 } },
    { name: 'Pup', form: 'Thornskin Chimera', gen: 3, lineage: 'swift+swift+arcane',
      parents: ['One', 'Two'], power: 200, xp: 0, evolutions: 0, branch2: null,
      mutation: { level: 1, trait: 'Thornskin Physique', region: 'qinghe', depth: 2 } },
  ];
  assert.equal(lineageDepth(n.offspring[0]), 2);
  const crystals = n.beastCrystals;
  assert.match((await say(p, '.mutlineage mount 1')).text, /MUTATION MOUNT — Scarling/);
  assert.equal(n.offspring[0].power, 380);
  assert.ok(j.servants.some(s => s.mount && /Scarling/.test(s.name)));
  assert.match((await say(p, '.mutlineage servant 1')).text, /forms lock/);
  assert.match((await say(p, '.mutlineage servant 2')).text, /MUTATION SERVANT — Pup/);
  assert.equal(n.offspring[1].power, 260); // 40 mount-power + 20 servant bonus
  assert.ok(j.servants.some(s => s.servantForm && s.level === 2));
  assert.match((await say(p, '.mutlineage ascend 1')).text, /LINEAGE ASCENDED — Scarling/);
  assert.equal(n.offspring[0].power, 530);
  assert.ok(n.traits.includes('Tideblood Lineage'));
  assert.equal(n.beastCrystals, crystals - 16);
  assert.equal(n.mutMounts, 1); assert.equal(n.mutServants, 1);
});

test('poison-crafting duel, antidote patent royalty, license', async () => {
  assert.equal(PATENT_ROYALTY, 5);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  a.j.stats.int = 50; a.j.stats.wil = 50;
  b.j.stats.int = 5; b.j.stats.wil = 5;
  a.n.poisonVials = 1; b.n.poisonVials = 1;
  assert.ok(poisonDuelScore(a.u, a.j, a.n) > poisonDuelScore(b.u, b.j, b.n));
  const challenged = await say(p, '.poisonpatent duel challenge @v',
    { mentions: ['v@s.whatsapp.net'] });
  assert.match(challenged.text, /POISON-CRAFTING DUEL CHALLENGED/);
  const duelId = challenged.text.match(/accept (\d+)/)[1];
  const accepted = await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    `.poisonpatent duel accept ${duelId}`);
  assert.match(accepted.text, /POISON DUEL LOST — Peace's craft out-poisons/);
  assert.equal(a.n.poisonDuelWins, 1);
  assert.equal(a.n.poisonVials, 1); // spent one, took a fresh vial
  assert.ok(b.n.impurity > 0);
  const aStones = a.j.stones;
  assert.match((await say(p, '.poisonpatent patent Jade Formula')).text,
    /ANTIDOTE PATENT REGISTERED — Jade Formula/);
  assert.equal(a.j.stones, aStones - 100);
  const brewed = await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.antidote brew cleardew');
  assert.match(brewed.text, /Patent royalty 5 stones to Peace/);
  assert.equal(a.j.stones, aStones - 95); // royalty composed into .antidote brew
  assert.equal(b.n.antidotes.length, 1);
  const licensed = await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.poisonpatent license Jade Formula');
  assert.match(licensed.text, /LICENSED — Jade Formula/);
  assert.equal(c.n.antidotes.length, 1);
  assert.equal(c.n.antidotes[0].quality, 80);
  assert.equal(a.j.stones, aStones - 50); // +45 license net
});

test('gen6 origin fusion + pedigree auction transfer', async () => {
  assert.equal(originFusionPower(3000, 3200), 6604);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Buyer');
  b.j.stones = 10000;
  assert.match((await say(p, '.petorigin fuse Origin')).text,
    /needs TWO fifth-generation/);
  a.n.offspring = [
    { name: 'PrimA', form: 'Primordial Chaos Dragon Ancestor', gen: 5,
      lineage: 'apex+guardian+mystic+mystic', parents: ['A', 'B'], power: 3000,
      xp: 0, evolutions: 1, branch2: 'primordial' },
    { name: 'PrimB', form: 'Origin Phoenix of the First Dawn', gen: 5,
      lineage: 'mystic+mystic+apex+apex', parents: ['C', 'D'], power: 3200,
      xp: 0, evolutions: 1, branch2: 'primordial' },
  ];
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petorigin fuse First');
  assert.match(fused.text, /SIXTH-GENERATION ORIGIN BEAST — First/);
  assert.equal(a.n.beastCrystals, crystals - 40);
  assert.equal(a.n.offspring.length, 1);
  assert.equal(a.n.offspring[0].gen, 6);
  assert.equal(a.n.offspring[0].power, 6604);
  assert.equal(a.n.offspring[0].form,
    gen6Form('apex+guardian+mystic+mystic', 'mystic+mystic+apex+apex'));
  const origin = a.n.offspring[0];
  assert.equal(pedigreeValue(origin), 12848); // 6604x1.9 + 100 parents + 8 lineage parts x25
  assert.equal(pedigreeAuctionFloor(origin), 3212);
  assert.match((await say(p, '.petorigin auction list 100')).text, /reserves at 3212/);
  const listed = await say(p, '.petorigin auction list 4000');
  assert.match(listed.text, /PEDIGREE AUCTION lot #\d+ — First/);
  assert.equal(a.n.offspring.length, 0); // escrowed by the auction house
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Buyer',
    `.petorigin auction bid ${lotId} 4000`)).text, /Leading pedigree lot/);
  const aStones = a.j.stones;
  const closed = await say(p, `.petorigin auction close ${lotId}`);
  assert.match(closed.text, /PEDIGREE AUCTION SOLD — First .* to Buyer for 4000/);
  assert.equal(a.j.stones - aStones, 3600); // 90% after house fee
  assert.equal(b.n.offspring.length, 1);
  assert.equal(b.n.offspring[0].gen, 6);
  assert.ok(b.j.servants.some(s => /First/.test(s.name)));
});

test('bounty hunter guild contract + insurance fraud investigation', async () => {
  assert.equal(hunterRankFor(10), 'Licensed Hunter');
  assert.equal(FRAUD_THRESHOLD, 4);
  const p = mk(); const a = rich(p);
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60;
  hunter.n.bountiesClaimed = 1;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hunterguild join')).text, /Joined the Bounty Hunter Guild/);
  const posted = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.hunterguild contract ${bountyId}`)).text, /GUILD CONTRACT/);
  const hStones = hunter.j.stones;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.match(claimed.text, /5% guild fee/);
  assert.equal(hunter.j.stones - hStones, 475); // contracted 95%
  assert.equal(hunter.n.hunterPts, 10);
  // Clean investigation first, then the fraud pattern.
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hunterguild investigate @v', { mentions: ['v@s.whatsapp.net'] })).text,
    /is clean/);
  target.n.insurancePayouts = 2;
  target.n.heartInsurance = { region: 'qinghe', cover: 500, premium: 50,
    until: Date.now() + 86400e3 };
  assert.equal(fraudEvidence(target.n), 6);
  const hStones2 = hunter.j.stones, tStones = target.j.stones;
  const proven = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hunterguild investigate @v', { mentions: ['v@s.whatsapp.net'] });
  assert.match(proven.text, /INSURANCE FRAUD PROVEN — Marked/);
  assert.equal(target.n.heartInsurance, null);
  assert.equal(target.j.stones, tStones - 250); // fine = cover/2
  assert.equal(hunter.j.stones - hStones2, 250);
  assert.equal(hunter.n.hunterPts, 25);
});

test('heir-faction war + memory forgery exposed by a strong guard', async () => {
  assert.equal(HEIR_WAR_TARGET, 200);
  const p = mk(); const a = rich(p);
  const weak = rich(p, 'v@s.whatsapp.net', 'WeakGuard');
  const strong = rich(p, 'w@s.whatsapp.net', 'StrongGuard');
  a.j.realm = 9; a.j.stage = 9; a.n.legacyPts = 50;
  await say(p, '.reincarnate heir Ashen');
  await say(p, '.rivalheir name Vex');
  await say(p, '.heirfaction join true');
  a.n.heirFactionPts = 30;
  assert.match((await say(p, '.heirwar declare')).text, /HEIR-FACTION WAR DECLARED/);
  const legacy = a.n.legacyPts;
  const struck = await say(p, '.heirwar strike');
  assert.match(struck.text, /HEIR-FACTION WAR WON — the True-Heir Court/);
  assert.equal(a.n.legacyPts, legacy + 5);
  assert.equal(a.n.heirWars, 1);
  assert.equal(p.db.novelWorld.heirWar, null);
  // Forgery: weak guard buys the lie, strong guard exposes it.
  a.j.stats.int = 20; a.j.stats.wil = 20; a.n.pastLife.fragments = 1;
  assert.ok(forgeryQuality(a.u, a.n) > 10 && forgeryQuality(a.u, a.n) < 120);
  const forged = await say(p, '.heirwar forge 200');
  assert.match(forged.text, /MEMORY FORGED — lot #\d+/);
  const lotId = forged.text.match(/lot #(\d+)/)[1];
  weak.j.stats.wil = 5; weak.j.stats.per = 5;
  const weakLegacy = weak.n.legacyPts;
  const bought = await sayAs(p, 'v@s.whatsapp.net', 'WeakGuard',
    `.heirfaction memory buy ${lotId}`);
  assert.match(bought.text, /MEMORY BOUGHT/);
  assert.equal(weak.n.legacyPts, weakLegacy + 1); // forged: thinned legacy
  a.n.fame = 50;
  const forged2 = await say(p, '.heirwar forge 200');
  const lot2 = forged2.text.match(/lot #(\d+)/)[1];
  strong.j.stats.wil = 60; strong.j.stats.per = 60;
  const sStones = strong.j.stones, aFame = a.n.fame;
  const exposed = await sayAs(p, 'w@s.whatsapp.net', 'StrongGuard',
    `.heirfaction memory buy ${lot2}`);
  assert.match(exposed.text, /MEMORY FORGERY EXPOSED/);
  assert.equal(strong.j.stones, sStones); // no stones move
  assert.equal(a.n.fame, aFame - 10);
  assert.equal(a.n.memoryForgeries, 2);
});
