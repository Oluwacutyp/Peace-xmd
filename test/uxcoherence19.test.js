import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown/i;

test('focus/find/menustyle: trailing or garbage never sets a setting', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.focus yoruba banana', '.focus banana', '.focus me yoruba banana', '.focus me off banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(p.db.groups['g@g.us']?.emphasis, undefined, t);
    assert.equal(p.db.personalFocus?.['a@s.whatsapp.net'], undefined, t);
  }
  assert.match((await say(p, '.focus yoruba')).text, /Group focus set: YORUBA/);
  assert.equal(p.db.groups['g@g.us'].emphasis, 'yoruba');
  for (const t of ['.find mode off banana', '.find mode banana']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(p.db.groups['g@g.us']?.finder, undefined, t);
  }
  assert.match((await say(p, '.find mode off')).text, /Finder mode: \*off\*/);
  assert.equal(p.db.groups['g@g.us'].finder, 'off');
  for (const t of ['.menustyle 2abc', '.menustyle 2 banana', '.menustyle 2 group banana', '.menustyle banana', '.menustyle 9']) {
    assert.match((await say(p, t)).text, badRe, t);
    assert.equal(p.db.groups['g@g.us']?.menuStyle, undefined, t);
  }
  assert.match((await say(p, '.menustyle 2')).text, /Your menu: \*2 Full\*/);
  assert.match((await say(p, '.menustyle 3 group')).text, /Group menu default: \*3 Card\*/);
  assert.equal(p.db.groups['g@g.us'].menuStyle, 3);
});

test('season/lore/heist: extra token never shows map or attempts a raid', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.season banana', '.lore banana', '.heist lagos banana', '.heist banana', '.heist enugu a b']) {
    assert.match((await say(p, t)).text, badRe, t);
  }
  assert.match((await say(p, '.season')).text, /GALAXY SEASON/);
  assert.match((await say(p, '.lore')).text, /GALAXY SEASON/);
  assert.match((await say(p, '.heist lagos')).text, /Marina Star Vault|Heist|weapon/i);
  assert.match((await say(p, '.heist enugu')).text, /riddle|Enugu|level|weapon/i);
});
