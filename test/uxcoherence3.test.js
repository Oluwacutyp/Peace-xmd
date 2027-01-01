// UX coherence 3: unknown market/guess/profile targets are named,
// never silently swapped for the market board, a new game, or self.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const walletOf = p => p.db.scopes['group:g@g.us'].users['a@s.whatsapp.net'].wallet;

test('unknown market target named, nothing traded, board still bare', async () => {
  const p = make(); await say(p, '.wallet');
  const before = walletOf(p);
  for (const c of ['.market nosuch', '.trade nosuch', '.market buy nosuch', '.market sell nosuch 5']) {
    const r = await say(p, c);
    assert.match(r.text, /Unknown .*nosuch/, c);
    assert.match(r.text, /Nothing traded/, c);
    assert.equal(walletOf(p), before, c);
  }
  const board = await say(p, '.market');
  assert.match(board.text, /MARKET/);
  assert.doesNotMatch(board.text, /Unknown/);
});

test('guess garbage never starts or burns a try', async () => {
  const p = make();
  for (const c of ['.guess abc', '.guess 50', '.guess 999999']) {
    const r = await say(p, c);
    assert.match(r.text, /No guess game running/, c);
  }
  const start = await say(p, '.guess');
  assert.match(start.text, /Guess the number/);
  for (const c of ['.guess abc', '.guess 0', '.guess 101', '.guess 50abc']) {
    const r = await say(p, c);
    assert.match(r.text, /Usage: \.guess/, c);
  }
  const ok = await say(p, '.guess 25');
  assert.match(ok.text, /tries: 1/);
});

test('profile unknown target named, never self; mention still works', async () => {
  const p = make(); await say(p, '.wallet');
  for (const c of ['.profile nosuch', '.rank nosuch', '.level @x']) {
    const r = await say(p, c);
    assert.match(r.text, /Unknown target/, c);
    assert.doesNotMatch(r.text, /Net worth/, c);
  }
  const self = await say(p, '.profile');
  assert.match(self.text, /Ada/);
  const other = await say(p, '.profile @b', { mentions: ['b@s.whatsapp.net'] });
  assert.match(other.text, /Level/);
  assert.doesNotMatch(other.text, /Unknown target/);
});
