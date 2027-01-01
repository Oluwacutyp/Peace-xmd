import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });

test('pack display/action no-arg doors name extra, execute nothing', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.news banana', '.arcade banana', '.alive banana', '.device banana',
    '.totalgc banana', '.foreigners banana', '.requests banana', '.listonline banana',
    '.inactive banana', '.topmembers banana', '.listinactive banana',
    '.sudolist banana', '.banlist banana', '.allvar banana', '.privacy banana',
    '.blocklist banana'])
    assert.match((await say(p, t)).text, /Extra|takes no argument/i, t);
  assert.match((await say(p, '.arcade')).text, /ARCADE/i);
  assert.match((await say(p, '.alive')).text, /alive|Peace/i);
});

test('pack side-effect no-arg doors refuse extra, no action', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.sticker banana', '.toimg banana', '.viewonce banana',
    '.approveall banana', '.rejectall banana', '.pin banana', '.unpin banana',
    '.clearchat banana', '.transcribe banana', '.hdimage banana',
    '.cleartmp banana', '.leavegc banana', '.fullpp banana', '.save banana']) {
    const r = await say(p, t);
    assert.match(r.text, /Extra|takes no argument/i, t);
    assert.ok(!r.action, t);
  }
  const ok = await say(p, '.sticker');
  assert.equal(ok.action?.type, 'sticker');
});
