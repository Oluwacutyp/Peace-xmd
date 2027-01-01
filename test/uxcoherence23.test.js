import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const badRe = /Extra|Usage|not a|nothing|Unknown/i;

test('season: advance/econ trailing token never turns the season', async () => {
  const p = mk(); await say(p, '.wallet');
  const before = (await say(p, '.season')).text;
  assert.match((await say(p, '.season advance banana')).text, badRe);
  assert.match((await say(p, '.event advance 2')).text, badRe);
  assert.equal((await say(p, '.season')).text, before, 'garbage advance must not turn season');
  assert.match((await say(p, '.season econ banana')).text, badRe);
  assert.match((await say(p, '.season econ')).text, /ECONOMIC SEASON/);
  assert.match((await say(p, '.season advance')).text, /Season advanced/);
});

test('help: extra token never shows a command/category page', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.help wallet banana', '.help economy banana', '.help economy 2 banana', '.help all banana'])
    assert.match((await say(p, t)).text, badRe, t);
  assert.match((await say(p, '.help wallet')).text, /\.wallet/);
  assert.match((await say(p, '.help economy 2')).text, /page 2\//);
  assert.match((await say(p, '.help all 2')).text, /page 2\//);
});

test('menu: extra token never shows a category page, page door kept', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.menu economy banana', '.menu economy 2 banana', '.menu all banana', '.menu me banana'])
    assert.match((await say(p, t)).text, badRe, t);
  assert.match((await say(p, '.menu economy 2')).text, /page 2\//);
  assert.match((await say(p, '.menu galaxy 2')).text, /page 2\//);
  assert.match((await say(p, '.menu me')).text, /Ada|menu|Menu/i);
});
