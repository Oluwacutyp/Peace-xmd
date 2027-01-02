import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, NOVEL_COMMANDS } from '../src/novelsystems.js';

// Third-level side words: closed word sets past a known sub/action
// (vote guilty|innocent, panel vote <lot> disputant|other [cite],
// appeal vote <lot> appellant|uphold, auth judge approve|reject...).
// Bogus sides were usage-refused in-body unnamed — or, past a clean
// side (cite flag, judge trailing word), silently ignored while the
// vote recorded. Advertised .forgeryappeal vote <piece> restore,
// .dissentappeal vote <lot> restore, .forfeitappeal judge refund and
// .heirtourney panel vote <lot> side cite were Extra-refused by arity.
// Guard in novelHandDoor names the bogus word, nothing done; bare
// doors keep in-body usage/status; patent-name free text kept.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 1000000; j.cores = 1000; j.energy = 10000;
  const n = ensureNovel(u);
  return { p, u, j, n }; };
const say = (p, text) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true });

const BOGUS = [
  '.mayorlaw vote boguszz', '.heirtourney panel vote 1 boguszz',
  '.heirtourney vote 1 boguszz', '.sectregalia appeal vote 1 boguszz',
  '.relicprovenance vote boguszz', '.relicprovenance succession boguszz',
  '.precedentdissent vote 1 boguszz', '.dissentappeal vote 1 boguszz',
  '.dissentappeal judge 1 boguszz', '.royaltyappeal vote boguszz',
  '.royaltyappeal judge boguszz', '.forfeitappeal vote boguszz',
  '.forfeitappeal judge boguszz', '.heirfaction join boguszz',
  '.mayortax set boguszz', '.mayortax schedule boguszz',
  '.treatyrenewal auth judge boguszz', '.treatyrenewal auth vote boguszz',
  '.renewalratify auth judge boguszz', '.renewalratify auth vote boguszz',
  '.forgeryappeal vote boguszz', '.forgeryappeal vote crown boguszz',
];

test('bogus side words named on every side door, nothing done', async () => {
  for (const c of BOGUS) {
    const { p, j, n } = mk();
    const before = JSON.stringify([j.stones, j.energy, n.fame]);
    const r = await say(p, c);
    assert.match(r.text, /Unknown “boguszz”/, c);
    assert.equal(JSON.stringify([j.stones, j.energy, n.fame]), before, c);
  }
});

test('clean side doors reach their branch, bare doors keep usage', async () => {
  const { p } = mk();
  assert.match((await say(p, '.mayorlaw vote guilty')).text, /No impeachment trial/);
  assert.match((await say(p, '.sectregalia appeal vote 1 appellant')).text, /No appeal stands/);
  assert.match((await say(p, '.relicprovenance vote confirm')).text, /No abdication regency/);
  assert.match((await say(p, '.precedentdissent vote 1 appellant')).text, /No chain appeal/);
  assert.match((await say(p, '.heirfaction join true')).text, /True-Heir Court/);
  assert.doesNotMatch((await say(p, '.mayortax set flat')).text, /Unknown/);
  assert.doesNotMatch((await say(p, '.royaltyappeal vote refund Some Patent')).text, /Unknown/);
  assert.doesNotMatch((await say(p, '.mayorlaw vote')).text, /Unknown/);
  assert.doesNotMatch((await say(p, '.heirtourney panel vote')).text, /Unknown/);
});

test('advertised arity forms reachable, cite flag guarded', async () => {
  const { p } = mk();
  for (const c of ['.forgeryappeal vote crown restore',
    '.dissentappeal vote 1 restore', '.forfeitappeal judge refund',
    '.heirtourney panel vote 1 disputant cite',
    '.heirtourney vote 1 disputant cite']) {
    const r = await say(p, c);
    assert.doesNotMatch(r.text, /Extra|Unknown/, c);
  }
  assert.match((await say(p, '.heirtourney panel vote 1 disputant boguszz')).text,
    /Unknown “boguszz”/);
  assert.match((await say(p, '.heirtourney vote 1 disputant boguszz')).text,
    /Unknown “boguszz”/);
});

test('junk lot words named on vote/panel doors', async () => {
  const { p } = mk();
  for (const c of ['.heirtourney panel vote boguszz disputant',
    '.heirtourney panel seat boguszz', '.heirtourney vote boguszz disputant',
    '.sectregalia appeal vote boguszz appellant',
    '.precedentdissent vote boguszz appellant',
    '.dissentappeal vote boguszz restore']) {
    assert.match((await say(p, c)).text, /Unknown “boguszz”/, c);
  }
  assert.doesNotMatch((await say(p, '.heirtourney panel seat 1')).text, /Unknown/);
});

test('judge verdict trailing and forgery second words named', async () => {
  const { p } = mk();
  assert.match((await say(p, '.treatyrenewal auth judge approve boguszz')).text,
    /Unknown “boguszz”/);
  assert.match((await say(p, '.treatyrenewal auth judge boguszz approve')).text,
    /Unknown “boguszz”/);
  assert.doesNotMatch((await say(p, '.treatyrenewal auth judge approve')).text, /Unknown/);
  assert.doesNotMatch((await say(p, '.renewalratify auth judge approve')).text, /Unknown/);
  assert.match((await say(p, '.forgeryappeal vote restore uphold')).text,
    /Unknown “uphold”/);
  // UX33: vote @holder <piece> <side> is a documented 4-token door;
  // a second piece is now named Unknown, still nothing done.
  assert.match((await say(p, '.forgeryappeal vote crown robe restore')).text,
    /Unknown “robe”/);
  assert.doesNotMatch((await say(p, '.forgeryappeal vote restore crown')).text, /Unknown/);
});

test('registry intact', () => {
  assert.equal(NOVEL_COMMANDS.length, 3049);
});
