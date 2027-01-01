import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, regaliaPower, relicAuctionNet,
  ABDICATION_REGENCY_DAYS, PRECEDENT_OVERRULE_VOTES,
  citationChainSurcharge, citablePrecedent, precedentBond, appealBond,
  citationSurcharge, CURSE_VETO_LIMIT, fusionUltimateDamage,
  ultimateDamage, REGENT_RECALL_WEIGHT, regentAuditAppealRefund,
  LEAGUE_DIVISIONS, leagueDivisionFor, leagueEntryFor, dowryTierFor,
  dowryTrainBonus, COMPULSORY_LICENSE_FEE, compulsoryLicenseNet,
  variantResistance, poisonResistanceFor, gen10Form,
  originVoidFusionPower, syndicateWeightFor, syndicateWeightedShare,
  syndicateDividendShare, pedigreeStudFloor, HALL_UPGRADE_MAX_TIER,
  hallUpgradeTier, hallTierCost, reinsurancePremium, underwritingCover,
  underwritingFee, hallUpgradeBondBonus, hunterPayoutRate,
  TREATY_SUNSET_DAYS, authTrialScoreFor, authenticationScore }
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

test('registry carries wave 11, 3675 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['regaliarelic', 'precedentchain', 'curseveto', 'regentrecall',
    'leaguedivision', 'patentcompulsory', 'petgen10', 'halltier', 'treatysunset'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('relic auction moves regalia power, abdication regent decrees for successor', async () => {
  assert.equal(relicAuctionNet(150), 135);
  assert.equal(ABDICATION_REGENCY_DAYS, 7);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Successor');
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  a.n.crownedHeir = true;
  a.n.immortalSect = { id: 'jadecourt', merit: 500, rank: 4, joinedAt: 0, stipendAt: 0 };
  a.n.regalia = ['crown', 'robe'];
  b.n.immortalSect = { id: 'jadecourt', merit: 100, rank: 2, joinedAt: 0, stipendAt: 0 };
  await say(p, '.heirinherit designate @v', { mentions: ['v@s.whatsapp.net'] });
  await say(p, '.heirinherit abdicate');
  const regency = p.db.novelWorld.sectRegencies.jadecourt;
  assert.equal(regency.regent, 'u@s.whatsapp.net');
  assert.equal(regency.heir, 'v@s.whatsapp.net');
  assert.match((await say(p, '.regaliarelic decree tribute')).text,
    /abdication regent Peace decrees for Sect Heir Successor/);
  assert.equal(a.n.immortalSect.merit, 220); // 250 kept - 30 decree
  assert.equal(p.db.novelWorld.sectDecrees.jadecourt.id, 'tribute');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Successor',
    '.regaliarelic regent dismiss')).text, /ABDICATION REGENCY DISMISSED/);
  assert.equal(p.db.novelWorld.sectRegencies.jadecourt, undefined);
  // Relic auction: listed piece leaves heir power, winner wears it.
  assert.equal(regaliaPower(b.n), 120);
  const listed = await sayAs(p, 'v@s.whatsapp.net', 'Successor',
    '.regaliarelic list robe 100');
  const lotId = listed.text.match(/AUCTION #(\d+)/)[1];
  assert.equal(regaliaPower(b.n), 60); // crown alone while robe escrows
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', `.regaliarelic bid ${lotId} 150`);
  const bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Successor',
    `.regaliarelic close ${lotId}`)).text, /RELIC SOLD — the Heir Robe passes to Collector/);
  assert.equal(b.j.stones, bStones + 135);
  assert.deepEqual(c.n.regalia, ['robe']);
  assert.equal(regaliaPower(c.n), 40);
  assert.equal(c.n.relicsWon, 1);
});

