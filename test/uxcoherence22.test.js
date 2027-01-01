import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown/i;

test('start: garbage never resumes a stopped bot or picks a patron', async () => {
  const p = mk(); await say(p, '.wallet');
  p.db.stopped = true;
  assert.match((await say(p, '.start banana')).text, badRe);
  assert.equal(p.db.stopped, true, 'banana must not resume');
  assert.match((await say(p, '.start')).text, /running/);
  assert.equal(p.db.stopped, false);
  assert.match((await say(p, '.start patron shango banana')).text, badRe);
  assert.ok(!p.db.orisha?.patrons?.['a@s.whatsapp.net'], 'trailing patron must not set patron');
  assert.match((await say(p, '.start patron shango')).text, /patron|Shango/i);
});

test('leaderboard: advertised page door works, garbage/forbes page named', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.leaderboard 2')).text, /LEADERBOARD|Leaderboard/);
  assert.doesNotMatch((await say(p, '.leaderboard 2')).text, /is not a leaderboard door/);
  assert.match((await say(p, '.lb 3')).text, /LEADERBOARD|Leaderboard/);
  assert.match((await say(p, '.leaderboard banana')).text, badRe);
  assert.match((await say(p, '.leaderboard 2 banana')).text, badRe);
  assert.match((await say(p, '.forbes 2')).text, badRe);
  assert.match((await say(p, '.leaderboard snapshot')).text, /snapshot|leaderboard/i);
});

test('profile/title: extra tokens never show or assign', async () => {
  const p = mk(); await say(p, '.wallet');
  const m = { mentions: ['234@s.whatsapp.net'] };
  for (const t of ['.profile @234 banana', '.level @234 banana', '.rank @234 banana']) {
    assert.match((await say(p, t, m)).text, badRe, t);
  }
  assert.match((await say(p, '.profile')).text, /Galaxy|Ada|Level/);
  assert.match((await say(p, '.title banana')).text, badRe);
  assert.match((await say(p, '.title')).text, /title/i);
  assert.match((await say(p, '.title @234 @345 Boss', { mentions: ['234@s.whatsapp.net', '345@s.whatsapp.net'] })).text, badRe);
  assert.ok(!Object.values(p.db.titles || {}).includes('Boss'), 'second mention must not assign');
});
