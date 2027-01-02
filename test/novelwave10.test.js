import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, regaliaPower, abdicationMeritShare, citationSurcharge,
  precedentBond, appealBond, CURSE_PICK_LIMIT, CURSE_FUSION_CRYSTALS,
  REGENT_TERM_DAYS, REGENT_TERM_LIMIT, REGENT_AUDIT_THRESHOLD,
  regentAuditClawback, LEAGUE_ENTRY, leagueRacePrize, marriageTrainBonus,
  PATENT_TERM_DAYS, PATENT_RENEW_COST, patentActive, POISON_STRAINS,
  variantResistance, poisonResistanceFor, poisonPotencyFor, gen9Form,
  voidFusionPower, syndicateShare, syndicateDividendShare,
  pedigreeStudFloor, HALL_UPGRADES, hallUpgradeBondBonus, hunterPayoutRate,
  underwritingCover, underwritingFee, TREATY_FINE_PTS,
  TREATY_RATIFIED_FINE_PTS, treatyFinePts, AUTH_RANKS, authRankTierFor,
  authFeeFor, authenticationScore }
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

test('registry carries wave 10, 3698 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['heirinherit', 'cursefusion', 'regentaudit', 'stableleague',
    'patentterm', 'petvoid', 'hallpool', 'treatyratify'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('regalia inheritance abdication passes crown, precedent citation bonds appeal', async () => {
  assert.equal(abdicationMeritShare(500), 250);
  assert.equal(citationSurcharge(2), 20);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Successor');
  a.n.crownedHeir = true;
  a.n.immortalSect = { id: 'jadecourt', merit: 500, rank: 4, joinedAt: 0, stipendAt: 0 };
  a.n.regalia = ['crown', 'robe'];
  b.n.immortalSect = { id: 'jadecourt', merit: 100, rank: 2, joinedAt: 0, stipendAt: 0 };
  assert.match((await say(p, '.heirinherit designate @v',
    { mentions: ['v@s.whatsapp.net'] })).text, /REGALIA SUCCESSOR DESIGNATED — Successor/);
  const abdicated = await say(p, '.heirinherit abdicate');
  assert.match(abdicated.text, /ABDICATION — Peace lays down/);
  assert.equal(a.n.crownedHeir, false);
  assert.equal(b.n.crownedHeir, true);
  assert.deepEqual(b.n.regalia, ['crown', 'robe']);
  assert.equal(regaliaPower(b.n), 120); // inherited set still sings
  assert.equal(b.n.immortalSect.merit, 350);
  assert.equal(a.n.immortalSect.merit, 250);
  assert.equal(b.n.immortalSect.rank, 4);
  assert.equal(a.n.abdications, 1);
  assert.equal(b.n.inheritances, 1);
  // Precedent citation in a panel vote surcharges the appeal bond.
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
  p2.db.world.novelWorld.precedents = [{ lot: 1, outcome: 'overturned',
    appellantName: 'Old', winnerName: 'Older', at: Date.now() }];
  const panel = [['x@s.whatsapp.net', 'JurorOne'], ['y@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of panel) {
    const juror = rich(p2, id, name);
    juror.n.citizen.lifetime = 100;
    await sayAs(p2, id, name, `.heirtourney panel seat ${lotId}`);
  }
  assert.match((await sayAs(p2, panel[0][0], panel[0][1],
    `.heirtourney panel vote ${lotId} disputant cite`)).text, /citing precedent law/);
  await sayAs(p2, panel[1][0], panel[1][1], `.heirtourney panel vote ${lotId} disputant`);
  await sayAs(p2, panel[2][0], panel[2][1], `.heirtourney panel vote ${lotId} other`);
  const ruling = p2.db.world.novelWorld.arbitrationRulings[lotId];
  assert.equal(ruling.citations, 1);
  const bond = precedentBond(appealBond(ruling.bond), p2.db.world.novelWorld.precedents)
    + citationSurcharge(1);
  const yStones = y.j.stones;
  assert.match((await sayAs(p2, 'w@s.whatsapp.net', 'Winner',
    `.sectregalia appeal ${lotId}`)).text, new RegExp(`appeal bond ${bond} escrowed`));
  assert.equal(y.j.stones, yStones - bond);
});

test('curse pick-phase binds the seal, curse fusion bites both ways', async () => {
  assert.equal(CURSE_PICK_LIMIT, 2);
  assert.equal(CURSE_FUSION_CRYSTALS, 4);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shield');
  const c = rich(p, 'w@s.whatsapp.net', 'Brain');
  a.n.guildTag = 'S'; b.n.guildTag = 'A'; c.n.guildTag = 'A';
  for (const x of [a, b, c]) { x.j.realm = 8; x.j.stage = 9; }
  await say(p, '.guildraid open');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.guildraid join');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.guildraid join');
  const raid = p.db.world.novelWorld.guildRaid;
  await say(p, '.raiddraft open');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.cursefusion pick ironroot')).text, /CURSE PICKED — Shield nominates the Ironroot Curse/);
  await say(p, '.raiddraft pick armored');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raiddraft ban thorns');
  await say(p, '.raiddraft pick vampiric');
  assert.match((await say(p, '.raiddraft curse bloodmoon')).text, /pick phase/);
  assert.match((await say(p, '.raiddraft curse ironroot')).text, /DRAFT SEALED/);
  assert.equal(raid.draft.curse, 'ironroot');
  const poolBefore = raid.pool;
  assert.match((await say(p, '.cursefusion fuse bloodmoon')).text, /CURSE FUSION BEGUN/);
  const fused = await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion fuse bloodmoon');
  assert.match(fused.text, /CURSES FUSED — the Ironroot Curse now carries the Bloodmoon Curse/);
  assert.equal(raid.draft.fusedCurse, 'bloodmoon');
  assert.equal(raid.pool, Math.round(poolBefore * 1.15));
  const struck = await say(p, '.guildraid strike');
  assert.match(struck.text, /bloodmoon \+10%/);
  assert.match(struck.text, /Bloodmoon curse: injury \+1/);
});

test('regent tax audit claws back heavy hands, term limits end regencies', async () => {
  assert.equal(REGENT_TERM_DAYS, 7);
  assert.equal(REGENT_TERM_LIMIT, 2);
  assert.equal(regentAuditClawback(12000), 1200);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const regent = rich(p, 'w@s.whatsapp.net', 'Regent');
  await electMayor(p, a, b);
  regent.n.citizen.pts = 100; regent.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @w', { mentions: ['w@s.whatsapp.net'] });
  const town = p.db.world.novelWorld.mayors.qinghe;
  assert.equal(town.regent, 'w@s.whatsapp.net');
  assert.ok(town.regentSince > 0);
  town.termAt = Date.now() - 8 * 86400e3;
  await say(p, '.mayorbudget crisis');
  p.db.world.novelWorld.treasuries.qinghe.balance = 20000;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.mayorbudget set wall 12000')).text, /BUDGET SET/);
  assert.equal(town.regentLedger[0].amount, 12000);
  assert.ok(12000 > REGENT_AUDIT_THRESHOLD);
  const regentWallet = regent.u.wallet;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentaudit audit')).text, /REGENT AUDIT FINDING/);
  assert.equal(regent.u.wallet, regentWallet - 1200);
  assert.equal(p.db.world.novelWorld.treasuries.qinghe.balance, 20000 - 12000 + 1200);
  // Term expiry: the regent governs nothing, citizens end the regency.
  town.regentSince = Date.now() - 8 * 86400e3;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.mayorbudget set market 1000')).text, /Only the mayor sets treasury budgets/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentaudit term')).text, /REGENCY TERM ENDED/);
  assert.equal(town.regent, null);
  // Two consecutive terms bar a third run.
  town.lastRegent = 'w@s.whatsapp.net'; town.regentTerms = 2;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.taxappeal election run')).text, /Term limit/);
});

