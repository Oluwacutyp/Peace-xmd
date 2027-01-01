import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, FORGERY_PRECEDENT_ROYALTY, counterBidAuctionNet,
  DISSENT_PRECEDENT_ROYALTY, compoundPoolClaimBonus,
  OVERRIDE_LOCK_BREAK_VOTES, comboChainCashout,
  forfeitAppealRefundFor, whistleStipendFor, whistleProtected,
  REPRIEVE_POOL_MIN, reprievePoolReturn, dowryCompoundTierInterest,
  ROYALTY_PRECEDENT_ROYALTY, poisonResistanceFor,
  reunionDividend, capstoneCount, capstoneSynergyBonus,
  capstoneSynergyRate, reinvestmentYield, treatyFinePts,
  SUNSET_PRECEDENT_BONUS_DAYS, panelRoyaltyCompound }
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

test('registry carries wave 16, 3691 commands, no alias collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['forgeryroyalty', 'dissentroyalty', 'lockbreak',
    'forfeitprecedent', 'reprievepool', 'lineageschool',
    'reuniondividend', 'resonancetier', 'sunsetprecedent'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('forgery royalty pays holder, counter-bid auction passes set', async () => {
  assert.equal(FORGERY_PRECEDENT_ROYALTY, 5);
  assert.equal(counterBidAuctionNet(660), 627);
  const p = mk(); rich(p);
  const c = rich(p, 'w@s.whatsapp.net', 'Collector');
  const d = rich(p, 'x@s.whatsapp.net', 'Bidder');
  c.n.regalia = ['crown', 'robe'];
  c.j.stones = 5000; d.j.stones = 5000;
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.relicprovenance stamp crown');
  await say(p, '.provenancetrial trial @w crown', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryappeal appeal crown');
  for (const [id, name] of [['v@s.whatsapp.net', 'Citizen'],
    ['z@s.whatsapp.net', 'Elder']]) {
    const voter = rich(p, id, name); voter.n.citizen.lifetime = 100;
  }
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forgeryappeal vote @w crown restore', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'z@s.whatsapp.net', 'Elder',
    '.forgeryappeal vote @w crown restore', { mentions: ['w@s.whatsapp.net'] });
  assert.equal(p.db.novelWorld.forgeryAppealPrecedents.length, 1);
  await say(p, '.provenancetrial trial @w robe', { mentions: ['w@s.whatsapp.net'] });
  const cBefore = c.j.stones;
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryprecedent cite');
  assert.equal(c.j.stones, cBefore - 5); // citation royalty paid
  assert.equal(p.db.novelWorld.forgeryAppealPrecedents[0].royaltyPool, 5);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.forgeryroyalty royalty')).text, /FORGERY-PRECEDENT ROYALTIES/);
  assert.equal(c.j.stones, cBefore);
  assert.equal(c.n.forgeryRoyalties, 5);
  await sayAs(p, 'w@s.whatsapp.net', 'Collector', '.forgeryappeal appeal robe');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forgeryappeal vote @w robe restore', { mentions: ['w@s.whatsapp.net'] });
  await sayAs(p, 'z@s.whatsapp.net', 'Elder',
    '.forgeryappeal vote @w robe restore', { mentions: ['w@s.whatsapp.net'] });
  const listed = await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    '.provenancetrial reserve list 500');
  const lotId = listed.text.match(/RESERVE AUCTION #(\d+)/)[1];
  await sayAs(p, 'x@s.whatsapp.net', 'Bidder',
    `.forgeryprecedent counterbid ${lotId} 660`);
  const sellerBefore = c.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Collector',
    `.forgeryroyalty auction ${lotId}`)).text, /COUNTER-BID AUCTION CLOSED/);
  assert.equal(c.j.stones, sellerBefore + 627); // seller nets 95% of 660
  assert.equal(d.j.stones, 4340); // counter-bid was the price
  assert.deepEqual(d.n.regalia, ['crown', 'robe']);
});