test('precedent overruling strikes law, citation chains bond appeals dearer', async () => {
  assert.equal(PRECEDENT_OVERRULE_VOTES, 2);
  assert.equal(citationChainSurcharge(3), 10);
  const p = mk(); const x = rich(p);
  const y = rich(p, 'w@s.whatsapp.net', 'Winner');
  x.j.realm = 10; await say(p, '.ascension claim');
  x.j.realm = 9; x.j.stage = 9; y.j.realm = 6;
  for (const [id, name] of [['u@s.whatsapp.net', 'Peace'], ['w@s.whatsapp.net', 'Winner']])
    await sayAs(p, id, name, '.higherworld travel jadeheaven');
  await say(p, '.immortalsect join jadecourt');
  const listed = await say(p, '.nativewar sealed consign crystals 5 200');
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.nativewar sealed bid ${lotId} 300`);
  await say(p, `.nativewar sealed close ${lotId}`);
  await say(p, `.heirduel dispute ${lotId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Winner', `.heirduel answer ${lotId}`);
  p.db.novelWorld.precedents = [{ lot: 1, outcome: 'overturned', chain: 2,
    citations: 0, appellantName: 'Old', winnerName: 'Older', at: Date.now() }];
  const panel = [['x@s.whatsapp.net', 'JurorOne'], ['y@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of panel) {
    const juror = rich(p, id, name);
    juror.n.citizen.lifetime = 100;
    await sayAs(p, id, name, `.heirtourney panel seat ${lotId}`);
  }
  await sayAs(p, panel[0][0], panel[0][1],
    `.heirtourney panel vote ${lotId} disputant cite`);
  await sayAs(p, panel[1][0], panel[1][1], `.heirtourney panel vote ${lotId} disputant`);
  await sayAs(p, panel[2][0], panel[2][1], `.heirtourney panel vote ${lotId} other`);
  const ruling = p.db.novelWorld.arbitrationRulings[lotId];
  assert.equal(ruling.citationChain, 3); // chain 2 precedent + this ruling
  assert.equal(p.db.novelWorld.precedents[0].citations, 1);
  const bond = precedentBond(appealBond(ruling.bond), p.db.novelWorld.precedents)
    + citationSurcharge(1) + citationChainSurcharge(3);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Winner',
    `.sectregalia appeal ${lotId}`)).text, new RegExp(`appeal bond ${bond} escrowed`));
  // Overruling: two eligible voices strike the precedent from the law.
  assert.ok(citablePrecedent(p.db.novelWorld.precedents));
  assert.match((await sayAs(p, panel[0][0], panel[0][1],
    '.precedentchain overrule 1')).text, /OVERRULING VOICE/);
  assert.match((await sayAs(p, panel[1][0], panel[1][1],
    '.precedentchain overrule 1')).text, /PRECEDENT OVERRULED/);
  assert.equal(p.db.novelWorld.precedents[0].overruled, true);
  assert.equal(citablePrecedent(p.db.novelWorld.precedents), null);
  assert.equal(precedentBond(100, p.db.novelWorld.precedents), 100); // no discount
});

test('curse veto strikes the pick and seal, fusion ultimate spends the fused curse', async () => {
  assert.equal(CURSE_VETO_LIMIT, 1);
  assert.equal(fusionUltimateDamage(ultimateDamage(3, 6)), 2125);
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
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain',
    '.curseveto veto ironroot')).text, /CURSE VETOED — Brain strikes the Ironroot Curse/);
  assert.equal(raid.cursePicks['v@s.whatsapp.net'], undefined); // pick fell
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion pick bloodmoon');
  await say(p, '.raiddraft pick armored');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.raiddraft ban thorns');
  await say(p, '.raiddraft pick vampiric');
  assert.match((await say(p, '.raiddraft curse ironroot')).text, /vetoed/);
  assert.match((await say(p, '.raiddraft curse bloodmoon')).text, /DRAFT SEALED/);
  await say(p, '.cursefusion fuse silence');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.cursefusion fuse silence');
  assert.equal(raid.draft.fusedCurse, 'silence');
  raid.roles = { 'u@s.whatsapp.net': 'vanguard', 'v@s.whatsapp.net': 'support' };
  raid.ultCharge = 6;
  const hpBefore = raid.hp;
  const ult = await say(p, '.raiddraft ultimate');
  assert.match(ult.text, /FUSION ULTIMATE — Bulwark Slam/);
  assert.match(ult.text, /2125 damage/);
  assert.equal(raid.hp, hpBefore - 2125);
  assert.equal(raid.draft.fusedCurse, null); // spent whole
  assert.equal(a.n.fusionUltimates, 1);
});