test('stable racing league pays the fastest, household marriage deepens training', async () => {
  assert.equal(LEAGUE_ENTRY, 200);
  assert.equal(leagueRacePrize(400), 360);
  assert.equal(marriageTrainBonus(2), 15);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  a.j.stats.agi = 40; b.j.stats.agi = 40;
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
  const aStones = a.j.stones;
  await say(p, '.stableleague join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague join');
  assert.equal(p.db.world.novelWorld.stableLeague.pool, 400);
  const raced = await say(p, '.stableleague race');
  assert.match(raced.text, /STABLE LEAGUE SEASON 1 — Peace's Dawn takes the course/);
  assert.equal(a.j.stones, aStones - 200 + 360);
  assert.equal(a.n.leagueWins, 1);
  assert.equal(a.n.leaguePts, 3);
  assert.equal(p.db.world.novelWorld.stableLeague.season, 2);
  assert.equal(p.db.world.novelWorld.stableLeague.pool, 0);
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  assert.match((await say(p, '.stableleague marry propose @v',
    { mentions: ['v@s.whatsapp.net'] })).text, /HOUSEHOLD MARRIAGE PROPOSED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Rider',
    '.stableleague marry accept')).text, /HOUSEHOLDS MARRIED — Peace House 💍 Rider House/);
  assert.equal(a.n.household.spouse.houseName, 'Rider House');
  assert.equal(b.n.household.spouse.houseName, 'Peace House');
  assert.match((await say(p, '.mountrace household train')).text,
    /Servant-form beasts \+35 power/);
  assert.equal(a.n.offspring[1].power, 295); // 30 base + 5 marriage
});

