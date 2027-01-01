import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });

test('remaining no-arg action doors name extra, execute nothing', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.resetlink banana', '.vcf banana', '.squidjoin banana',
    '.lawyer banana', '.breakup banana', '.acceptpartner banana',
    '.rejectpartner banana'])
    assert.match((await say(p, t)).text, /Extra|takes no argument|takes no target/i, t);
  assert.match((await say(p, '.wallet')).text, /100,000/);
  // valid doors unchanged
  assert.match((await say(p, '.resetlink')).text, /Invite link reset/i);
  assert.match((await say(p, '.lawyer')).text, /Lawyer/i);
});

test('remaining no-arg display doors name extra', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.gamestats banana', '.topgames banana', '.myaccounts banana',
    '.fbanlist banana', '.fedlog banana', '.community banana',
    '.permissions banana', '.rankxp banana', '.listfilters banana',
    '.partner banana', '.friends banana', '.guide banana', '.menu2 banana',
    '.creator banana', '.tagme banana', '.getschedule banana',
    '.mystats banana', '.sjoin banana'])
    assert.match((await say(p, t)).text, /Extra|takes no argument/i, t);
  assert.match((await say(p, '.gamestats')).text, /GAME STATS/i);
  assert.match((await say(p, '.partner')).text, /Single|Partner/i);
});