test('regent audit appeal refunds half, recall election removes the regent', async () => {
  assert.equal(REGENT_RECALL_WEIGHT, 3);
  assert.equal(regentAuditAppealRefund(1200), 600);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const regent = rich(p, 'w@s.whatsapp.net', 'Regent');
  await electMayor(p, a, b);
  regent.n.citizen.pts = 100; regent.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @w', { mentions: ['w@s.whatsapp.net'] });
  const town = p.db.novelWorld.mayors.qinghe;
  town.termAt = Date.now() - 8 * 86400e3;
  await say(p, '.mayorbudget crisis');
  p.db.novelWorld.treasuries.qinghe.balance = 20000;
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.mayorbudget set wall 12000');
  const regentWallet = regent.u.wallet;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentaudit audit');
  assert.equal(regent.u.wallet, regentWallet - 1200);
  assert.equal(town.lastRegentAudit.clawback, 1200);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.regentrecall appeal')).text, /AUDIT APPEAL FILED/);
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentrecall support');
  assert.match((await say(p, '.regentrecall support')).text, /AUDIT APPEAL UPHELD/);
  assert.equal(regent.u.wallet, regentWallet - 600); // half refunded
  assert.equal(p.db.novelWorld.treasuries.qinghe.balance, 20000 - 12000 + 1200 - 600);
  assert.equal(town.lastRegentAudit, null);
  // Recall: Resident-weighted votes (2 + 2) clear the threshold of 3.
  a.n.citizen.lifetime = 20; b.n.citizen.lifetime = 20;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.regentrecall recall')).text, /RECALL VOTE/);
  assert.equal(town.regent, 'w@s.whatsapp.net');
  assert.match((await say(p, '.regentrecall recall')).text, /REGENT RECALLED/);
  assert.equal(town.regent, null);
});

test('league divisions price entry, marriage dowry deepens household training', async () => {
  assert.equal(LEAGUE_DIVISIONS[2][1], 'Gold Division');
  assert.equal(leagueDivisionFor(12), 2);
  assert.equal(leagueEntryFor(12), 450);
  assert.equal(leagueEntryFor(0), 200);
  assert.equal(dowryTierFor(1000), 2);
  assert.equal(dowryTrainBonus(1000), 10);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  a.j.stats.agi = 40; b.j.stats.agi = 40;
  a.n.leaguePts = 12;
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
  assert.match((await say(p, '.stableleague join')).text, /Gold Division/);
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague join');
  assert.equal(p.db.novelWorld.stableLeague.pool, 650); // 450 + 200
  const raced = await say(p, '.stableleague race');
  assert.match(raced.text, /STABLE LEAGUE SEASON 1 — Peace's Dawn/);
  assert.equal(a.j.stones, aStones - 450 + 585); // 90% of 650
  assert.equal(a.n.leaguePts, 15);
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  await say(p, '.stableleague marry propose @v', { mentions: ['v@s.whatsapp.net'] });
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague marry accept');
  const bStones = b.j.stones; a.j.stones += 2000;
  assert.match((await say(p, '.leaguedivision dowry 1000')).text,
    /MARRIAGE DOWRY PAID — Peace House settles 1000 stones on Rider House/);
  assert.equal(b.j.stones, bStones + 1000);
  assert.match((await say(p, '.mountrace household train')).text,
    /Servant-form beasts \+45 power/); // 30 base + 5 marriage + 10 dowry
  assert.equal(a.n.offspring[1].power, 305);
});

test('compulsory license waives royalty and evidence, completed variant cross-resists', async () => {
  assert.equal(COMPULSORY_LICENSE_FEE, 120);
  assert.equal(compulsoryLicenseNet(120), 108);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  const patent = p.db.novelWorld.patents['jade formula'];
  const aStones = a.j.stones, bStones = b.j.stones;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Brewer',
    '.patentcompulsory license Jade Formula')).text, /COMPULSORY LICENSE GRANTED/);
  assert.equal(b.j.stones, bStones - 120);
  assert.equal(a.j.stones, aStones + 108);
  const brewed = await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.antidote brew cleardew');
  assert.match(brewed.text, /Licensed under Jade Formula — no royalty/);
  assert.equal(a.j.stones, aStones + 108);
  assert.equal(patent.brews?.['v@s.whatsapp.net'] || 0, 0);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0, variants: { venom: 3 } };
  assert.equal(Math.round(variantResistance(c.n, 'venom') * 100), 12);
  assert.equal(Math.round(variantResistance(c.n, 'rot') * 100), 2); // cross
  assert.equal(Math.round(poisonResistanceFor(c.n, 'rot') * 100), 8); // 6 + 2
});

