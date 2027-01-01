import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';

const mk = (rng = () => 0.1) => { const p = new Peace({ rng, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });
const rich = p => { const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.energy = 10015; j.stones = 50000; j.cores = 50;
  j.mats = { ore: 10, herbs: 10 }; ensureNovel(u); return { u, j }; };
const snap = (u, j) => JSON.stringify([j.energy, j.stones, j.cores, j.contribution,
  ensureNovel(u).gaps, ensureNovel(u).deep]);

test('bogus compound sub-doors named, nothing done (gaps wave 1)', async () => {
  const p = mk(); const { u, j } = rich(p);
  await say(p, '.pointstore'); await say(p, '.doppelganger'); // init state
  for (const t of ['.pointstore bogus', '.secttourney bogus', '.technique9 bogus',
    '.resist20 bogus', '.soulpurity bogus', '.apocalypsestage bogus',
    '.loyalfollower bogus', '.blueprintpact bogus', '.evoltier bogus',
    '.poolalloc bogus', '.poolalloc 10', '.secttourney fight bogus']) {
    const before = snap(u, j);
    assert.match((await say(p, t)).text, /Unknown|not two whole numbers/, t);
    assert.equal(snap(u, j), before, t);
  }
});

test('bogus compound sub-doors named, nothing done (gaps wave 2)', async () => {
  const p = mk(); const { u, j } = rich(p);
  await say(p, '.pointstore'); await say(p, '.doppelganger');
  for (const t of ['.doppelganger bogus', '.doppelganger fight bogus',
    '.nestcrystal bogus', '.celestialmark bogus', '.gluttonraise bogus',
    '.alphavow bogus', '.sectbuyback bogus', '.contributionexchange bogus',
    '.manaki bogus', '.manaki path bogus', '.crystaloverfill bogus']) {
    const before = snap(u, j);
    assert.match((await say(p, t)).text, /Unknown/, t);
    assert.equal(snap(u, j), before, t);
  }
});

test('extra words on action doors refused, no state change', async () => {
  const p = mk(); const { u, j } = rich(p);
  await say(p, '.pointstore'); await say(p, '.doppelganger');
  for (const t of ['.pointstore buy jadeslip extra', '.technique9 train extra',
    '.resist20 boost extra', '.soulpurity refine extra', '.blueprintpact sign extra',
    '.evoltier hunt extra', '.doppelganger fight swap extra', '.nestcrystal sync extra',
    '.gluttonraise feast extra', '.alphavow swear extra', '.manaki path mana extra',
    '.crystaloverfill channel extra', '.poolalloc 100 20 extra',
    '.forcedbond target1 extra', '.scenttrack a b', '.contributionexchange debt extra']) {
    const before = snap(u, j);
    assert.match((await say(p, t)).text, /Extra/, t);
    assert.equal(snap(u, j), before, t);
  }
});

test('scenttrack exact target, no silent fallback; long names refused', async () => {
  const p = mk(); rich(p);
  assert.match((await say(p, '.forcedbond target1')).text, /FORCED BOND/);
  assert.match((await say(p, '.scenttrack other')).text, /No mark on “other”/);
  assert.match((await say(p, '.scenttrack target1')).text, /scent trail/);
  assert.match((await say(p, '.forcedbond ' + 'y'.repeat(300))).text, /too long/);
  assert.match((await say(p, '.loyalfollower bind ' + 'x'.repeat(300))).text, /too long/);
  assert.match((await say(p, '.loyalfollower bind Ant Queen')).text, /Loyal Follower/);
});

test('contributionexchange debt door honest, bare doors still status', async () => {
  const p = mk(); rich(p);
  assert.match((await say(p, '.contributionexchange debt')).text, /nothing to repay/);
  assert.match((await say(p, '.contributionexchange')).text, /CONTRIBUTION EXCHANGE/);
  assert.match((await say(p, '.pointstore')).text, /POINT STORE/);
  assert.match((await say(p, '.poolalloc')).text, /Pool 120/);
  assert.match((await say(p, '.poolalloc 100 20')).text, /Allocated/);
  assert.match((await say(p, '.manaki')).text, /MANA \/ KI/);
});

test('corrupt gaps state sanitized, never throws or renders junk', async () => {
  const p = mk(); const { u } = rich(p); const n = ensureNovel(u);
  n.gaps = { store: { goldenpill: 'x', spiritblade: -5, jadeslip: 1e9 },
    bought: { jadeslip: 'y', evil: 5 }, tourney: { wins: 'z', contrib: NaN, forfeits: -1 },
    technique: { level: 99, progress: 'q' }, marks: 'nope',
    pool: { total: 'big', ki: -1, reserve: {} }, purity: 500, worldStage: 99,
    followers: 'no', blueprints: [{ x: 1 }, 'x'.repeat(5000)], tierPts: 't',
    elementBoostUntil: 'soon' };
  for (const t of ['.pointstore', '.secttourney', '.technique9', '.forcedbond target1',
    '.scenttrack', '.poolalloc', '.soulpurity', '.apocalypsestage', '.loyalfollower',
    '.blueprintpact', '.evoltier']) {
    const r = await say(p, t);
    assert.doesNotMatch(r.text, /failed \(internal\)|NaN|object Object|500%|stage 99|level 99/, t);
  }
  assert.ok(ensureNovel(u).gaps.blueprints[0].length <= 80);
  assert.equal(ensureNovel(u).gaps.bought.evil, undefined);
});

test('corrupt deep state sanitized, never throws or renders junk', async () => {
  const p = mk(); const { u } = rich(p); const n = ensureNovel(u);
  n.deep = { energy: 'lots', sharedOut: -5, sharedIn: {},
    doppel: { fights: 'a', wins: -1, swaps: null },
    nest: { sync: 500, drain: -1, celestial: 'c', points: NaN, slumber: 0 },
    glutton: { stage: 99, feasts: 'f', hunger: 999, cured: -1 },
    vow: { sworn: 'yes', exempt: 1, breaks: -2 }, sectPoints: 'rich',
    buyback: { lots: 'l', earned: -9 },
    pool2: { mana: 9999, ki: -5, path: 'junk', strain: 's' } };
  for (const t of ['.doppelganger', '.energyshare', '.nestcrystal', '.celestialmark',
    '.gluttonraise', '.alphavow', '.sectbuyback', '.contributionexchange',
    '.manaki', '.crystaloverfill']) {
    const r = await say(p, t);
    assert.doesNotMatch(r.text, /failed \(internal\)|NaN|object Object|500%|9999|path junk/, t);
  }
  assert.equal(ensureNovel(u).deep.pool2.path, 'undecided');
  assert.equal(ensureNovel(u).deep.vow.sworn, false);
});
