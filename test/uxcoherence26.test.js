import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown|unchanged|not joining|Not valid/i;

test('prefix/autoreact/setvar: trailing named, state unchanged', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.prefix ! banana')).text, badRe);
  assert.equal(p.db.settings.prefix, '.');
  assert.match((await say(p, '.setprefix ! banana')).text, badRe);
  assert.equal(p.db.settings.prefix, '.');
  assert.match((await say(p, '.prefix !')).text, /Prefix is now/);
  assert.equal(p.db.settings.prefix, '!');
  const p2 = mk(); await say(p2, '.wallet');
  assert.match((await say(p2, '.autoreact ❤️ banana')).text, badRe);
  assert.equal(p2.db.settings.autoreact ?? null, null);
  assert.match((await say(p2, '.autoreact ❤️')).text, /Auto-react/);
  assert.match((await say(p2, '.autoreact off banana')).text, badRe);
  assert.equal(p2.db.settings.autoreact, '❤️');
  assert.match((await say(p2, '.setvar prefix on banana')).text, badRe);
  assert.equal(p2.db.settings.prefix, '.');
  assert.match((await say(p2, '.setvar prefix abc')).text, badRe);
  assert.match((await say(p2, '.setvar autoread false')).text, /false/);
});

test('clearsession/joingc: trailing never executes', async () => {
  const p = mk(); await say(p, '.wallet');
  const r = await say(p, '.clearsession confirm banana');
  assert.doesNotMatch(r.text, /Clearing session/);
  assert.equal(r.action ?? null, null);
  const r2 = await say(p, '.joingc banana extra');
  assert.match(r2.text, badRe);
  assert.equal(r2.action ?? null, null);
  const r3 = await say(p, '.joingc https://chat.whatsapp.com/AbC123');
  assert.equal(r3.action?.type, 'joinGroup');
});

test('single-value tools: trailing/unknown named, doors kept', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.agecalc 2000-01-01 banana')).text, badRe);
  assert.match((await say(p, '.agecalc 2000-01-01')).text, /Age:/);
  assert.match((await say(p, '.doa banana')).text, badRe);
  assert.match((await say(p, '.doa eating')).text, /Dua before eating/);
  assert.match((await say(p, '.jid banana')).text, badRe);
  assert.match((await say(p, '.jid')).text, /Chat:/);
  assert.match((await say(p, '.musicstyles banana')).text, badRe);
  assert.match((await say(p, '.musicstyles')).text, /Music styles/);
  assert.match((await say(p, '.env mode banana')).text, badRe);
  assert.match((await say(p, '.env mode')).text, /mode =/);
  assert.match((await say(p, '.unit 5 km mi banana')).text, badRe);
  assert.match((await say(p, '.unit 5 km mi')).text, /3.107/);
  assert.match((await say(p, '.unb64 aGVsbG8= banana')).text, badRe);
  assert.match((await say(p, '.unb64 aGVsbG8=')).text, /hello/);
  assert.match((await say(p, '.getcmd menu banana')).text, badRe);
  assert.match((await say(p, '.getcmd menu')).text, /menu/);
});
