import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });

test('careers/workloops/living no-arg doors name extra, execute nothing', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const t of ['.career banana', '.clockin banana', '.paycheck banana',
    '.resign banana', '.activeworks banana', '.depositall banana', '.club banana',
    '.crafts banana', '.mastery banana', '.craftsmen banana', '.world banana',
    '.supply banana', '.nextmove banana', '.mycareer banana', '.clock banana',
    '.payslip banana', '.salary banana', '.quitjob banana', '.depall banana',
    '.supplychain banana', '.produce banana'])
    assert.match((await say(p, t)).text, /Extra|takes no argument/i, t);
  // nothing deposited/spent by the refused doors above
  assert.match((await say(p, '.wallet')).text, /100,000/);
  assert.match((await say(p, '.club')).text, /PEACE CLUB/i);
  assert.match((await say(p, '.world')).text, /world|market/i);
});
