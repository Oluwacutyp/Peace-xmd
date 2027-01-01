import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000001@s.whatsapp.net', A = '2348000000002@s.whatsapp.net';
const G = '120363000000000000@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.1 });
const dm = (p, text, extra = {}) => p.handle({ from: OWNER, name: 'Peace', chat: OWNER, text, ...extra });
const grp = (p, text, extra = {}) => p.handle({ from: OWNER, name: 'Peace', chat: G, isGroup: true, text, ...extra });
const gang = p => Object.values(p.db.gangs)[0];

test('clan bogus/extra doors change nothing, named', async () => {
  const p = mk(); await grp(p, '.clan');
  for (const t of ['.clan bogus', '.clan shield extra', '.clan safehouse extra',
    '.clan close extra', '.clan open extra', '.clan heat extra', '.clan log extra',
    '.clan ranks extra', '.clan join extra', '.clan info extra', '.clan lowkey extra'])
    assert.match((await grp(p, t)).text, /Unknown|Extra/i, t);
  const g = gang(p);
  assert.equal(g.safehouse, false); assert.equal(g.closed, true);
  assert.equal(g.treasury, 0); assert.ok(!(g.shieldUntil > Date.now()));
  assert.match((await grp(p, '.clan')).text, /SYNDICATE DOSSIER/i);
});

test('clan amounts canonical, vault/share strict', async () => {
  const p = mk(); await grp(p, '.clan');
  for (const t of ['.clan deposit 1.5.2', '.clan deposit 0100', '.clan deposit 1e6',
    '.clan deposit 500k extra', '.clan vault bogus', '.clan vault deposit 0100',
    '.clan vault deposit 500k extra', '.clan share 100k extra'])
    assert.match((await grp(p, t)).text, /Usage|Unknown|Extra/i, t);
  assert.equal(gang(p).treasury, 0);
  assert.deepEqual(gang(p).personalVaults, {});
  assert.match((await grp(p, '.clan deposit 50000')).text, /Deposited/);
  assert.equal(gang(p).treasury, 50000);
  assert.match((await grp(p, '.clan vault deposit 10k')).text, /Sealed/);
  assert.match((await grp(p, '.clan roster junk')).text, /not a page/i);
  assert.match((await grp(p, '.clan roster 999')).text, /does not exist/i);
  assert.match((await grp(p, '.clan roster')).text, /roster/i);
});

test('bunker/lawyer strict, lawyer does not poison jianghu', async () => {
  const p = mk();
  for (const t of ['.bunker bogus', '.bunker status extra', '.bunker repair extra',
    '.bunker extend extra', '.exit bogus', '.lawyer extra'])
    assert.match((await dm(p, t)).text, /Unknown|Extra|takes no argument/i, t);
  assert.equal(p.user(OWNER).jianghu, undefined);
  assert.match((await dm(p, '.market buy ore 1')).text, /Bought 1 Spirit Ore/);
  assert.match((await dm(p, '.bunker')).text, /ALLIED BUNKER/i);
});

test('careers strict doors, nothing hired/charged', async () => {
  const p = mk(); const w0 = p.user(OWNER).wallet;
  for (const t of ['.careers 1 extra', '.apply okada extra', '.apply bogusjob',
    '.careerexam 5 extra', '.careerexam 99', '.careerexam junk',
    '.careerpass bogus', '.popbottle bogus', '.popbottle gold extra'])
    assert.match((await dm(p, t)).text, /Extra|Unknown|Which career/i, t);
  assert.equal(p.user(OWNER).wallet, w0);
  assert.match((await dm(p, '.apply okada')).text, /HIRED/);
  assert.match((await dm(p, '.clockin')).text, /SHIFT DONE/);
  assert.match((await dm(p, '.paycheck')).text, /PAYSLIP/);
  assert.ok(Number.isFinite(p.user(OWNER).wallet) && Number.isFinite(p.user(OWNER).safe));
});

test('market/faction/territory strict', async () => {
  const p = mk();
  for (const t of ['.market buy ore 010', '.market buy ore 1.5', '.faction bogus',
    '.faction court extra', '.territory bogus', '.territory claim extra',
    '.territory war bamboo extra'])
    assert.match((await dm(p, t)).text, /not a quantity|Unknown|Extra/i, t);
  assert.match((await dm(p, '.market')).text, /MARKET/);
  assert.match((await dm(p, '.faction court')).text, /Imperial Court/);
  assert.match((await dm(p, '.territory')).text, /TERRITORY/);
});

test('corrupt clan/career/world never NaN or raw', async () => {
  const p = mk(); await grp(p, '.clan'); const g = gang(p);
  g.treasury = 'junk'; g.heat = 'hot'; g.fortressTier = 'x'; g.turrets = NaN;
  g.personalVaults = { [OWNER]: 'junk', [A]: -500 };
  g.members.push('junkjid'); g.ranks.junkjid = 'superboss';
  g.log = [{ type: 'x'.repeat(500), note: A, by: A }];
  for (const t of ['.clan', '.clan vault', '.clan roster', '.clan log', '.clan heat']) {
    const r = await grp(p, t);
    assert.doesNotMatch(r.text, /NaN|hot\/100|2348000000002@s\.whatsapp\.net/, t);
  }
  assert.equal(g.treasury, 0); assert.equal(g.heat, 0);
  const u = p.user(OWNER);
  u.career = { id: 'okada', level: 'junk', xp: NaN, shifts: -3, streak: 'x',
    pendingPay: 'junk', pendingShifts: 2, earned: -5, licenses: {}, merit: 'lots',
    examPassed: {}, log: [] };
  u.safe = 'junk';
  assert.doesNotMatch((await dm(p, '.career')).text, /junk|NaN|\blots\b/);
  assert.match((await dm(p, '.paycheck')).text, /No pending paycheck/);
  assert.ok(Number.isFinite(u.wallet));
  await dm(p, '.market'); const w = p.db.world;
  w.prices.ore = 'junk'; w.supply.ore = NaN; w.factions.merchants.treasury = 'junk';
  assert.doesNotMatch((await dm(p, '.market')).text, /NaN/);
  assert.match((await dm(p, '.market buy ore 1')).text, /Bought 1/);
  assert.ok(Number.isFinite(u.wallet) && u.wallet >= 0);
});

test('clan withdraw pays roster only, one target', async () => {
  const p = mk(); await grp(p, '.clan deposit 50000');
  const r = await grp(p, '.clan withdraw 10000', { mentions: [A] });
  assert.match(r.text, /not on the .* roster/i);
  assert.equal(gang(p).treasury, 50000);
  assert.match((await grp(p, '.clan withdraw 10000')).text, /Withdrawn/);
  assert.equal(gang(p).treasury, 40000);
});
