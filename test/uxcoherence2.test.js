// UX coherence 2: invalid/over-wallet bets never play at a
// substituted amount, and group toggles never swallow a target arg
// (muting the whole group when a person was named).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true });
const walletOf = p => p.db.scopes['group:g@g.us'].users['a@s.whatsapp.net'].wallet;

test('invalid arcade bets never play or move wallet', async () => {
  for (const c of ['.blackjack abc', '.blackjack -5', '.blackjack 0', '.blackjack 50',
                   '.wheel abc', '.wheel -5', '.mines abc', '.mines 0']) {
    const p = make(); await say(p, '.wallet');
    const before = walletOf(p);
    const r = await say(p, c);
    assert.match(r.text, /Usage:/, c);
    assert.equal(walletOf(p), before, c);
  }
});

test('slots bet is never silently clamped to wallet or minimum', async () => {
  const p = make(); await say(p, '.wallet');
  const before = walletOf(p);
  for (const c of ['.slots 999999999', '.slots 50']) {
    const r = await say(p, c);
    assert.match(r.text, /Nothing played/, c);
    assert.equal(walletOf(p), before, c);
  }
  // Known door unchanged: a valid bet plays.
  const ok = await say(p, '.slots 1000');
  assert.doesNotMatch(ok.text, /Nothing played/);
});

test('group toggles name a stray target instead of acting', async () => {
  const p = make();
  for (const c of ['.mute @x', '.unmute abc', '.lock nosuch', '.unlock abc']) {
    const r = await say(p, c);
    assert.match(r.text, /takes no target/, c);
    assert.equal(r.action, undefined, c);
  }
  const ok = await say(p, '.mute');
  assert.match(ok.text, /Group muted/);
  assert.ok(ok.action, 'bare .mute still acts');
});
