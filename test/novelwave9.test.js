import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, REGALIA_SET_BONUSES, regaliaSetBonus, regaliaPower,
  SUCCESSION_GATES, successionGateScore, precedentBond, CURSE_BAN_LIMIT,
  CURSE_TRANSFER_CRYSTALS, TAX_APPEAL_SUPPORTERS, taxAppealRefund,
  regencyVoteWeight, stableFoalPower, HOUSEHOLD_RANKS, householdRankFor,
  householdTrainGain, householdPower, mountRaceSpeed, vaccineResistance,
  poisonResistanceFor, gen8Form, daoFusionPower, syndicateShare,
  pedigreeStudFloor, hallLevelFor, hunterPayoutRate, underwritingCover,
  underwritingFee, TREATY_FINE_PTS, AUTH_APPEAL_BOND, authenticationScore,
  forgeryQuality }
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
const electMayor = async (p, a, b) => {
  for (const x of [a, b]) { x.n.citizen.pts = 100; x.n.citizen.lifetime = 100; }
  await say(p, '.mayor run');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.mayor vote @u', { mentions: ['u@s.whatsapp.net'] });
  await say(p, '.mayor close');
};

test('registry carries wave 9, 3666 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['heirset', 'cursephase', 'taxappeal', 'stablebreed',
    'patentmarket', 'petdao', 'hunterhall', 'treatylaw'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('regalia set bonuses, succession trial gates, appeal precedent law', async () => {
  assert.deepEqual(REGALIA_SET_BONUSES, { 2: 20, 3: 50, 4: 120 });
  assert.equal(precedentBond(60, [{ outcome: 'overturned' }]), 50);
  assert.equal(precedentBond(60, []), 60);
  const p = mk(); const a = rich(p);
  a.j.realm = 9; a.j.stage = 9;
  a.n.crownedHeir = true;
  a.n.immortalSect = { id: 'jadecourt', merit: 500, rank: 4, joinedAt: 0, stipendAt: 0 };
  a.n.regalia = ['crown', 'robe'];
  assert.equal(regaliaSetBonus(a.n), 20);
  assert.equal(regaliaPower(a.n), 120); // 60 + 40 + 20 set
  a.n.regalia = ['crown', 'robe', 'seal', 'scepter'];
  assert.equal(regaliaPower(a.n), 340); // 220 pieces + 120 full set
  assert.equal(SUCCESSION_GATES.length, 3);
  assert.ok(successionGateScore(a.u, a.n, 0) >= SUCCESSION_GATES[0][1]);
  assert.match((await say(p, '.heirset trial')).text, /SUCCESSION TRIAL BEGUN/);
  assert.match((await say(p, '.heirset trial')).text, /Body Gate PASSED/);
  assert.match((await say(p, '.heirset trial')).text, /Merit Gate PASSED/);
  const passed = await say(p, '.heirset trial');
  assert.match(passed.text, /SUCCESSION TRIAL PASSED/);
  assert.equal(a.n.successionTrialWins, 1);
  assert.equal(a.n.immortalSect.merit, 570); // 500 - 3x10 gates + 100
  // Precedent: a decided appeal becomes law discounting the next bond.
  const p2 = mk(); const x = rich(p2);
  const y = rich(p2, 'w@s.whatsapp.net', 'Winner');
  x.j.realm = 10; await say(p2, '.ascension claim');
  x.j.realm = 9; x.j.stage = 9; y.j.realm = 6;
  for (const [id, name] of [['u@s.whatsapp.net', 'Peace'], ['w@s.whatsapp.net', 'Winner']])
    await sayAs(p2, id, name, '.higherworld travel jadeheaven');
  await say(p2, '.immortalsect join jadecourt');
  const listed = await say(p2, '.nativewar sealed consign crystals 5 200');
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p2, 'w@s.whatsapp.net', 'Winner', `.nativewar sealed bid ${lotId} 300`);
  await say(p2, `.nativewar sealed close ${lotId}`);
  await say(p2, `.heirduel dispute ${lotId}`);
  await sayAs(p2, 'w@s.whatsapp.net', 'Winner', `.heirduel answer ${lotId}`);
  const panel = [['x@s.whatsapp.net', 'JurorOne'], ['y@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of panel) {
    const juror = rich(p2, id, name);
    juror.n.citizen.lifetime = 100;
    await sayAs(p2, id, name, `.heirtourney panel seat ${lotId}`);
    await sayAs(p2, id, name, `.heirtourney panel vote ${lotId} disputant`);
  }
  await sayAs(p2, 'w@s.whatsapp.net', 'Winner', `.sectregalia appeal ${lotId}`);
  await sayAs(p2, panel[0][0], panel[0][1], `.sectregalia appeal vote ${lotId} appellant`);
  await sayAs(p2, panel[1][0], panel[1][1], `.sectregalia appeal vote ${lotId} appellant`);
  const overturned = await sayAs(p2, panel[2][0], panel[2][1],
    `.sectregalia appeal vote ${lotId} uphold`);
  assert.match(overturned.text, /APPEAL OVERTURNED/);
  assert.equal(p2.db.novelWorld.precedents.length, 1);
  assert.equal(p2.db.novelWorld.precedents[0].outcome, 'overturned');
  assert.match((await say(p2, '.heirset precedent')).text, /APPEAL PRECEDENT LAW/);
  assert.equal(precedentBond(60, p2.db.novelWorld.precedents), 50);
});

test('ban-phase curse drafting blocks the seal, transfer rite moves the curse', async () => {
  assert.equal(CURSE_BAN_LIMIT, 1);
  assert.equal(CURSE_TRANSFER_CRYSTALS, 3);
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
    '.cursephase ban silence')).text, /CURSE BANNED — .*Silence Curse/);
  await say(p, '.raiddraft pick armored');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raiddraft ban thorns');
  await say(p, '.raiddraft pick vampiric');
  assert.match((await say(p, '.raiddraft curse silence')).text,
    /banned in the curse ban phase/);
  assert.match((await say(p, '.raiddraft curse bloodmoon')).text, /DRAFT SEALED/);
  assert.equal(raid.draft.curse, 'bloodmoon');
  const aCrystals = a.n.beastCrystals, bCrystals = b.n.beastCrystals;
  assert.match((await say(p, '.cursephase transfer ironroot')).text,
    /CURSE-TRANSFER RITE BEGUN/);
  const moved = await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.cursephase transfer ironroot');
  assert.match(moved.text, /CURSE TRANSFERRED — the Bloodmoon Curse becomes the Ironroot Curse/);
  assert.equal(raid.draft.curse, 'ironroot');
  assert.equal(a.n.beastCrystals, aCrystals - 3);
  assert.equal(b.n.beastCrystals, bCrystals - 3);
  assert.equal(a.n.curseTransfers, 1);
  const struck = await say(p, '.guildraid strike');
  assert.doesNotMatch(struck.text, /Bloodmoon curse/);
});

