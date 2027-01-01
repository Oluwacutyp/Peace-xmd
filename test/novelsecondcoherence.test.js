import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, NOVEL_COMMANDS } from '../src/novelsystems.js';

// Second-level action doors (44): a known sub whose next word is itself
// an action (market list|buy, stud list|hire|close, duel challenge|...).
// Bogus second words fell through to the sub's status page unnamed
// (43/44 byte-identical to bare sub). Guard in novelHandDoor names the
// bogus word with the real second-level doors, nothing done; bare sub
// stays status; numeric lot doors (appeal <lot>) stay open.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 1000000; j.cores = 1000; j.energy = 10000;
  const n = ensureNovel(u);
  return { p, u, j, n }; };
const say = (p, text) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true });

const DOORS = ['immortalsect market', 'petfusion market', 'nativewar sealed',
  'petmythic stud', 'mayorlaw treasury', 'petprimordial stud',
  'heirfaction memory', 'heirtourney panel', 'mayorbudget crisis',
  'poisonpatent duel', 'petorigin auction', 'mayortax regent',
  'mountrace household', 'petsource syndicate', 'heirpact treaty',
  'heirpact auth', 'heirpact guild', 'taxappeal election',
  'stablebreed household', 'petdao share', 'stableleague marry',
  'hallpool pool', 'treatyratify auth', 'treatysunset auth',
  'regentappeal ledger', 'treatyrenewal auth', 'renewalratify auth',
  'betrayal ransom', 'antiduel immunity', 'antiduel quest',
  'sectregalia appeal', 'treatylaw appeal', 'regaliarelic regent',
  'regaliarelic regency', 'relicprovenance set', 'relicprovenance escrow',
  'leagueplayoff dowry', 'leagueplayoff escrow', 'hallcapstone solvency',
  'hallcapstone report', 'provenancetrial reserve', 'provenancetrial auction',
  'syndicatemerger auction', 'syndicatemerger buyback'];

test('bogus second-level words named on all 44 doors, nothing done', async () => {
  for (const d of DOORS) {
    const { p, j, n } = mk();
    const before = JSON.stringify([j.stones, j.energy, n.fame]);
    const r = await say(p, `.${d} boguszz`);
    assert.match(r.text, /Unknown “boguszz”/, d);
    assert.equal(JSON.stringify([j.stones, j.energy, n.fame]), before, d);
  }
});

test('bare sub stays status; clean second doors act', async () => {
  const { p } = mk();
  assert.match((await say(p, '.petfusion market')).text, /BREEDING MARKET/);
  assert.match((await say(p, '.petfusion market list 500')).text, /No offspring/);
  assert.match((await say(p, '.petmythic stud list 500')).text, /third-generation/);
  assert.match((await say(p, '.heirfaction memory sell 500')).text, /No past-life/);
  assert.match((await say(p, '.betrayal ransom pay')).text, /No heart ransom/);
  assert.match((await say(p, '.hallcapstone solvency file')).text, /guild work/);
  assert.match((await say(p, '.taxappeal election stand')).text, /do not stand/);
  assert.match((await say(p, '.stablebreed household promote')).text, /No household/);
});

test('numeric lot/amount second words stay open', async () => {
  const { p } = mk();
  assert.doesNotMatch((await say(p, '.sectregalia appeal 3')).text, /Unknown/);
  assert.match((await say(p, '.sectregalia appeal vote 3 appellant')).text,
    /No appeal stands/);
  assert.doesNotMatch((await say(p, '.treatylaw appeal 3')).text, /Unknown/);
  assert.match((await say(p, '.treatylaw appeal judge 3')).text, /No authentication/);
  assert.match((await say(p, '.leagueplayoff escrow 500')).text, /Dowry escrows/);
  assert.match((await say(p, '.leagueplayoff dowry escrow 500')).text, /Dowry escrows/);
});

test('free-text after a clean second door stays open', async () => {
  const { p } = mk();
  assert.match((await say(p, '.mountrace household found Test House')).text,
    /servant household needs/);
  assert.match((await say(p, '.heirpact auth join')).text, /Authentication Guild/);
  assert.match((await say(p, '.heirpact guild stamp 1')).text, /guild work/);
});

test('crisis bogus refused, crisis open acts; registry intact', async () => {
  const { p } = mk();
  assert.match((await say(p, '.mayorbudget crisis boguszz')).text, /Unknown “boguszz”/);
  assert.match((await say(p, '.mayorbudget crisis open')).text, /SUCCESSION CRISIS/);
  assert.equal(NOVEL_COMMANDS.length, 3049);
});
