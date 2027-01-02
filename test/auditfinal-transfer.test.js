import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { optedGroups } from '../src/pulse.js';

const mk = () => { const p = new Peace({ rng: () => 0.1,
  owner: 'owner@s.whatsapp.net' }); return p; };
const say = (p, text, extra = {}) => p.handle({ from: 'u@s.whatsapp.net',
  name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

test('guest transfer scales, season keeps identity only', async () => {
  const p = mk();
  const arena = p.user('u@s.whatsapp.net'); // DM scope = arena
  arena.wallet = 5000000; arena.bank = 9000000; arena.level = 40;
  arena.title = 'Galaxy Boss';
  p.db.groups['g@g.us'] = {};
  const admin = { isAdmin: true };
  await say(p, '.importpolicy allowed guest', admin);
  await say(p, '.importaccount from arena confirm');
  let here = p.db.scopes['group:g@g.us'].users['u@s.whatsapp.net'];
  assert.ok(here.wallet <= 100000);
  assert.equal(here.bank, 0);
  assert.ok(here.level <= 10);
  assert.ok(here.guestUntil > Date.now());
  assert.equal(arena.wallet, 5000000); // source untouched
  // season into another group
  p.db.groups['h@g.us'] = {};
  const sayH = (t, e = {}) => p.handle({ from: 'u@s.whatsapp.net',
    name: 'Peace', chat: 'h@g.us', text: t, isGroup: true, ...e });
  await sayH('.importpolicy allowed season', admin);
  await sayH('.importaccount from arena confirm');
  here = p.db.scopes['group:h@g.us'].users['u@s.whatsapp.net'];
  assert.equal(here.wallet, 0); assert.equal(here.level, 1);
  assert.equal(here.title, 'Galaxy Boss');
});
test('automation kill-switch stops pulse opt-in', async () => {
  const p = mk();
  p.db.groups['g@g.us'] = { worldPulse: true };
  assert.deepEqual(optedGroups(p.db), ['g@g.us']);
  const r = await say(p, '.realm automation off', { isAdmin: true });
  assert.match(r.text, /OFF/);
  assert.deepEqual(optedGroups(p.db), []);
  await say(p, '.realm automation on', { isAdmin: true });
  assert.deepEqual(optedGroups(p.db), ['g@g.us']);
});