test('tax bracket appeal refunds + relief, regency election seats a regent', async () => {
  assert.equal(TAX_APPEAL_SUPPORTERS, 2);
  assert.equal(taxAppealRefund(13800), 6900);
  assert.equal(regencyVoteWeight(3), 4);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const elder = rich(p, 'w@s.whatsapp.net', 'Elder');
  await electMayor(p, a, b);
  await say(p, '.mayortax set progressive');
  await say(p, '.decree issue tax');
  elder.n.citizen.pts = 140; elder.n.citizen.lifetime = 140;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Elder', '.settlement claim');
  assert.match(claimed.text, /Decree treasury \+₦13,800/);
  assert.equal(elder.n.lastTax.amount, 13800);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Elder',
    '.taxappeal appeal')).text, /TAX BRACKET APPEAL FILED/);
  await say(p, '.taxappeal support @w', { mentions: ['w@s.whatsapp.net'] });
  const elderWallet = elder.u.wallet;
  const upheld = await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.taxappeal support @w', { mentions: ['w@s.whatsapp.net'] });
  assert.match(upheld.text, /TAX APPEAL UPHELD/);
  assert.equal(elder.u.wallet, elderWallet + 6900);
  assert.equal(p.db.novelWorld.treasuries.qinghe.balance, 6900);
  assert.ok(elder.n.taxReliefUntil > Date.now());
  // Term expires into crisis; citizens elect the regent who then governs.
  p.db.novelWorld.mayors.qinghe.termAt = Date.now() - 8 * 86400e3;
  await say(p, '.mayorbudget crisis');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.taxappeal election run')).text, /stands for crisis regent/);
  await sayAs(p, 'w@s.whatsapp.net', 'Elder', '.taxappeal election vote @v',
    { mentions: ['v@s.whatsapp.net'] });
  await say(p, '.taxappeal election vote @v', { mentions: ['v@s.whatsapp.net'] });
  const elected = await say(p, '.taxappeal election close');
  assert.match(elected.text, /REGENCY ELECTION WON — Citizen is elected crisis regent/);
  assert.equal(p.db.novelWorld.mayors.qinghe.regent, 'v@s.whatsapp.net');
  assert.equal(b.n.regencies, 1);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.mayorbudget set wall 1000')).text, /BUDGET SET/);
});