test('dissent royalty pays dissenter, compound pool claim pays bonus', async () => {
  assert.equal(DISSENT_PRECEDENT_ROYALTY, 5);
  assert.equal(compoundPoolClaimBonus(115), 11);
  const p = mk(); const x = rich(p);
  rich(p, 'w@s.whatsapp.net', 'Winner');
  const dissenter = rich(p, 'x@s.whatsapp.net', 'Dissenter');
  x.j.stones = 2000; dissenter.j.stones = 2000;
  p.db.novelWorld ??= {};
  const ruling = lot => ({ lot, disputant: 'u@s.whatsapp.net',
    disputantName: 'Peace', other: 'w@s.whatsapp.net', otherName: 'Winner',
    bond: 100, winner: 'w@s.whatsapp.net', winnerName: 'Winner',
    loser: 'u@s.whatsapp.net', loserName: 'Peace', citations: 0,
    citationChain: 1, dissenters: ['x@s.whatsapp.net'],
    dissent: { by: 'x@s.whatsapp.net', name: 'Dissenter', at: Date.now() },
    at: Date.now() });
  p.db.novelWorld.arbitrationRulings = { 7: ruling(7) };
  p.db.novelWorld.precedents = [{ lot: 9, outcome: 'overturned',
    appellant: 'u@s.whatsapp.net', appellantName: 'Peace',
    winnerName: 'Winner', chain: 2, citations: 0, chained: true,
    royaltyPool: 100, at: Date.now() }];
  const jurors = [['y@s.whatsapp.net', 'JurorTwo'], ['z@s.whatsapp.net', 'JurorThree']];
  for (const [id, name] of jurors) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100; jr.j.stones = 2000;
  }
  await say(p, '.dissentprecedent compound 9');
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentoverrule cite 9');
  assert.equal(p.db.novelWorld.precedents[0].royaltyPool, 115);
  const xBefore = x.j.stones;
  assert.match((await say(p, '.dissentroyalty compoundclaim 9')).text,
    /COMPOUND-POOL CLAIM/);
  assert.equal(x.j.stones, xBefore + 126); // 115 pool + 11 bonus
  assert.equal(p.db.novelWorld.precedents[0].royaltyPool, 0);
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentoverrule overrule 7');
  await sayAs(p, 'z@s.whatsapp.net', 'JurorThree', '.dissentoverrule overrule 7');
  await sayAs(p, 'x@s.whatsapp.net', 'Dissenter', '.dissentappeal appeal 7');
  await sayAs(p, 'y@s.whatsapp.net', 'JurorTwo', '.dissentappeal vote 7 restore');
  await sayAs(p, 'z@s.whatsapp.net', 'JurorThree', '.dissentappeal vote 7 restore');
  assert.equal(p.db.novelWorld.dissentAppealPrecedents.length, 1);
  p.db.novelWorld.arbitrationRulings[8] = ruling(8);
  p.db.novelWorld.arbitrationRulings[8].dissent.overruled = true;
  const dBefore = dissenter.j.stones;
  await sayAs(p, 'x@s.whatsapp.net', 'Dissenter', '.dissentprecedent cite');
  assert.equal(dissenter.j.stones, dBefore - 5);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.dissentroyalty royalty')).text, /DISSENT-PRECEDENT ROYALTIES/);
  assert.equal(dissenter.j.stones, dBefore);
  assert.equal(dissenter.n.dissentRoyalties, 5);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Dissenter',
    '.dissentappeal appeal 8')).text, /bond 30 escrowed/);
});