test('gen10 origin-void fusion, dividend reinvestment weights hire splits', async () => {
  assert.equal(originVoidFusionPower(60000, 7000), 71000);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const d = rich(p, 'x@s.whatsapp.net', 'Hirer');
  d.j.stones = 20000;
  a.n.offspring = [{ name: 'OriginA', form: 'Origin Dragon of the First Breath',
    gen: 6, lineage: 'apex+guardian+mystic+mystic+apex+apex', parents: ['A', 'B'],
    power: 7000, xp: 0, evolutions: 1, branch2: 'origin' }];
  const price = pedigreeStudFloor(a.n.offspring[0]);
  const listed = await say(p, `.petsource syndicate list ${price}`);
  const lotId = listed.text.match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.petsource syndicate join ${lotId}`);
  d.n.offspring = [{ name: 'PrimMate', form: 'Primordial Chaos Dragon Ancestor',
    gen: 5, lineage: 'apex+guardian+mystic+mystic', parents: ['E', 'F'],
    power: 3000, xp: 0, evolutions: 1, branch2: 'primordial' }];
  await sayAs(p, 'x@s.whatsapp.net', 'Hirer', `.petsource syndicate hire ${lotId}`);
  const lot = p.db.novelWorld.studSyndicates.find(l => l.id === Number(lotId));
  const share = syndicateDividendShare(lot.dividendPool, 2);
  assert.ok(share >= 100, `dividend share ${share} weights a reinvestment`);
  const poolBefore = lot.dividendPool;
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.petgen10 reinvest ${lotId}`)).text, /DIVIDEND REINVESTED/);
  assert.equal(lot.dividendPool, poolBefore - share);
  assert.equal(syndicateWeightFor(lot, 'v@s.whatsapp.net'), 2);
  assert.equal(syndicateWeightFor(lot, 'u@s.whatsapp.net'), 1);
  const members = Object.keys(lot.members);
  const bShare = syndicateWeightedShare(price, lot, 'v@s.whatsapp.net', members);
  const bStones = b.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Hirer', `.petsource syndicate hire ${lotId}`);
  assert.equal(b.j.stones, bStones + bShare); // weighted split pays double
  // Gen10: void + origin close the circle.
  a.n.offspring.push(
    { name: 'VoidA', form: 'Void Dragon Before the First Principle', gen: 9,
      lineage: 'apex+mystic', parents: ['A', 'B'], power: 60000, xp: 0,
      evolutions: 1, branch2: 'void' },
    { name: 'OriginB', form: 'First Phoenix, Ash of Creation', gen: 6,
      lineage: 'mystic+apex', parents: ['C', 'D'], power: 7000, xp: 0,
      evolutions: 1, branch2: 'origin' });
  const crystals = a.n.beastCrystals;
  const fused = await say(p, '.petgen10 fuse FirstCircle');
  assert.match(fused.text, /TENTH-GENERATION ORIGIN-VOID BEAST — FirstCircle/);
  assert.equal(a.n.beastCrystals, crystals - 200);
  const beast = a.n.offspring.at(-1);
  assert.equal(beast.gen, 10);
  assert.equal(beast.power, 71000);
  assert.equal(beast.form, gen10Form('apex+mystic', 'mystic+apex'));
});

