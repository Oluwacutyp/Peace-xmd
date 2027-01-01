import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const badRe = /Extra|Usage|not a|nothing/i;

test('economy amounts: garbage never absorbs, bids, gives or buys a substituted amount', async () => {
  const p = mk(); await say(p, '.wallet');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 10000000;
  const j = ensureJ(u); j.cores = 10;
  for (const t of ['.cores absorb banana', '.cores absorb -5', '.cores absorb 2abc', '.cores absorb 2 banana', '.cores banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(j.cores, 10, t);
  }
  assert.match((await say(p, '.cores absorb 2')).text, /Absorbed 2/);
  assert.equal(j.cores, 8);
  const w = u.wallet;
  assert.match((await say(p, '.auction bid manual 2000000abc')).text, badRe);
  assert.equal(u.wallet, w, 'garbage bid spent wallet');
  assert.match((await say(p, '.auction banana')).text, badRe);
  // novel economy doors
  await say(p, '.energyshare');
  assert.match((await say(p, '.energyshare @b 25abc', { mentions: ['b@s.whatsapp.net'] })).text, badRe);
  assert.match((await say(p, '.energyshare @b 25 banana', { mentions: ['b@s.whatsapp.net'] })).text, badRe);
  j.mats.ore = 10; j.mats.herbs = 10;
  assert.match((await say(p, '.sectbuyback sell banana')).text, badRe);
  assert.equal(j.mats.ore, 10, 'trailing sell sold the lot');
  assert.match((await say(p, '.contributionexchange buy 2abc')).text, badRe);
  assert.match((await say(p, '.contributionexchange buy 2 banana')).text, badRe);
  assert.match((await say(p, '.contributionexchange audience banana')).text, badRe);
});

test('job choose: garbage/out-of-range/trailing never advances or finishes a shift', async () => {
  const p = mk(); await say(p, '.wallet');
  const u = p.user('a@s.whatsapp.net'); u.wallet = 1000000;
  const j = ensureJ(u); j.energy = 100; j.profession = 'miner';
  await say(p, '.jobs');
  for (const t of ['.job accept banana', '.job accept 1abc', '.job accept c1abc', '.job accept 1 banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(j.work.activeShift, null, t);
  }
  await say(p, '.job accept 1');
  assert.equal(j.work.activeShift.stage, 'approach');
  for (const t of ['.job choose banana', '.job choose 99', '.job choose 0', '.job choose 1abc', '.job choose 1 banana', '.job choose']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(j.work.activeShift.stage, 'approach', t);
  }
  await say(p, '.job choose 1');
  assert.equal(j.work.activeShift.stage, 'event');
  for (const t of ['.job choose banana', '.job choose 3', '.job choose 1 banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(j.work.activeShift.stage, 'event', t);
  }
  await say(p, '.job choose 1');
  assert.equal(j.work.activeShift, null, 'valid finish unchanged');
});