test('lock break restores veto law, combo chain cashes out', async () => {
  assert.equal(OVERRIDE_LOCK_BREAK_VOTES, 2);
  assert.equal(comboChainCashout(3), 75);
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
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.curseveto veto ironroot');
  await say(p, '.curseoverride override ironroot');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.curseoverride override ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.counterveto counter ironroot');
  await say(p, '.counterveto counter ironroot');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.counteroverride override ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.counteroverride override ironroot');
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.overridelock lock ironroot');
  await sayAs(p, 'w@s.whatsapp.net', 'Brain', '.overridelock lock ironroot');
  assert.deepEqual(raid.lockedCurses, ['ironroot']);
  assert.match((await say(p, '.counterveto counter ironroot')).text, /LOCKED/);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Shield',
    '.lockbreak break ironroot')).text, /LOCK-BREAK VOICE/);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain',
    '.lockbreak break ironroot')).text, /OVERRIDE LOCK BROKEN/);
  assert.deepEqual(raid.lockedCurses, []);
  await sayAs(p, 'v@s.whatsapp.net', 'Shield', '.counterveto counter ironroot');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Brain',
    '.counterveto counter ironroot')).text, /COUNTER-VETOED/);
  raid.comboChain = 3;
  const aBefore = a.j.stones;
  assert.match((await say(p, '.lockbreak cashout')).text,
    /COMBO-CHAIN CASHOUT/);
  assert.equal(a.j.stones, aBefore + 75);
  assert.equal(raid.comboChain, 0);
});

test('forfeit precedent refunds 60%, stipend tier pays deeper', async () => {
  assert.equal(forfeitAppealRefundFor(1000, true), 600);
  assert.equal(forfeitAppealRefundFor(1000, false), 500);
  assert.equal(whistleStipendFor({ whistleStipendTier: 2 }), 75);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Citizen');
  const regent = rich(p, 'w@s.whatsapp.net', 'Regent');
  regent.j.stones = 5000;
  await electMayor(p, a, b);
  regent.n.citizen.pts = 100; regent.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @w', { mentions: ['w@s.whatsapp.net'] });
  const town = p.db.novelWorld.mayors.qinghe;
  town.termAt = Date.now() - 8 * 86400e3;
  await say(p, '.mayorbudget crisis');
  p.db.novelWorld.treasuries.qinghe.balance = 20000;
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.mayorbudget set wall 9000');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentappeal ledger publish');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.removalbond whistle');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.bondforfeit protect');
  assert.equal(whistleProtected(town, 'v@s.whatsapp.net'), true);
  b.n.citizen.lifetime = 20;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.regentrecall recall');
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.regentappeal appeal');
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.removalbond bond 1000');
  b.n.citizen.lifetime = 100;
  await say(p, '.mayortax regent appoint @v', { mentions: ['v@s.whatsapp.net'] });
  await say(p, '.bondforfeit forfeit');
  const bBefore = b.j.stones;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.forfeitappeal stipend');
  assert.equal(b.j.stones, bBefore + 50);
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'Citizen',
    '.forfeitprecedent stipend tier')).text, /STIPEND TIER 2/);
  town.whistleStipendAt = 'yesterday';
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.forfeitappeal stipend');
  assert.equal(b.j.stones, bBefore + 125); // 50 + tier-2 75
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.forfeitappeal appeal');
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.forfeitappeal vote refund');
  await say(p, '.forfeitappeal vote refund');
  assert.equal(p.db.novelWorld.forfeitAppealPrecedents.length, 1);
  // A second forfeit cites the precedent for a 60% refund.
  town.lastBondForfeit = { regent: 'w@s.whatsapp.net',
    regentName: 'Regent', forfeit: 1000, appeal: null, at: Date.now() };
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Regent',
    '.forfeitprecedent cite')).text, /FORFEIT-APPEAL PRECEDENT CITED/);
  await sayAs(p, 'w@s.whatsapp.net', 'Regent', '.forfeitappeal appeal');
  const rBefore = regent.j.stones;
  await sayAs(p, 'v@s.whatsapp.net', 'Citizen', '.forfeitappeal vote refund');
  assert.match((await say(p, '.forfeitappeal vote refund')).text,
    /FORFEIT APPEAL UPHELD/);
  assert.equal(regent.j.stones, rBefore + 600);
});