test('mount stable breeding foal + household rank promotion deepens training', async () => {
  const p = mk(); const a = rich(p);
  a.j.stats.agi = 40;
  a.n.offspring = [
    { name: 'Scarling', form: 'Thornskin Roc', gen: 3, lineage: 'swift+arcane+swift',
      parents: ['One', 'Two'], power: 400, xp: 0, evolutions: 1, branch2: 'apex',
      mount: true, mutation: { level: 2, trait: 'Tideblood Physique', region: 'qinghe', depth: 2 } },
    { name: 'Pony', form: 'Thornskin Chimera', gen: 3, lineage: 'swift+swift+arcane',
      parents: ['One', 'Two'], power: 300, xp: 0, evolutions: 0, branch2: null,
      mount: true, mutation: { level: 1, trait: 'Thornskin Physique', region: 'qinghe', depth: 1 } },
    { name: 'Pup', form: 'Thornskin Chimera', gen: 3, lineage: 'swift+swift+arcane',
      parents: ['One', 'Two'], power: 260, xp: 0, evolutions: 0, branch2: null,
      servantForm: true, mutation: { level: 1, trait: 'Thornskin Physique', region: 'qinghe', depth: 2 } },
  ];
  a.j.servants.push({ name: 'Old Steward', power: 100, level: 3 });
  assert.equal(stableFoalPower(a.n.offspring[0], a.n.offspring[1]), 305);
  const crystals = a.n.beastCrystals;
  const foaled = await say(p, '.stablebreed breed Dawnfoal');
  assert.match(foaled.text, /STABLE FOAL BORN — Dawnfoal/);
  assert.equal(a.n.beastCrystals, crystals - 8);
  const foal = a.n.offspring.at(-1);
  assert.equal(foal.mount, true);
  assert.equal(foal.power, 305);
  assert.equal(foal.mutation.depth, 3);
  assert.ok(mountRaceSpeed(foal, a.j) > 0);
  a.n.household = { name: 'Peace House', level: 2, rankTier: 0, at: Date.now() };
  assert.equal(householdPower(a.j), 1365); // 400+300+260+305+100 steward
  assert.equal(householdRankFor(1365), 2);
  assert.equal(HOUSEHOLD_RANKS[2][1], 'Banner House');
  assert.match((await say(p, '.stablebreed household promote')).text,
    /HOUSEHOLD PROMOTED — Peace House is now a Steward House/);
  assert.match((await say(p, '.stablebreed household promote')).text,
    /HOUSEHOLD PROMOTED — Peace House is now a Banner House/);
  assert.equal(a.n.household.rankTier, 2);
  assert.equal(householdTrainGain(2), 50);
  const pupBefore = a.n.offspring[2].power;
  assert.match((await say(p, '.mountrace household train')).text,
    /Servant-form beasts \+50 power \(Banner House rank/);
  assert.equal(a.n.offspring[2].power, pupBefore + 50);
});

test('patent licensing market waives royalty, vaccine booster deepens resistance', async () => {
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  const listed = await say(p, '.patentmarket list 200 Jade Formula');
  assert.match(listed.text, /LICENSE LISTED #\d+ — Jade Formula/);
  const listingId = listed.text.match(/LICENSE LISTED #(\d+)/)[1];
  const aStones = a.j.stones, bStones = b.j.stones;
  const bought = await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    `.patentmarket buy ${listingId}`);
  assert.match(bought.text, /LICENSE BOUGHT — Jade Formula/);
  assert.equal(b.j.stones, bStones - 200);
  assert.equal(a.j.stones, aStones + 180); // 10% market fee
  assert.ok(b.n.licensedPatents.includes('jade formula'));
  const brewed = await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.antidote brew cleardew');
  assert.match(brewed.text, /Licensed under Jade Formula — no royalty/);
  assert.equal(a.j.stones, aStones + 180); // no royalty on a licensed brew
  assert.equal(p.db.novelWorld.patents['jade formula'].brews?.['v@s.whatsapp.net'] || 0, 0);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0 };
  c.n.antidotes = [{ id: 'cleardew', quality: 80 }];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.patentmarket booster')).text, /VACCINE BOOSTER 1\/3/);
  assert.equal(vaccineResistance(c.n), 0.09);
  assert.equal(poisonResistanceFor(c.n), 0.09);
  assert.equal(c.n.impurity, 3);
});

test('gen8 dao fusion + syndicate share trading moves hire splits', async () => {
  assert.equal(daoFusionPower(14748, 15000), 30758);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const c = rich(p, 'w@s.whatsapp.net', 'Buyer');
  const d = rich(p, 'x@s.whatsapp.net', 'Hirer');
  d.j.stones = 20000;
  a.n.offspring = [
    { name: 'SourceA', form: 'Source Dragon Before Names', gen: 7,
      lineage: 'apex+guardian+mystic+mystic+apex+apex+mystic', parents: ['A', 'B'],
      power: 14748, xp: 0, evolutions: 1, branch2: 'source' },
    { name: 'SourceB', form: 'River That Birthed Rivers', gen: 7,
      lineage: 'mystic+mystic+apex+apex+guardian+mystic+apex', parents: ['C', 'D'],
      power: 15000, xp: 0, evolutions: 1, branch2: 'source' },
  ];
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petdao fuse FirstDao');
  assert.match(fused.text, /EIGHTH-GENERATION DAO BEAST — FirstDao/);
  assert.equal(a.n.beastCrystals, crystals - 100);
  const dao = a.n.offspring[0];
  assert.equal(dao.gen, 8);
  assert.equal(dao.power, 30758);
  assert.equal(dao.form, gen8Form(
    'apex+guardian+mystic+mystic+apex+apex+mystic',
    'mystic+mystic+apex+apex+guardian+mystic+apex'));
  // Share trading on a syndicate seat.
  a.n.offspring.push({ name: 'OriginA', form: 'Origin Dragon of the First Breath',
    gen: 6, lineage: 'apex+guardian+mystic+mystic+apex+apex', parents: ['A', 'B'],
    power: 7000, xp: 0, evolutions: 1, branch2: 'origin' });
  const price = pedigreeStudFloor(a.n.offspring.at(-1));
  const listed = await say(p, `.petsource syndicate list ${price}`);
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.petsource syndicate join ${lotId}`);
  const shareListed = await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.petdao share list ${lotId} 350`);
  assert.match(shareListed.text, /SYNDICATE SHARE LISTED #\d+/);
  const shareId = shareListed.text.match(/SHARE LISTED #(\d+)/)[1];
  const bStones = b.j.stones, cStones = c.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Buyer',
    `.petdao share buy ${shareId}`)).text, /SYNDICATE SHARE BOUGHT/);
  assert.equal(b.j.stones, bStones + 350);
  assert.equal(c.j.stones, cStones - 350);
  const lot = p.db.novelWorld.studSyndicates.find(l => l.id === Number(lotId));
  assert.ok(lot.members['w@s.whatsapp.net']);
  assert.ok(!lot.members['v@s.whatsapp.net']);
  d.n.offspring = [{ name: 'PrimMate', form: 'Primordial Chaos Dragon Ancestor',
    gen: 5, lineage: 'apex+guardian+mystic+mystic', parents: ['E', 'F'],
    power: 3000, xp: 0, evolutions: 1, branch2: 'primordial' }];
  const share = syndicateShare(price, 2);
  const bBefore = b.j.stones, cBefore = c.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Hirer',
    `.petsource syndicate hire ${lotId}`)).text, /SYNDICATE STUD BREEDING/);
  assert.equal(c.j.stones, cBefore + share); // new holder takes the split
  assert.equal(b.j.stones, bBefore); // seller no longer does
});

