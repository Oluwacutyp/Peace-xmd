import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown/i;

test('trivia/wyrvote: garbage token never starts a question or counts a vote', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.trivia banana')).text, badRe);
  assert.match((await say(p, '.trivia a')).text, badRe, 'answer with no live question named, not started');
  assert.match((await say(p, '.quiz banana')).text, badRe);
  assert.match((await say(p, '.trivia')).text, /Capital of Nigeria/);
  assert.match((await say(p, '.trivia banana')).text, /Unknown option/);
  assert.match((await say(p, '.wyrvote banana')).text, badRe);
  assert.match((await say(p, '.wyrvote')).text, badRe);
  assert.match((await say(p, '.wyrvote a')).text, /Vote counted: option \*A\*/);
  assert.match((await say(p, '.wyrvote b extra')).text, badRe);
});

test('event/worldmode: unknown sub named, trailing token never sets mode', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.event banana')).text, badRe);
  assert.match((await say(p, '.events banana')).text, badRe);
  assert.match((await say(p, '.event')).text, /Spring of Blades|Event:/);
  assert.match((await say(p, '.worldmode banana')).text, badRe);
  assert.match((await say(p, '.worldmode real banana')).text, badRe);
  assert.notEqual(p.db.groups['g@g.us']?.worldMode, 'real', 'trailing token must not set mode');
  assert.match((await say(p, '.worldmode')).text, /WORLD MODE/);
  assert.match((await say(p, '.worldmode galaxy')).text, /Group world mode/);
});

test('storefront/job/constitution: unknown sub or extra token named, doors kept', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.storefront banana')).text, badRe);
  assert.match((await say(p, '.storefront')).text, /STOREFRONT/);
  assert.match((await say(p, '.storefront orders')).text, /orders/i);
  assert.match((await say(p, '.job banana')).text, badRe);
  assert.match((await say(p, '.job')).text, /Shift:/);
  assert.match((await say(p, '.constitution banana')).text, badRe);
  assert.match((await say(p, '.body banana')).text, badRe);
  assert.match((await say(p, '.constitution')).text, /BODY CONSTITUTION/);
});