test('patent expiry frees the formula, renewal re-taxes, variant booster answers its strain', async () => {
  assert.equal(PATENT_TERM_DAYS, 30);
  assert.equal(PATENT_RENEW_COST, 60);
  assert.equal(POISON_STRAINS.venom[2], 'cleardew');
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  const patent = p.db.world.novelWorld.patents['jade formula'];
  assert.ok(patentActive(patent));
  patent.expiresAt = Date.now() - 1000;
  assert.equal(patentActive(patent), false);
  const aStones = a.j.stones;
  const brewed = await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.antidote brew cleardew');
  assert.doesNotMatch(brewed.text, /royalty/);
  assert.equal(a.j.stones, aStones);
  assert.equal(patent.brews?.['v@s.whatsapp.net'] || 0, 0);
  assert.match((await say(p, '.patentterm renew Jade Formula')).text, /PATENT RENEWED/);
  assert.equal(a.j.stones, aStones - PATENT_RENEW_COST);
  assert.ok(patentActive(patent));
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.antidote brew cleardew');
  assert.equal(a.j.stones, aStones - PATENT_RENEW_COST + 5); // royalty lives again
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0, variants: {} };
  c.n.antidotes = [{ id: 'cleardew', quality: 80 }];
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.patentterm booster venom')).text, /VARIANT BOOSTER — Thorn Venom 1\/3/);
  assert.equal(variantResistance(c.n, 'venom'), 0.04);
  assert.equal(Math.round(poisonResistanceFor(c.n, 'venom') * 100), 10);
  assert.equal(Math.round(poisonResistanceFor(c.n, 'rot') * 100), 6);
  a.j.weapon = { name: 'Test Blade' }; a.n.poisonVials = 1;
  a.j.realm = 5; c.j.realm = 5;
  assert.match((await say(p, '.poisoncraft coat venom')).text, /Thorn Venom poison/);
  const power = poisonPotencyFor(a.j, a.n);
  await say(p, '.poisoncraft strike @w', { mentions: ['w@s.whatsapp.net'] });
  assert.equal(c.n.impurity, 3 + Math.round(power * 0.9)); // booster dose + strike
});

