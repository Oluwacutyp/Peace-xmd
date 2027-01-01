import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { NOVEL_COMMANDS } from '../src/novelsystems.js';

// Jianghu value doors: sysstats add <stat>, ability book|original|
// train <id>, missionhall take|complete|cancel <id> + post <pay>.
// Bogus words were status/usage-refused unnamed, extra words were
// ignored while points/stones/books spent, inherited keys
// (constructor/__proto__) passed `in`/truthiness checks and burned
// points/stones into NaN, and partial mission numbers (1abc, 1.9,
// 01, +1) acted on mission #1 while post 10000abc escrowed 10000.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('u@s.whatsapp.net', 'Peace'); u.wallet = 1000000;
  const j = ensureJ(u); j.statPoints = 5; j.stones = 1000; j.energy = 500;
  return { p, u, j }; };
const say = (p, text, from = 'u@s.whatsapp.net', name = 'Peace') =>
  p.handle({ from, name, chat: 'g@g.us', text, isGroup: true });

test('sysstats bogus sub/stat named, nothing spent', async () => {
  for (const c of ['.sysstats boguszz', '.sysstats add boguszz',
    '.sysstats add constructor', '.sysstats add __proto__']) {
    const { p, j } = mk();
    const r = await say(p, c);
    assert.match(r.text, /Unknown “(boguszz|constructor|__proto__)”/, c);
    assert.equal(j.statPoints, 5, c);
    assert.equal(Object.hasOwn(j.stats, 'constructor'), false, c);
  }
});

test('sysstats extra named, clean add and bare doors kept', async () => {
  const { p, j } = mk();
  assert.match((await say(p, '.sysstats add str extra')).text, /Extra “extra”/);
  assert.equal(j.statPoints, 5); assert.equal(j.stats.str, 5);
  assert.match((await say(p, '.sysstats add str')).text, /STR → 6/);
  assert.equal(j.statPoints, 4);
  assert.doesNotMatch((await say(p, '.sysstats')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.sysstats add')).text, /Unknown “/);
});

test('ability bogus sub/id named, nothing spent', async () => {
  for (const c of ['.ability boguszz', '.ability book boguszz',
    '.ability original boguszz', '.ability train boguszz',
    '.ability book constructor', '.ability train constructor']) {
    const { p, j } = mk();
    const r = await say(p, c);
    assert.match(r.text, /Unknown “(boguszz|constructor)”/, c);
    assert.equal(j.stones, 1000, c);
    assert.deepEqual(j.books, {}, c);
  }
});

test('ability extra named, clean book/train and bare doors kept', async () => {
  const { p, j } = mk();
  assert.match((await say(p, '.ability book shadow extra')).text, /Extra “extra”/);
  assert.equal(j.stones, 1000);
  assert.match((await say(p, '.ability book shadow')).text, /Ability book/);
  assert.equal(j.stones, 960); assert.equal(j.books.shadow, 1);
  assert.match((await say(p, '.ability train shadow extra')).text, /Extra “extra”/);
  assert.equal(j.books.shadow, 1);
  assert.match((await say(p, '.ability train shadow')).text, /Lv1\.2/);
  assert.equal(j.books.shadow, 0);
  assert.doesNotMatch((await say(p, '.ability')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.ability book')).text, /Unknown “/);
  assert.match((await say(p, '.ability train fire')).text, /Learn first/);
});

test('missionhall junk ids/pay named, partial numbers never act', async () => {
  for (const c of ['.missionhall take boguszz', '.missionhall complete boguszz',
    '.missionhall cancel boguszz', '.missionhall post boguszz Title',
    '.missionhall post 10000abc Title', '.missionhall post 10000.9 Title']) {
    const { p, u } = mk();
    const r = await say(p, c);
    assert.match(r.text, /Unknown “(boguszz|10000abc|10000\.9)”/, c);
    assert.equal(u.wallet, 1000000, c);
  }
  for (const id of ['1abc', '1.9', '01', '+1', '1e0', '-1', '0']) {
    const { p } = mk();
    await say(p, '.missionhall post 50000 Escort');
    const r = await say(p, '.missionhall take ' + id, 'v@s.whatsapp.net', 'Worker');
    assert.match(r.text, /Unknown “/, id);
    assert.doesNotMatch(r.text, /accepted/, id);
  }
  const { p, u } = mk();
  await say(p, '.missionhall post 50000 Escort');
  assert.match((await say(p, '.missionhall cancel 1abc')).text, /Unknown “1abc”/);
  assert.equal(u.wallet, 950000);
  await say(p, '.missionhall take 1', 'v@s.whatsapp.net', 'Worker');
  assert.match((await say(p, '.missionhall complete 01',
    'v@s.whatsapp.net', 'Worker')).text, /Unknown “01”/);
});

test('missionhall clean flow and registry intact', async () => {
  const { p } = mk();
  assert.match((await say(p, '.missionhall post 50000 Escort my caravan')).text,
    /Mission #1 posted/);
  assert.match((await say(p, '.missionhall take 1',
    'v@s.whatsapp.net', 'Worker')).text, /accepted/);
  assert.match((await say(p, '.missionhall complete 1',
    'v@s.whatsapp.net', 'Worker')).text, /Mission complete/);
  assert.doesNotMatch((await say(p, '.missionhall')).text, /Unknown “/);
  assert.doesNotMatch((await say(p, '.missionhall take')).text, /Unknown “/);
  assert.equal(NOVEL_COMMANDS.length, 3049);
});
