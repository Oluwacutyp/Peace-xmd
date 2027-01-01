import test from 'node:test';
import assert from 'node:assert/strict';
import { parseVoiceWave, buildAudioMessage, ETERNAL_SECONDS } from '../src/voicewave.js';
import { Peace, goldName } from '../src/engine.js';

test('voicewave default duration is real, eternal only on request', () => {
  assert.equal(parseVoiceWave('shango').eternal, false);
  assert.equal(parseVoiceWave('shango eternal').eternal, true);
  const am = buildAudioMessage({ seconds: 99 }, 'shango', false, 3);
  assert.equal(am.seconds, 3);
  assert.equal(buildAudioMessage({}, 'shango', true, 3).seconds, ETERNAL_SECONDS);
});

test('bank/balance text distinct from wallet', async () => {
  const e = new Peace({}); e.user('2@s.whatsapp.net','Ada');
  const ctx = { from: '2@s.whatsapp.net', chat: '2@s.whatsapp.net', name: 'Ada' };
  const w = await e.handle({ ...ctx, text: '.wallet' });
  const b = await e.handle({ ...ctx, text: '.bank' });
  assert.notEqual(b.text, w.text);
  assert.match(b.text, /GALAXY BANK|Bank balance/i);
  assert.match(b.text, /Liquid/);
  assert.doesNotMatch(b.text, /GALAXY WALLET/);
});

test('leaderboard names never undefined/Player duplicates', async () => {
  assert.notEqual(goldName({ name: 'undefined' }), 'undefined');
  const e = new Peace({}); e.user('2@s.whatsapp.net','Ada');
  Object.assign(e.user('111@s.whatsapp.net',''),{name:'Player',wallet:5000,bank:0,level:2});
  Object.assign(e.user('222@s.whatsapp.net',''),{name:'',wallet:4000,bank:0,level:1});
  Object.assign(e.user('333@s.whatsapp.net',''),{name:'undefined',wallet:3000,bank:0,level:undefined});
  const r = await e.handle({ from: '111@s.whatsapp.net', chat: 'g@g.us', name: '', text: '.leaderboard' });
  assert.doesNotMatch(r.text, /undefined|Lv undefined/);
  assert.doesNotMatch(r.text, /\bPlayer\b/);
  const names = [...r.text.matchAll(/^\d+\. (.+?) —/gm)].map(m => m[1]);
  assert.equal(new Set(names).size, names.length, names.join('|'));
});
