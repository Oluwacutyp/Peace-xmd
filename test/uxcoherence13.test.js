import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });

test('jianghu/novel no-arg doors name extra, execute nothing', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.galaxy banana', '.cultivator banana', '.cultivate banana',
    '.breakthrough banana', '.explore banana', '.contracts banana', '.cook banana',
    '.aura banana', '.hiddenquest banana', '.transform banana', '.evolve banana',
    '.attrs banana', '.quests banana', '.shift banana', '.worktable banana',
    '.manasteel banana', '.jianghu banana', '.meditate banana'])
    assert.match((await say(p, t)).text, /Extra|takes no argument/i, t);
  // nothing spent/gained by the refused doors above
  assert.match((await say(p, '.wallet')).text, /100,000/);
  assert.match((await say(p, '.galaxy')).text, /GALAXY/i);
  assert.match((await say(p, '.cultivate')).text, /Qi circulates/i);
});