test('reprieve bond pool returns +10%, dowry tier-3 releases deeper', async () => {
  assert.equal(REPRIEVE_POOL_MIN, 50);
  assert.equal(reprievePoolReturn(200), 220);
  assert.equal(dowryCompoundTierInterest(1000, Date.now() - 5 * 86400e3, 3), 104);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Rider');
  const backer = rich(p, 'x@s.whatsapp.net', 'Backer');
  a.j.stats.agi = 40; b.j.stats.agi = 40;
  a.n.leaguePts = 13; b.n.leaguePts = 10;
  a.n.offspring = [
    { name: 'Slow', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 300, xp: 0, evolutions: 0, branch2: null, mount: true },
    { name: 'Pup', form: 'Thornskin Chimera', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 260, xp: 0, evolutions: 0, branch2: null, servantForm: true },
  ];
  b.n.offspring = [
    { name: 'Dusk', form: 'Stablebred Roc', gen: 3, lineage: 'swift+arcane',
      parents: ['One', 'Two'], power: 400, xp: 0, evolutions: 0, branch2: null, mount: true },
  ];
  a.j.stones = 5000; b.j.stones = 5000; backer.j.stones = 5000;
  await say(p, '.playoffrelegation join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.playoffrelegation join');
  await say(p, '.playoffrelegation race');
  assert.equal(a.n.reprievePending, 3);
  await say(p, '.reprievebond bond 500');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Backer',
    '.reprievepool pool @u 200', { mentions: ['u@s.whatsapp.net'] })).text,
    /REPRIEVE-BOND POOL/);
  assert.equal(backer.j.stones, 4800);
  a.n.offspring[0].power = 600;
  await say(p, '.reprieve join');
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.reprieve join');
  const raced = await say(p, '.reprieve race');
  assert.match(raced.text, /Reprieve-bond pool 200 returns \+10%/);
  assert.equal(backer.j.stones, 5020); // 200 pooled, 220 back
  a.n.household = { name: 'Peace House', level: 1, rankTier: 0, at: Date.now() };
  b.n.household = { name: 'Rider House', level: 1, rankTier: 0, at: Date.now() };
  await say(p, '.stableleague marry propose @v', { mentions: ['v@s.whatsapp.net'] });
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.stableleague marry accept');
  await say(p, '.leagueplayoff dowry escrow 1000');
  await say(p, '.reprieve dowry compound');
  await say(p, '.reprievebond dowry tier');
  assert.match((await say(p, '.reprievepool dowry tier3')).text,
    /DOWRY TIER 3/);
  p.db.novelWorld.dowryEscrows['u@s.whatsapp.net'].at -= 5 * 86400e3;
  const bBefore = b.j.stones;
  await sayAs(p, 'v@s.whatsapp.net', 'Rider', '.leagueplayoff dowry release');
  assert.equal(b.j.stones, bBefore + 1104); // tier-3 compounded
});

