import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown/i;
const user = p => Object.values(p.db.scopes).flatMap(s => Object.values(s.users))[0];

test('nukeshield/hospital/networth: garbage never buys, treats or shows self', async () => {
  const p = mk(); await say(p, '.wallet'); const u = user(p);
  u.wallet = 100_000_000;
  for (const t of ['.nukeshield banana', '.nukeshield buy banana', '.nukeshield status banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(u.wallet, 100_000_000, t);
    assert.equal(u.nukeshieldUntil, undefined, t);
  }
  assert.match((await say(p, '.nukeshield status')).text, /No dome/);
  u.injury = 2;
  for (const t of ['.hospital banana', '.hospital treat banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(u.injury, 2, t); assert.equal(u.wallet, 100_000_000, t);
  }
  assert.match((await say(p, '.hospital')).text, /HOSPITAL/);
  assert.match((await say(p, '.networth banana')).text, badRe);
  assert.match((await say(p, '.networth')).text, /NET WORTH/);
});

test('travel/quest/dailyquest/rest: extra token never travels, accepts, claims or rests', async () => {
  const p = mk(); await say(p, '.wallet'); const u = user(p);
  for (const t of ['.travel banana', '.travel qinghe banana', '.map banana']) {
    assert.match((await say(p, t)).text, badRe, t);
  }
  assert.match((await say(p, '.travel')).text, /REGIONS/);
  for (const t of ['.quest banana', '.quest accept banana', '.quest accept 1abc', '.quest accept 1 banana', '.quest log banana', '.quest abandon banana', '.dailyquest banana', '.dailyquest claim banana', '.rest banana', '.sleep banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.ok(!u.jianghu?.activeQuest, t);
  }
  assert.match((await say(p, '.quest')).text, /Active:/);
  assert.match((await say(p, '.dailyquest')).text, /DAILY QUESTS/);
  assert.match((await say(p, '.rest')).text, /Rest/);
});
