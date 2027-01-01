import test from 'node:test';
import assert from 'node:assert/strict';
import { trackDefence, trackJoins, adminEventDecision,
  defenceReply, defenceName } from '../src/defence.js';

test('scale: distinct-sender flood state bounded, flood still fires', () => {
  const g = {};
  for (let i = 0; i < 5000; i++)
    trackDefence(g, `u${i}@s.whatsapp.net`, 1000000 + (i % 5000));
  assert.ok(Object.keys(g.defence.users).length <= 1000,
    `users=${Object.keys(g.defence.users).length}`);
  assert.ok(g.defence.events.length <= 300);
  let hit;
  for (let i = 0; i < 6; i++)
    hit = trackDefence(g, 'flooder@s.whatsapp.net', 1006000 + i);
  assert.equal(hit.kind, 'flood');
});

test('corrupt/reserved/future state never throws or poisons', () => {
  for (const bad of [{ defence: { users: [], events: 'x' } },
      { defence: { users: { 'u@s': 42 }, events: [] } },
      { defence: 'x' }, { defence: { users: null, events: null } },
      null, 42]) {
    const r = trackDefence(bad, 'u@s', 1000);
    assert.ok(r && 'kind' in r);
  }
  const g = {};
  for (let i = 0; i < 6; i++) trackDefence(g, '__proto__', 1000 + i);
  assert.equal({}.polluted, undefined);
  const fut = { defence: { users: { 'u@s': [9e15, 9e15, 9e15, 9e15, 9e15] },
    events: [['u@s', 9e15]] } };
  assert.notEqual(trackDefence(fut, 'u@s', 1000).kind, 'flood');
});

test('joins/admin/reply/name garbage bounded honest', () => {
  const g = {};
  const hit = trackJoins(g,
    Array.from({ length: 200000 }, (_, i) => `u${i}@s`), 1000);
  assert.equal(hit.kind, 'joinflood');
  assert.ok(g.defence.joins.length <= 100);
  assert.equal(adminEventDecision({ action: 'promote',
    author: 'evil@s', trusted: 'xxevil@syy', antipromote: true }).revert, true);
  assert.equal(adminEventDecision({ action: 'promote',
    author: 'a@s', trusted: null, antipromote: true }).revert, true);
  assert.doesNotMatch(defenceReply('raid',
    { distinct: NaN, total: Infinity }).text, /NaN|Infinity/);
  assert.ok(defenceReply('joinflood',
    { count: '9'.repeat(5000) }).text.length < 300);
  assert.doesNotMatch(defenceName('A\u200bB *removed*'), /[\u200b*]/);
});