test('royalty royalty pays holder, lineage school seats resist', async () => {
  assert.equal(ROYALTY_PRECEDENT_ROYALTY, 5);
  const p = mk(); const a = rich(p); const b = rich(p, 'v@s.whatsapp.net', 'Brewer');
  const c = rich(p, 'w@s.whatsapp.net', 'Patient');
  const d = rich(p, 'x@s.whatsapp.net', 'Student');
  a.j.stones = 5000; b.j.stones = 5000;
  a.n.poisonDuelWins = 1;
  await say(p, '.poisonpatent patent Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.patentcompulsory license Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltyaudit audit Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltysuit suit Jade Formula');
  await say(p, '.royaltyappeal appeal Jade Formula');
  for (const [id, name] of [['q@s.whatsapp.net', 'JurorTwo'],
    ['z@s.whatsapp.net', 'JurorThree']]) {
    const jr = rich(p, id, name); jr.n.citizen.lifetime = 100;
  }
  await sayAs(p, 'q@s.whatsapp.net', 'JurorTwo', '.royaltyappeal vote refund Jade Formula');
  await sayAs(p, 'z@s.whatsapp.net', 'JurorThree', '.royaltyappeal vote refund Jade Formula');
  assert.equal(p.db.novelWorld.royaltyAppealPrecedents.length, 1);
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltyaudit audit Jade Formula');
  await sayAs(p, 'v@s.whatsapp.net', 'Brewer', '.royaltysuit suit Jade Formula');
  const aBefore = a.j.stones;
  await say(p, '.royaltyprecedent cite');
  assert.equal(a.j.stones, aBefore - 5);
  assert.match((await say(p, '.lineageschool royalty')).text,
    /ROYALTY-PRECEDENT ROYALTIES/);
  assert.equal(a.j.stones, aBefore);
  assert.equal(a.n.royaltyRoyalties, 5);
  assert.match((await say(p, '.royaltyappeal appeal Jade Formula')).text,
    /bond 10 escrowed/);
  c.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 3, rot: 1 }, masters: {} };
  await sayAs(p, 'w@s.whatsapp.net', 'Patient', '.royaltysuit master venom');
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Patient',
    '.lineageschool school venom')).text, /LINEAGE SCHOOL FOUNDED/);
  d.n.vaccine = { level: 1, at: Date.now(), boosters: 0,
    variants: { venom: 1 }, masters: {} };
  const before = poisonResistanceFor(d.n, 'venom');
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Student',
    '.lineageschool school venom')).text, /SCHOOL SEAT TAKEN/);
  assert.ok(poisonResistanceFor(d.n, 'venom') >= before + 0.009);
  assert.equal(Object.keys(p.db.novelWorld.lineageSchools.venom.students).length, 2);
});

