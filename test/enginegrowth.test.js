import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { touchActivity, bumpWarn, warnCount, GROUP_STATE_MAX } from '../src/defence.js';

test('activity bounded LRU, name bounded, corrupt/reserved safe', () => {
  const p = new Peace({});
  for (let i = 0; i < 3000; i++)
    p.handle({ from: `u${i}@s.whatsapp.net`, name: 'N'.repeat(5000),
      chat: 'g@g.us', text: 'hello', isGroup: true });
  const act = p.db.groups['g@g.us'].activity;
  assert.ok(Object.keys(act).length <= GROUP_STATE_MAX, Object.keys(act).length);
  assert.ok(JSON.stringify(act).length < 200000);
  assert.ok(act['u2999@s.whatsapp.net'], 'newest kept');
  for (const bad of [[], 'x', 42]) {
    const g = { activity: bad };
    touchActivity(g, 'a@s.whatsapp.net', 'Ada');
    assert.equal(g.activity['a@s.whatsapp.net'].count, 1);
  }
  const g = { activity: { 'a@s.whatsapp.net': { count: 'x', last: 'y', name: 5 } } };
  touchActivity(g, 'a@s.whatsapp.net', 'Ada');
  assert.equal(g.activity['a@s.whatsapp.net'].count, 1);
  assert.equal(touchActivity({}, '__proto__', 'X'), null);
});

test('warns bounded, corrupt count cannot bypass kick limit', () => {
  const p = new Peace({});
  p.db.groups['g@g.us'] = { antilinkMode: 'kick', warnLimit: 99 };
  for (let i = 0; i < 3000; i++)
    p.handle({ from: `u${i}@s.whatsapp.net`, name: 'A', chat: 'g@g.us',
      text: 'https://x.co', isGroup: true });
  assert.ok(Object.keys(p.db.groups['g@g.us'].warns).length <= GROUP_STATE_MAX);
  const q = new Peace({});
  q.db.groups['g@g.us'] = { antilinkMode: 'kick', warnLimit: 1,
    warns: { 'a@s.whatsapp.net': 'x' } };
  const r = q.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us',
    text: 'https://x.co', isGroup: true });
  assert.match(r.text, /kicked at 1 warnings/);
  assert.equal(warnCount({ warns: { a: 'x' } }, 'a'), 0);
  assert.equal(bumpWarn({ warns: 'x' }, 'a@s.whatsapp.net'), 1);
  assert.equal(bumpWarn({}, '__proto__'), 0);
});

test('legacy oversize maps pruned on next touch, newest survives', () => {
  const g = { activity: {}, warns: {} };
  for (let i = 0; i < 5000; i++) {
    g.activity[`u${i}@s.whatsapp.net`] = { count: 1, last: i, name: 'N'.repeat(500) };
    g.warns[`u${i}@s.whatsapp.net`] = 1;
  }
  touchActivity(g, 'new@s.whatsapp.net', 'New');
  bumpWarn(g, 'new@s.whatsapp.net');
  assert.ok(Object.keys(g.activity).length <= GROUP_STATE_MAX);
  assert.ok(Object.keys(g.warns).length <= GROUP_STATE_MAX);
  assert.ok(g.activity['new@s.whatsapp.net']);
  assert.equal(g.warns['new@s.whatsapp.net'], 1);
});
