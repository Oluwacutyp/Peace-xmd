import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown/i;
const user = p => Object.values(p.db.scopes).flatMap(s => Object.values(s.users))[0];

test('awaken/refine/trial: garbage never awakens, rerolls, refines or starts/claims trial', async () => {
  const p = mk(); await say(p, '.wallet'); const u = user(p);
  assert.match((await say(p, '.awaken banana')).text, badRe);
  assert.ok(!u.jianghu?.talent, 'banana must not awaken');
  assert.match((await say(p, '.awaken')).text, /AWAKENING/);
  u.jianghu.stones = 100;
  assert.match((await say(p, '.awaken reroll banana')).text, badRe);
  assert.equal(u.jianghu.stones, 100, 'trailing reroll must not charge');
  u.jianghu.weapon = { name: 'Test Blade', power: 100, refine: 0 };
  u.jianghu.cores = 100;
  for (const t of ['.refine banana', '.refine weapon banana', '.refine armor banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(u.jianghu.cores, 100, t);
    assert.equal(u.jianghu.weapon.refine, 0, t);
  }
  assert.match((await say(p, '.refine weapon')).text, /refined|Refining failed/);
  assert.ok(u.jianghu.cores < 100);
  assert.match((await say(p, '.trial banana')).text, badRe);
  assert.ok(!u.jianghu.trial, 'banana must not start trial');
  assert.match((await say(p, '.trial')).text, /No promotion quest needed/);
  assert.match((await say(p, '.trial start banana')).text, badRe);
  assert.match((await say(p, '.trial claim banana')).text, badRe);
  assert.ok(!u.jianghu.trial, 'minor: no trial to claim');
});

test('consolidate/bodytrain/hq/home: extra token never trains or shows', async () => {
  const p = mk(); await say(p, '.wallet'); const u = user(p);
  await say(p, '.galaxy');
  const energy = u.jianghu.energy;
  for (const t of ['.consolidate banana', '.bodytrain banana', '.bodybreakthrough banana', '.blessing banana', '.hq banana', '.home banana', '.totalmembers banana', '.pulse banana', '.guessflag banana', '.hintflag banana']) {
    assert.match((await say(p, t)).text, badRe, t);
  }
  assert.equal(u.jianghu.energy, energy, 'no energy spent on garbage');
  assert.match((await say(p, '.bodytrain')).text, /Body training/);
  assert.match((await say(p, '.hq')).text, /MILITARY COMMAND/);
  assert.match((await say(p, '.home')).text, /Welcome home/);
});

test('whereami/flee/regroup/court: garbage never travels, regroups or shows case', async () => {
  const p = mk(); await say(p, '.wallet'); const u = user(p);
  u.wallet = 10000000; u.fatigue = 80;
  for (const t of ['.whereami banana', '.whereami map banana', '.whereami claim banana', '.whereami go ibadan bike banana', '.flee banana', '.flee ibadan banana', '.regroup banana', '.regroup cancel banana', '.court banana', '.court watchlist banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(u.wallet, 10000000, t);
    assert.ok(!u.regroupUntil, t);
  }
  assert.match((await say(p, '.whereami')).text, /Yaba/);
  assert.match((await say(p, '.whereami map')).text, /LIVING MAP/);
  assert.match((await say(p, '.flee')).text, /FLEE/);
  assert.match((await say(p, '.court')).text, /No open case/);
});