test('reunion dividend splits pool, lending-fee auction lends seat', async () => {
  assert.equal(reunionDividend(900), 90);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'Shareholder');
  const c = rich(p, 'w@s.whatsapp.net', 'Partner');
  const d = rich(p, 'x@s.whatsapp.net', 'Borrower');
  const e = rich(p, 'y@s.whatsapp.net', 'Winner');
  const f = rich(p, 'q@s.whatsapp.net', 'Hirer');
  for (const x of [a, b, c, d, e, f]) x.j.stones = 50000;
  a.n.offspring = [
    { name: 'Circle', form: 'Origin-Void Dragon of the First Nothing',
      gen: 10, lineage: 'apex+mystic', parents: ['A', 'B'], power: 20000,
      xp: 0, evolutions: 1, branch2: 'originvoid' },
  ];
  const lotId = (await say(p, '.gen10syndicate list 11000')).text
    .match(/lot #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder', `.gen10syndicate join ${lotId}`);
  await sayAs(p, 'w@s.whatsapp.net', 'Partner', `.gen10syndicate join ${lotId}`);
  const lot = p.db.novelWorld.studSyndicates.find(l => l.id === Number(lotId));
  lot.dividendPool = 900;
  const splitId = (await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.syndicatesplit split ${lotId}`)).text.match(/founds #(\d+)/)[1];
  await sayAs(p, 'v@s.whatsapp.net', 'Shareholder',
    `.splitreunion reunite ${splitId}`);
  assert.equal(lot.dividendPool, 900);
  const aBefore = a.j.stones;
  assert.match((await say(p, `.reuniondividend dividend ${lotId}`)).text,
    /REUNION DIVIDEND/);
  assert.equal(a.j.stones, aBefore + 30); // 90 across 3 seats
  assert.equal(lot.dividendPool, 810);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Partner',
    `.reuniondividend auction open ${lotId}`)).text, /LENDING-FEE AUCTION OPEN/);
  await sayAs(p, 'x@s.whatsapp.net', 'Borrower',
    `.reuniondividend auction bid ${lotId} 100`);
  await sayAs(p, 'y@s.whatsapp.net', 'Winner',
    `.reuniondividend auction bid ${lotId} 150`);
  const cBefore = c.j.stones, dBefore = d.j.stones;
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Partner',
    `.reuniondividend auction close ${lotId}`)).text,
    /LENDING-FEE AUCTION CLOSED/);
  assert.equal(c.j.stones, cBefore + 150); // winning bid = lending fee
  assert.equal(d.j.stones, dBefore + 100); // loser refunded whole
  assert.equal(lot.seatLoans['w@s.whatsapp.net'].borrower, 'y@s.whatsapp.net');
  f.n.offspring = [
    { name: 'Voidling', form: 'Void Dragon Before the First Principle',
      gen: 9, lineage: 'apex+mystic', parents: ['A', 'B'], power: 15000,
      xp: 0, evolutions: 1, branch2: 'void' },
  ];
  const cHire = c.j.stones, eBefore = e.j.stones;
  assert.match((await sayAs(p, 'q@s.whatsapp.net', 'Hirer',
    `.gen10syndicate hire ${lotId}`)).text, /GEN10 SYNDICATE BREEDING/);
  assert.equal(e.j.stones, eBefore + 2970); // 3300 split - 10% fee
  assert.equal(c.j.stones, cHire + 330);
});

test('resonance tier 2 +20%, yield compounding deepens', async () => {
  assert.equal(reinvestmentYield(250, 2, true), 53);
  assert.equal(reinvestmentYield(250, 2, false), 25);
  const p = mk(); rich(p);
  const hunter = rich(p, 'w@s.whatsapp.net', 'Hunter');
  const funder = rich(p, 'x@s.whatsapp.net', 'Funder');
  hunter.j.realm = 6; hunter.j.stage = 9;
  hunter.j.stats.str = 60; hunter.j.stats.agi = 60; hunter.j.stones = 50000;
  hunter.n.bountiesClaimed = 1; hunter.n.hunterPts = 30;
  funder.j.stones = 5000;
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterguild join');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.hunterhall contribute 10000');
  for (const facility of ['infirmary', 'trainingyard', 'vault']) {
    await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hallpool upgrade ${facility}`);
    await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.halltier upgrade ${facility}`);
    await sayAs(p, 'w@s.whatsapp.net', 'Hunter', `.hallcapstone capstone ${facility}`);
  }
  assert.equal(capstoneCount(p.db.novelWorld.hunterHall), 3);
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.capstonesynergy synergy');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.synergytier tier');
  await sayAs(p, 'w@s.whatsapp.net', 'Hunter', '.synergyresonance resonate');
  assert.equal(capstoneSynergyRate(p.db.novelWorld.hunterHall), 0.15);
  assert.match((await sayAs(p, 'w@s.whatsapp.net', 'Hunter',
    '.resonancetier tier')).text, /RESONANCE TIER 2/);
  assert.equal(capstoneSynergyRate(p.db.novelWorld.hunterHall), 0.2);
  assert.equal(capstoneSynergyBonus(p.db.novelWorld.hunterHall, 300), 60);
  funder.n.bountiesClaimed = 1;
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hunterguild join');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallpool pool contribute 1000');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallcapstone solvency file');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.synergytier reinvest');
  assert.equal(p.db.novelWorld.underwritingPool.contributors['x@s.whatsapp.net'], 1250);
  assert.match((await sayAs(p, 'x@s.whatsapp.net', 'Funder',
    '.resonancetier compound')).text, /YIELD COMPOUNDING/);
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.hallcapstone solvency file');
  await sayAs(p, 'x@s.whatsapp.net', 'Funder', '.synergytier reinvest');
  // 250 base dividend + 25 compounded yield (1 prior) folds in.
  assert.equal(p.db.novelWorld.underwritingPool.contributors['x@s.whatsapp.net'], 1525);
  assert.equal(funder.n.reinvestmentYields, 25);
});

test('sunset precedent restores further day, panel pool compounds', async () => {
  assert.equal(SUNSET_PRECEDENT_BONUS_DAYS, 1);
  assert.equal(panelRoyaltyCompound(100), 10);
  const p = mk(); const a = rich(p);
  const b = rich(p, 'v@s.whatsapp.net', 'RivalCourt');
  const hopeful = rich(p, 'y@s.whatsapp.net', 'Hopeful');
  const hopeful2 = rich(p, 'q@s.whatsapp.net', 'Second');
  a.n.heirFaction = 'true'; b.n.heirFaction = 'rival';
  await say(p, '.heirwar declare');
  await say(p, '.heirpact treaty propose');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.heirpact treaty accept');
  await say(p, '.treatyratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyratify ratify');
  await say(p, '.treatyrenewal renew');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.treatyrenewal renew');
  await say(p, '.renewalratify ratify');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalratify ratify');
  const treaty = p.db.novelWorld.heirTreaty;
  const untilRatified = treaty.until;
  await say(p, '.renewalsunset sunset');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalsunset sunset');
  await say(p, '.sunsetappeal appeal');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.sunsetappeal appeal');
  assert.equal(treaty.until, untilRatified);
  assert.equal(p.db.novelWorld.sunsetAppealPrecedents.length, 1);
  // Sunset again, cite the precedent, appeal restores +1 day more.
  await say(p, '.renewalsunset sunset');
  await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt', '.renewalsunset sunset');
  assert.equal(treatyFinePts(treaty), 25);
  assert.match((await say(p, '.sunsetprecedent cite')).text,
    /SUNSET-APPEAL PRECEDENT CITED/);
  await say(p, '.sunsetappeal appeal');
  assert.match((await sayAs(p, 'v@s.whatsapp.net', 'RivalCourt',
    '.sunsetappeal appeal')).text, /RENEWAL-SUNSET APPEAL UPHELD/);
  assert.equal(treaty.until, untilRatified + 86400e3);
  assert.equal(treatyFinePts(treaty), 35);
  hopeful.n.authGuild = true; hopeful.n.authentications = 8;
  hopeful.n.authRankTier = 1; hopeful.j.stones = 5000;
  await sayAs(p, 'y@s.whatsapp.net', 'Hopeful', '.treatyrenewal auth panel');
  const judges = [['x@s.whatsapp.net', 'JudgeOne', 'reject'],
    ['z@s.whatsapp.net', 'JudgeTwo', 'reject'],
    ['k@s.whatsapp.net', 'JudgeThree', 'approve']];
  for (const [id, name, verdict] of judges) {
    const judge = rich(p, id, name); judge.n.authGuild = true;
    await sayAs(p, id, name, `.treatyrenewal auth judge ${verdict}`,
      { mentions: ['y@s.whatsapp.net'] });
  }
  await sayAs(p, 'y@s.whatsapp.net', 'Hopeful', '.renewalratify auth appeal');
  await sayAs(p, 'x@s.whatsapp.net', 'JudgeOne',
    '.renewalratify auth judge @y approve', { mentions: ['y@s.whatsapp.net'] });
  await sayAs(p, 'z@s.whatsapp.net', 'JudgeTwo',
    '.renewalratify auth judge @y approve', { mentions: ['y@s.whatsapp.net'] });
  assert.equal(p.db.novelWorld.authPanelPrecedents.length, 1);
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetprecedent compound')).text, /PANEL-ROYALTY COMPOUNDING/);
  p.db.novelWorld.authPanelPrecedents[0].royaltyPool = 100;
  hopeful2.n.authGuild = true; hopeful2.n.authentications = 8;
  hopeful2.n.authRankTier = 1; hopeful2.j.stones = 5000;
  await sayAs(p, 'q@s.whatsapp.net', 'Second', '.treatyrenewal auth panel');
  for (const [id, name, verdict] of judges) {
    await sayAs(p, id, name, `.treatyrenewal auth judge ${verdict}`,
      { mentions: ['q@s.whatsapp.net'] });
  }
  await sayAs(p, 'q@s.whatsapp.net', 'Second', '.renewalsunset precedent cite');
  assert.equal(p.db.novelWorld.authPanelPrecedents[0].royaltyPool, 115);
  const hBefore = hopeful.j.stones;
  assert.match((await sayAs(p, 'y@s.whatsapp.net', 'Hopeful',
    '.sunsetappeal royalty')).text, /PANEL-PRECEDENT ROYALTIES/);
  assert.equal(hopeful.j.stones, hBefore + 115);
});
