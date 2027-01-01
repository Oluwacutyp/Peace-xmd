import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, from='a@s.whatsapp.net', mentions=[]) => await p.handle({ from, name: from[0].toUpperCase(), chat:'g@g.us', text, mentions });
const rich = async () => { const p=new Peace({rng:()=>0.5}); await say(p,'.wallet'); const u=p.db.users['a@s.whatsapp.net']; u.wallet=10000000; return [p,u]; };

test('guess/hangman/trivia trailing token plays nothing, valid doors unchanged', async () => {
  const [p,u]=await rich();
  await say(p,'.guess'); const g=p.db.groups?.['g@g.us']||p.db.chats?.['g@g.us'];
  // find game state via behaviour: trailing guess must not burn try
  assert.match((await say(p,'.guess 50 banana')).text,/Extra|nothing|no try/i);
  assert.match((await say(p,'.guess quit banana')).text,/Extra|nothing|still/i);
  assert.match((await say(p,'.guess 50')).text,/Higher|Lower|Correct/);
  await say(p,'.hangman');
  assert.match((await say(p,'.hangman a banana')).text,/Extra|nothing|no guess/i);
  assert.match((await say(p,'.hangman new banana')).text,/Extra|nothing/i);
  assert.match((await say(p,'.hangman a')).text,/Hangman|already|win|Hanged|wrong/i);
  await say(p,'.trivia');
  assert.match((await say(p,'.trivia a banana')).text,/Extra|nothing|still live/i);
  assert.match((await say(p,'.trivia a')).text,/Correct|Wrong/);
});

test('ttt trailing token moves/escrows nothing', async () => {
  const [p,u]=await rich();
  await say(p,'.wallet','b@s.whatsapp.net'); const b=p.db.users['b@s.whatsapp.net']; b.wallet=1000000;
  assert.match((await say(p,'.ttt @b 100 banana','a@s.whatsapp.net',['b@s.whatsapp.net'])).text,/Extra|nothing/i);
  await say(p,'.ttt @b 100','a@s.whatsapp.net',['b@s.whatsapp.net']);
  assert.match((await say(p,'.ttt accept banana','b@s.whatsapp.net')).text,/Extra|nothing/i);
  assert.equal(u.wallet,10000000); assert.equal(b.wallet,1000000);
  assert.match((await say(p,'.ttt decline banana','b@s.whatsapp.net')).text,/Extra|nothing/i);
  assert.match((await say(p,'.ttt accept','b@s.whatsapp.net')).text,/LIVE/);
  assert.match((await say(p,'.ttt 5 banana')).text,/Extra|nothing|no move/i);
  assert.match((await say(p,'.ttt 5')).text,/ttt/);
});

test('ttt solo new/move trailing restarts nothing', async () => {
  const [p]=await rich();
  await say(p,'.ttt'); await say(p,'.ttt 5');
  assert.match((await say(p,'.ttt new banana')).text,/Extra|nothing/i);
  assert.match((await say(p,'.ttt 1 banana')).text,/Extra|nothing|no move/i);
});
