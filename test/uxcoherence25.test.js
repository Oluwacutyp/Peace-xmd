import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown/i;

test('toggles/privacy: trailing token named, state unchanged', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.antibot on banana')).text, badRe);
  assert.notEqual(p.db.groups['g@g.us']?.antibot, true, 'trailing token must not set antibot');
  assert.match((await say(p, '.bangroup on banana')).text, badRe);
  assert.notEqual(p.db.groups['g@g.us']?.bangroup, true, 'trailing token must not ban group');
  assert.match((await say(p, '.antibot on')).text, /on\./);
  assert.equal(p.db.groups['g@g.us']?.antibot, true);
  assert.match((await say(p, '.mypp all banana')).text, badRe);
  assert.match((await say(p, '.lastseen all banana')).text, badRe);
  assert.match((await say(p, '.mypp contacts')).text, /contacts/);
  assert.match((await say(p, '.getvar mode banana')).text, badRe);
  assert.match((await say(p, '.getvar mode')).text, /mode =/);
});

test('wcg/wordle: garbage token never starts a game', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.wcg banana')).text, badRe);
  assert.match((await say(p, '.wcg egg')).text, badRe, 'word with no live chain named, not started');
  assert.match((await say(p, '.wcg')).text, /Word Chain\* started/);
  assert.match((await say(p, '.wcg egg banana')).text, badRe);
  assert.match((await say(p, '.wcg egg')).text, /✅/);
  const p2 = mk(); await say(p2, '.wallet');
  assert.match((await say(p2, '.wordle banana')).text, badRe);
  assert.match((await say(p2, '.wordle crane')).text, badRe, 'guess with no live game named, not started');
  assert.match((await say(p2, '.wordle')).text, /WORDLE/);
  assert.match((await say(p2, '.wordle crane')).text, /Tries left: 5/);
});

test('no-arg doors: extra token named, doors kept', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const c of ['ocr', 'update', 'shayari'])
    assert.match((await say(p, `.${c} banana`)).text, badRe, `.${c} banana named`);
  assert.match((await say(p, '.shayari')).text, /Shayari/);
  assert.match((await say(p, '.setpp banana')).text, badRe);
  assert.match((await say(p, '.setpp group')).text, /updating/);
  assert.match((await say(p, '.getjid banana')).text, badRe);
  assert.match((await say(p, '.getjid group')).text, /Group JID/);
  assert.match((await say(p, '.getjid')).text, /JID:/);
});
