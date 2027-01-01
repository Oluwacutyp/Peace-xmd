// UX coherence 4: unknown game/tool args are named, never silently
// swapped for a new game, a first letter, a wrong answer, a medium
// round, a clamped password, or house page 1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });

test('ttt/hangman garbage never starts or plays a substituted move', async () => {
  const p = make();
  let r = await say(p, '.ttt banana');
  assert.match(r.text, /Unknown .*banana/); assert.match(r.text, /no game was started/);
  r = await say(p, '.ttt'); assert.match(r.text, /Your move/);
  r = await say(p, '.ttt 5abc');
  assert.match(r.text, /Usage: \.ttt/); assert.doesNotMatch(r.text, /X/);
  r = await say(p, '.ttt 5'); assert.match(r.text, /X/);
  const q = make();
  r = await say(q, '.hangman banana');
  assert.match(r.text, /Unknown .*banana/); assert.match(r.text, /no game was started/);
  r = await say(q, '.hangman'); assert.match(r.text, /Hangman/);
  r = await say(q, '.hangman abc');
  assert.match(r.text, /Usage: \.hangman/); assert.doesNotMatch(r.text, /Tried: a/);
  r = await say(q, '.hangman a'); assert.match(r.text, /Tried: a/);
});

test('trivia unknown option keeps the question; scramble unknown tier named', async () => {
  const p = make();
  const start = await say(p, '.trivia');
  assert.match(start.text, /answer \.trivia/);
  let r = await say(p, '.trivia z');
  assert.match(r.text, /Unknown option .*z/); assert.doesNotMatch(r.text, /Wrong\. Answer/);
  r = await say(p, '.trivia b'); // same question still live (rng .5 bank pick)
  assert.match(r.text, /Correct|Wrong\. Answer/);
  const q = make();
  r = await say(q, '.scramble banana');
  assert.match(r.text, /Unknown tier .*banana/); assert.match(r.text, /no round was started/);
  r = await say(q, '.scramble easy'); assert.match(r.text, /Easy/);
});

test('password/house unknown args named, valid doors unchanged', async () => {
  const p = make();
  for (const c of ['.password abc', '.password 4', '.password 999', '.password 16abc']) {
    const r = await say(p, c);
    assert.match(r.text, /Usage: \.password/, c);
  }
  let r = await say(p, '.password');
  assert.equal(r.text.replace('🔐 ', '').length, 16);
  r = await say(p, '.password 8');
  assert.equal(r.text.replace('🔐 ', '').length, 8);
  for (const c of ['.house banana', '.house 99', '.house 0']) {
    const h = await say(p, c);
    assert.match(h.text, /Unknown page/, c);
  }
  r = await say(p, '.house'); assert.doesNotMatch(r.text, /Unknown page/);
  r = await say(p, '.house 2'); assert.doesNotMatch(r.text, /Unknown page/);
});