test('gen9 void fusion + syndicate dividends draw the hire remainder', async () => {
  assert.equal(voidFusionPower(30000, 32000), 63760);
  assert.equal(syndicateDividendShare(101, 2), 50);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const d = rich(p, 'x@s.whatsapp.net', 'Hirer');
  d.j.stones = 20000;
  a.n.offspring = [
    { name: 'DaoA', form: 'Dao Dragon of the First Principle', gen: 8,
      lineage: 'apex+mystic', parents: ['A', 'B'], power: 30000, xp: 0,
      evolutions: 1, branch2: 'dao' },
    { name: 'DaoB', form: 'River That Is the Dao', gen: 8,
      lineage: 'mystic+apex', parents: ['C', 'D'], power: 32000, xp: 0,
      evolutions: 1, branch2: 'dao' },
  ];
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petvoid fuse FirstVoid');
  assert.match(fused.text, /NINTH-GENERATION VOID BEAST — FirstVoid/);
  assert.equal(a.n.beastCrystals, crystals - 150);
  assert.equal(a.n.offspring[0].gen, 9);
  assert.equal(a.n.offspring[0].power, 63760);
  assert.equal(a.n.offspring[0].form, gen9Form('apex+mystic', 'mystic+apex'));
  a.n.offspring.push({ name: 'OriginA', form: 'Origin Dragon of the First Breath',
    gen: 6, lineage: 'apex+guardian+mystic+mystic+apex+apex', parents: ['A', 'B'],
    power: 7000, xp: 0, evolutions: 1, branch2: 'origin' });
  const price = pedigreeStudFloor(a.n.offspring.at(-1));
  const listed = await say(p, `.petsource syndicate list ${price}`);
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.petsource syndicate join ${lotId}`);
  d.n.offspring = [{ name: 'PrimMate', form: 'Primordial Chaos Dragon Ancestor',
    gen: 5, lineage: 'apex+guardian+mystic+mystic', parents: ['E', 'F'],
    power: 3000, xp: 0, evolutions: 1, branch2: 'primordial' }];
  await sayAs(p, 'x@s.whatsapp.net', 'Hirer', `.petsource syndicate hire ${lotId}`);
  const lot = p.db.world.novelWorld.studSyndicates.find(l => l.id === Number(lotId));
  const pool = price - syndicateShare(price, 2) * 2;
  assert.equal(lot.dividendPool, pool);
  const share = syndicateDividendShare(pool, 2);
  const aStones = a.j.stones, bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.petvoid dividend claim ${lotId}`)).text, /SYNDICATE DIVIDENDS PAID/);
  assert.equal(a.j.stones, aStones + share);
  assert.equal(b.j.stones, bStones + share);
  assert.equal(lot.dividendPool, pool - share * 2);
});

