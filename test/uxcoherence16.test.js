import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const extraRe = /Extra|nothing changed|Usage/i;

test('fungames live doors: bare/trailing never reroll, accept, drop or start', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.riddle banana')).text, extraRe);
  assert.equal(p.db.games?.['g@g.us']?.riddle, undefined, 'unknown arg started riddle');
  await say(p, '.riddle');
  const live = p.db.games['g@g.us'].riddle;
  assert.ok(live, 'riddle live');
  assert.match((await say(p, '.riddle')).text, /already|live|answer|hint/i);
  assert.equal(p.db.games['g@g.us'].riddle, live, 'bare riddle rerolled live round');
  assert.match((await say(p, '.riddle hint banana')).text, extraRe);
  assert.equal(p.db.games['g@g.us'].riddle, live);
  assert.match((await say(p, '.riddle new banana')).text, extraRe);
  assert.equal(p.db.games['g@g.us'].riddle, live, 'trailing new rerolled');
  assert.match((await say(p, '.riddle hint')).text, /Hint/i);
  // emojiguess same family
  await say(p, '.emojiguess');
  const emoji = p.db.games['g@g.us'].emoji;
  await say(p, '.emojiguess');
  assert.equal(p.db.games['g@g.us'].emoji, emoji, 'bare emojiguess rerolled');
  // wordle trailing new
  await say(p, '.wordle');
  const w = p.db.games['g@g.us'].wordle;
  assert.match((await say(p, '.wordle new banana')).text, extraRe);
  assert.equal(p.db.games['g@g.us'].wordle, w);
  assert.match((await say(p, '.wordle new')).text, /WORDLE/i);
  // connect4 trailing challenge/accept/drop
  const b = { from: 'b@s.whatsapp.net', name: 'Bee' };
  assert.match((await say(p, '.connect4 @b 500 banana', { mentions: ['b@s.whatsapp.net'] })).text, extraRe);
  assert.equal(p.db.games['g@g.us'].c4, undefined, 'trailing challenge created match');
  await say(p, '.connect4 @b 500', { mentions: ['b@s.whatsapp.net'] });
  assert.match((await say(p, '.connect4 accept banana', b)).text, extraRe);
  assert.equal(p.db.games['g@g.us'].c4.state, 'pending', 'trailing accept escrowed');
  await say(p, '.connect4 accept', b);
  assert.equal(p.db.games['g@g.us'].c4.state, 'live');
  assert.match((await say(p, '.connect4 3 banana')).text, extraRe);
  assert.ok(p.db.games['g@g.us'].c4.board.every(r => r.every(c => !c)), 'trailing drop played');
  await say(p, '.connect4 3');
  assert.ok(p.db.games['g@g.us'].c4.board.some(r => r.some(Boolean)), 'valid drop unchanged');
  // hotpotato trailing join/start/pass
  assert.match((await say(p, '.hotpotato join banana')).text, extraRe);
  assert.equal(p.db.games['g@g.us'].hotpotato, undefined);
  await say(p, '.hotpotato join'); await say(p, '.hotpotato join', b);
  assert.match((await say(p, '.hotpotato start banana')).text, extraRe);
  assert.equal(p.db.games['g@g.us'].hotpotato.state, 'lobby');
  await say(p, '.hotpotato start');
  const holder = p.db.games['g@g.us'].hotpotato.holder;
  const other = holder === 'a@s.whatsapp.net' ? 'b@s.whatsapp.net' : 'a@s.whatsapp.net';
  const holderCtx = holder === 'a@s.whatsapp.net' ? {} : b;
  assert.match((await say(p, '.hotpotato pass @x banana', { ...holderCtx, mentions: [other] })).text, extraRe);
  assert.equal(p.db.games['g@g.us'].hotpotato.holder, holder, 'trailing pass moved potato');
});

test('toggle doors: unknown/trailing words change nothing', async () => {
  const p = mk(); await say(p, '.wallet');
  const s = () => p.db.settings;
  for (const t of ['.logger banana', '.logger on banana', '.self on banana',
    '.chatbot on banana', '.autoreply on banana', '.statussaver on banana',
    '.selfreply on banana'])
    assert.match((await say(p, t)).text, extraRe, t);
  assert.ok(!s().logger && s().mode !== 'self' && !s().chatbotpm &&
    s().autoreply !== true && !s().statussaver && !s().selfreply,
    'a trailing toggle changed settings');
  for (const t of ['.antivv on banana', '.autosticker on banana', '.mediavault off banana'])
    assert.match((await say(p, t)).text, extraRe, t);
  const g = p.db.groups['g@g.us'] || {};
  assert.ok(!g.antiviewonce && !g.autosticker && g.mediavault !== 'off',
    'a trailing group toggle changed settings');
  p.db.mediaVault = { 'g@g.us': [{ id: 'x1', kind: 'photo', at: 1, from: 'a@s.whatsapp.net', name: 'Ada', caption: '' }] };
  assert.match((await say(p, '.mediavault purge all banana')).text, extraRe);
  assert.equal(p.db.mediaVault['g@g.us'].length, 1, 'trailing purge emptied vault');
  // valid doors unchanged
  assert.match((await say(p, '.logger on')).text, /Logger on/i);
  assert.match((await say(p, '.logger off')).text, /Logger off/i);
  assert.match((await say(p, '.self on')).text, /Self mode on/i);
  assert.match((await say(p, '.self off')).text, /Self mode off/i);
  assert.match((await say(p, '.chatbot on')).text, /Chatbot on/i);
  assert.match((await say(p, '.antivv on')).text, /Anti view-once.*on/i);
  assert.match((await say(p, '.autosticker on')).text, /Auto-sticker on/i);
  assert.match((await say(p, '.statussaver on')).text, /Status saver on/i);
  assert.match((await say(p, '.selfreply on')).text, /Self-reply \*on\*/i);
  assert.match((await say(p, '.mediavault off')).text, /Media vault \*OFF\*/i);
  assert.match((await say(p, '.autoreply off')).text, /Auto-reply off/i);
});