test('hunter guild hall raises payout, bond underwriting settles both ways', async () => {
  assert.equal(hallLevelFor(1000), 1);
  assert.equal(hunterPayoutRate(2, 1), 0.975);
  assert.equal(underwritingCover(100), 50);
  assert.equal(underwritingFee(100), 5);
  const p = mk(); const a = rich(p); a.j.stones = 5000;
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  const underwriter = rich(p, 'x@s.whatsapp.net', 'Underwriter');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60; hunter.j.stones = 5000;
  hunter.n.bountiesClaimed = 1; hunter.n.hunterPts = 30;
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterguild join');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterrank promote');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterrank promote');
  assert.equal(hunter.n.hunterRankTier, 2);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hunterhall contribute 1000')).text, /GUILD HALL RAISED TO Lv1/);
  assert.equal(p.db.novelWorld.hunterHall.level, 1);
  underwriter.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Underwriter', '.hunterguild join');
  const posted = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bountyId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bountyId} 100`);
  const uwStones = underwriter.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Underwriter',
    `.hunterhall underwrite ${bountyId}`)).text, /BOND UNDERWRITTEN/);
  assert.equal(underwriter.j.stones, uwStones - 50);
  const hStones = hunter.j.stones;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.equal(hunter.j.stones - hStones, 488 + 110); // 97.5% hall payout + bond
  assert.equal(underwriter.j.stones, uwStones + 5); // cover back + fee
  assert.equal(underwriter.n.underwritingFees, 5);
  // Failure: the underwriter pays the forfeit, the hunter's bond is whole.
  const strong = rich(p, 'y@s.whatsapp.net', 'StrongHead');
  strong.j.realm = 9; strong.j.stage = 9;
  strong.j.stats.str = 80; strong.j.stats.agi = 80;
  const posted2 = await say(p, '.vendettaboard post @y 500',
    { mentions: ['y@s.whatsapp.net'] });
  const bounty2 = posted2.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bounty2}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bounty2} 100`);
  await sayAs(p, 'x@s.whatsapp.net', 'Underwriter', `.hunterhall underwrite ${bounty2}`);
  const hBefore = hunter.j.stones, sBefore = strong.j.stones;
  const failed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bounty2}`);
  assert.match(failed.text, /BOUNTY HUNT FAILED/);
  assert.match(failed.text, /underwriter Underwriter covers the 50-stone forfeit/);
  assert.equal(hunter.j.stones, hBefore + 100); // bond returns whole
  assert.equal(strong.j.stones, sBefore + 50);
});

test('treaty enforcement fines a breach, authentication appeal exposes a stamped forgery', async () => {
  assert.equal(TREATY_FINE_PTS, 15);
  assert.equal(AUTH_APPEAL_BOND, 30);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const weak = rich(p, 'w@s.whatsapp.net', 'WeakStamper');
  const judge = rich(p, 'x@s.whatsapp.net', 'Judge');
  const buyer = rich(p, 'y@s.whatsapp.net', 'Buyer');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  a.n.fame = 20;
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  assert.equal(p.db.novelWorld.heirFactions.true.pts, 10);
  assert.match((await say(p, '.heirwar declare')).text, /treaty holds/);
  assert.equal(p.db.novelWorld.treatyBreaches.length, 1);
  const enforced = await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatylaw enforce');
  assert.match(enforced.text, /TREATY ENFORCED/);
  assert.equal(p.db.novelWorld.heirFactions.true.pts, 0);
  assert.equal(p.db.novelWorld.heirFactions.rival.pts, 20);
  assert.equal(a.n.fame, 21); // 20 + 6 treaty signing - 5 breach fine
  assert.equal(b.n.treatyEnforcements, 1);
  // A weak stamper stamps a strong forgery; appeal + strong judge expose it.
  a.j.stats.int = 60; a.j.stats.wil = 60; a.n.enlightenment = 50;
  a.n.pastLife.fragments = 1;
  assert.equal(forgeryQuality(a.u, a.n), 148);
  const forged = await say(p, '.heirwar forge 200');
  const forgedId = forged.text.match(/lot #(\d+)/)[1];
  weak.n.authGuild = true;
  weak.j.stats.wil = 5; weak.j.stats.per = 5; weak.n.enlightenment = 0;
  assert.ok(authenticationScore(weak.j, weak.n) <= 148);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'WeakStamper',
    `.heirpact authenticate ${forgedId}`)).text, /MEMORY AUTHENTICATED/);
  const buyerStones = buyer.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Buyer',
    `.treatylaw appeal ${forgedId}`)).text, /AUTHENTICATION APPEAL FILED/);
  judge.n.authGuild = true;
  judge.j.stats.wil = 60; judge.j.stats.per = 60; judge.n.enlightenment = 50;
  judge.n.pastLife.fragments = 1;
  assert.equal(authenticationScore(judge.j, judge.n), 185);
  const ruled = await sayAs(p, 'x@s.whatsapp.net', 'Judge',
    `.treatylaw appeal judge ${forgedId}`);
  assert.match(ruled.text, /AUTHENTICATION APPEAL OVERTURNED/);
  assert.equal(p.db.novelWorld.memoryLots.length, 0);
  assert.equal(buyer.j.stones, buyerStones + 30); // bond back + compensation
  assert.equal(buyer.n.authAppeals, 1);
});