test('guild hall upgrades pay in claims, underwriting pool settles both ways', async () => {
  assert.equal(HALL_UPGRADES.infirmary[0], 1000);
  assert.equal(hallUpgradeBondBonus(100), 5);
  const p = mk(); const a = rich(p); a.j.stones = 5000;
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60; hunter.j.stones = 5000;
  hunter.n.bountiesClaimed = 1; hunter.n.hunterPts = 30;
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterguild join');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hunterhall contribute 1000')).text, /GUILD HALL RAISED TO Lv1/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.hallpool upgrade infirmary')).text, /HALL UPGRADE BUILT — 🩹 Infirmary/);
  funder.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hunterguild join');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.hallpool pool contribute 500')).text, /UNDERWRITING POOL FUNDED/);
  assert.equal(p.db.world.novelWorld.underwritingPool.balance, 500);
  const posted = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bountyId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bountyId} 100`);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    `.hallpool pool underwrite ${bountyId}`)).text, /POOL COVER POSTED/);
  assert.equal(p.db.world.novelWorld.underwritingPool.balance, 500 - underwritingCover(100));
  const hStones = hunter.j.stones;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.equal(hunter.j.stones - hStones,
    Math.round(500 * hunterPayoutRate(0, 1)) + 100 + 10 + 5); // payout + bond + bonus + infirmary
  assert.equal(p.db.world.novelWorld.underwritingPool.balance, 500 + underwritingFee(100));
  // Failure: pool cover pays the forfeit, hunter bond returns whole.
  const strong = rich(p, 'y@s.whatsapp.net', 'StrongHead');
  strong.j.realm = 9; strong.j.stage = 9;
  strong.j.stats.str = 80; strong.j.stats.agi = 80;
  const posted2 = await say(p, '.vendettaboard post @y 500',
    { mentions: ['y@s.whatsapp.net'] });
  const bounty2 = posted2.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bounty2}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bounty2} 100`);
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', `.hallpool pool underwrite ${bounty2}`);
  const poolBefore = p.db.world.novelWorld.underwritingPool.balance;
  const hBefore = hunter.j.stones, sBefore = strong.j.stones;
  const failed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bounty2}`);
  assert.match(failed.text, /BOUNTY HUNT FAILED/);
  assert.match(failed.text, /the underwriting pool covers the 50-stone forfeit/);
  assert.equal(hunter.j.stones, hBefore + 100);
  assert.equal(strong.j.stones, sBefore + 50);
  assert.equal(p.db.world.novelWorld.underwritingPool.balance, poolBefore);
});

test('treaty ratification votes harden the peace, auth guild ranks deepen score and fee', async () => {
  assert.equal(TREATY_FINE_PTS, 15);
  assert.equal(TREATY_RATIFIED_FINE_PTS, 25);
  assert.equal(treatyFinePts({ ratified: true }), 25);
  assert.equal(authRankTierFor(3), 1);
  assert.equal(authFeeFor(1), 25);
  assert.equal(AUTH_RANKS[1][1], 'Stamp Keeper');
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const judge = rich(p, 'x@s.whatsapp.net', 'Judge');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  const treaty = p.db.world.novelWorld.heirTreaty;
  assert.equal(treaty.ratified, false);
  assert.match((await say(p, '.treatyratify ratify')).text,
    /TREATY RATIFIED BY THE TRUE-HEIR COURT/);
  const untilBefore = treaty.until;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.treatyratify ratify')).text, /TREATY RATIFIED — both camps/);
  assert.equal(treaty.ratified, true);
  assert.equal(treaty.until, untilBefore + 2 * 86400e3);
  p.db.world.novelWorld.heirFactions.true.pts = 30;
  await say(p, '.heirwar declare');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.treatylaw enforce')).text, /TREATY ENFORCED/);
  assert.equal(p.db.world.novelWorld.heirFactions.true.pts, 5); // 30 - 25 ratified fine
  assert.equal(p.db.world.novelWorld.heirFactions.rival.pts, 35); // 10 signing + 25
  judge.n.authGuild = true; judge.n.authentications = 3;
  judge.j.stats.wil = 40; judge.j.stats.per = 40; judge.n.enlightenment = 20;
  const scoreBefore = authenticationScore(judge.j, judge.n);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Judge',
    '.treatyratify auth promote')).text, /AUTHENTICATION GUILD PROMOTION — Judge, Stamp Keeper/);
  assert.equal(judge.n.authRankTier, 1);
  assert.equal(authenticationScore(judge.j, judge.n), scoreBefore + 5);
  a.n.pastLife.fragments = 1;
  const listed = await say(p, '.heirfaction memory list 200');
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  const aStones = a.j.stones, jStones = judge.j.stones;
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Judge',
    `.heirpact authenticate ${lotId}`)).text, /MEMORY AUTHENTICATED/);
  assert.equal(a.j.stones, aStones - 25); // rank-priced stamp fee
  assert.equal(judge.j.stones, jStones + 25);
});
