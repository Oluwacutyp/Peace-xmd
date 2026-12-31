import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerChoices, resolveReaction, resolvePollVote, REACTION_KEYS } from '../src/choices.js';
import { naturalRoute, fuzzySuggest } from '../src/corepack.js';
import { Peace } from '../src/engine.js';

test('reaction 1-4 routes choice cmd once per user, expiry + owner lock', () => {
  const db = {};
  registerChoices(db, 'm1', { chat: 'g@g.us', options: [
    { label: 'A', cmd: '.trivia a' }, { label: 'B', cmd: '.trivia b' }] });
  assert.equal(resolveReaction(db, 'm1', REACTION_KEYS[1], 'u1@s.whatsapp.net'), '.trivia b');
  assert.equal(resolveReaction(db, 'm1', REACTION_KEYS[0], 'u1@s.whatsapp.net'), null); // double-tap guard
  assert.equal(resolveReaction(db, 'm1', '', 'u2@s.whatsapp.net'), null); // reaction removed
  registerChoices(db, 'm2', { chat: 'g@g.us', owner: 'owner@s.whatsapp.net',
    options: [{ label: '1', cmd: '.story 1' }] });
  assert.equal(resolveReaction(db, 'm2', REACTION_KEYS[0], 'other@s.whatsapp.net'), null);
  assert.equal(resolveReaction(db, 'm2', REACTION_KEYS[0], 'owner@s.whatsapp.net'), '.story 1');
  registerChoices(db, 'm3', { chat: 'g@g.us', ttlMs: -1, options: [{ label: 'x', cmd: '.menu' }] });
  assert.equal(resolveReaction(db, 'm3', REACTION_KEYS[0], 'u@s.whatsapp.net'), null);
});

test('poll vote routes first vote only', () => {
  const db = {};
  registerChoices(db, 'p1', { chat: 'g@g.us', poll: true, options: [
    { label: 'Beach', cmd: '.wyrvote beach' }, { label: 'Mountains', cmd: '.wyrvote mountains' }] });
  assert.equal(resolvePollVote(db, 'p1', ['Mountains'], 'u1@s.whatsapp.net'), '.wyrvote mountains');
  assert.equal(resolvePollVote(db, 'p1', ['Beach'], 'u1@s.whatsapp.net'), null);
});

test('natural router: anime airing + arg capture, manipulation untouched', () => {
  assert.deepEqual(naturalRoute('when does Frieren air next?'),
    { cmd: 'wheretowatch', arg: 'Frieren' });
  assert.equal(fuzzySuggest('walet', ['wallet', 'daily']), 'wallet');
});

test('trivia/story/fuzzy replies carry choices+buttons', async () => {
  const p = new Peace({ owner: 'o@s.whatsapp.net' });
  const t = await p.handle({ from: 'u@s.whatsapp.net', chat: 'g@g.us', isGroup: true, text: '.trivia' });
  assert.equal(t.choices.length, 4);
  assert.match(t.choices[0].cmd, /^\.trivia a$/);
  const f = await p.handle({ from: 'u@s.whatsapp.net', chat: 'g@g.us', isGroup: true, text: '.walet' });
  assert.ok(f.buttons.some(x => (x.id || x) === '.wallet'));
  const s = await p.handle({ from: 'u@s.whatsapp.net', chat: 'g@g.us', isGroup: true, text: '.story' });
  assert.ok(s.choices?.length >= 2 && s.choiceOwner === 'u@s.whatsapp.net');
});