test('hall tier 2 doubles infirmary, pool reinsurance backstops cover', async () => {
  assert.equal(HALL_UPGRADE_MAX_TIER, 3); // wave 12 capstones
  assert.equal(hallTierCost('infirmary', 1), 1500);
  assert.equal(reinsurancePremium(200), 20);
  const p = mk(); const a = rich(p); a.j.stones = 5000;
  const target = rich(p, 'v@s.whatsapp.net', 'Marked');
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  const reinsurer = rich(p, 'y@s.whatsapp.net', 'Reinsurer');
  target.j.realm = 6; hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60; hunter.j.stones = 10000;
  hunter.n.bountiesClaimed = 1; hunter.n.hunterPts = 30;
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterguild join');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterhall contribute 2000');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hallpool upgrade infirmary');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.halltier upgrade infirmary')).text, /HALL UPGRADE TIER 2 — 🩹 Infirmary/);
  assert.equal(hallUpgradeTier(p.db.novelWorld.hunterHall, 'infirmary'), 2);
  for (const [id, name, x] of [['x@s.whatsapp.net', 'Funder', funder],
    ['y@s.whatsapp.net', 'Reinsurer', reinsurer]]) {
    x.n.bountiesClaimed = 1;
    await sayAs(p, id, name, '.hunterguild join');
  }
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 100');
  const rStones = reinsurer.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Reinsurer',
    '.halltier reinsure 200')).text, /POOL REINSURED/);
  assert.equal(reinsurer.j.stones, rStones - 200 + 20); // cover escrow, premium paid
  assert.equal(p.db.novelWorld.underwritingPool.balance, 80);
  const posted = await say(p, '.vendettaboard post @v 500',
    { mentions: ['v@s.whatsapp.net'] });
  const bountyId = posted.text.match(/BOUNTY POSTED #(\d+)/)[1];
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterguild contract ${bountyId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hunterrank bond ${bountyId} 300`);
  // Cover 150 > pool 80: reinsurance backstops the 70 shortfall.
  assert.equal(underwritingCover(300), 150);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    `.hallpool pool underwrite ${bountyId}`)).text, /reinsurance backstops 70/);
  assert.equal(p.db.novelWorld.underwritingPool.balance, 0);
  const hStones = hunter.j.stones;
  const claimed = await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    `.vendettaboard claim ${bountyId}`);
  assert.match(claimed.text, /BOUNTY CLAIMED — Marked falls/);
  assert.equal(hunter.j.stones - hStones,
    Math.round(500 * hunterPayoutRate(0, 2)) + 300 + 30
    + hallUpgradeBondBonus(300) * 2); // payout + bond + bonus + tier-2 infirmary
  assert.equal(p.db.novelWorld.underwritingPool.balance,
    150 + underwritingFee(300) - 70); // cover + fee - reinsurer slice
  assert.equal(reinsurer.j.stones, rStones + 20); // cover whole + premium kept
  assert.equal(p.db.novelWorld.underwritingPool.reinsurance, null);
});

test('treaty sunset needs both camps when ratified, auth trial gates Seal Master', async () => {
  assert.equal(TREATY_SUNSET_DAYS, 1);
  assert.equal(authTrialScoreFor(2), 80);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const judge = rich(p, 'x@s.whatsapp.net', 'Judge');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  await say(p, '.treatyratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyratify ratify');
  const treaty = p.db.novelWorld.heirTreaty;
  assert.equal(treaty.ratified, true);
  const untilBefore = treaty.until;
  assert.match((await say(p, '.treatysunset sunset')).text, /SUNSET INVOKED/);
  assert.equal(treaty.until, untilBefore); // one camp cannot sunset ratified peace
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.treatysunset sunset')).text, /TREATY SUNSET/);
  assert.ok(treaty.until <= Date.now() + TREATY_SUNSET_DAYS * 86400e3 + 5000);
  assert.match((await say(p, '.heirwar declare')).text, /treaty holds/);
  treaty.until = Date.now() - 1000; // sunset lands
  assert.match((await say(p, '.heirwar declare')).text, /HEIR-FACTION WAR DECLARED/);
  // Auth rank trials: Seal Master is trial-gated, Stamp Keeper is not.
  hopeful.n.authGuild = true; hopeful.n.authentications = 8;
  hopeful.n.authRankTier = 1;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.treatyratify auth promote')).text, /trial-gated/);
  judge.n.authGuild = true; judge.n.authentications = 8; judge.n.authRankTier = 1;
  judge.j.stats.wil = 40; judge.j.stats.per = 40; judge.n.enlightenment = 20;
  const scoreBefore = authenticationScore(judge.j, judge.n);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Judge',
    '.treatysunset auth trial')).text, /AUTH RANK TRIAL PASSED/);
  assert.equal(authenticationScore(judge.j, judge.n), scoreBefore + 2);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Judge',
    '.treatyratify auth promote')).text, /AUTHENTICATION GUILD PROMOTION — Judge, Seal Master/);
  assert.equal(judge.n.authRankTier, 2);
});
