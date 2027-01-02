// Scene-delta-door narration seed: a status reply a database could
// print fails. Scene + what changed/what it guards + what is now
// possible or at risk + a committing door, zero-token prewritten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, qiNeed } from '../src/jianghu.js';

const G = '123@g.us', A = '234801@s.whatsapp.net', B = '234802@s.whatsapp.net';
const mk = () => new Peace({ owner: '234800@s.whatsapp.net', rng: () => 0.5 });
const say = (p, text, extra = {}) =>
  p.handle({ from: A, name: 'Ada', chat: G, text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);

test('scenedelta: anti-delete status narrates guard, risk, commit door + quick-menu', async () => {
  const p = mk();
  const off = await say(p, '.antidelete status');
  assert.doesNotMatch(off.text, /nothing changed/);
  assert.match(off.text, /off/i);
  assert.match(off.text, /delete/i);            // what slips through
  assert.match(off.text, /gone|unseen|no trace|exposed/i); // at risk
  assert.ok(ids(off).includes('.antidelete on'), 'commit door on');
  assert.ok(rows(off).includes('.antitag on') || rows(off).includes('.antitag off'),
    'quick-menu beyond shop: protection flips selectable');
  const on = await say(p, '.antidelete on');
  assert.match(on.text, /on/);
  assert.match(on.text, /repost/i);              // consequence now live
  assert.match(on.text, /now|from here/i);       // delta, not a receipt
  const status = await say(p, '.antidelete status');
  assert.doesNotMatch(status.text, /nothing changed/);
  assert.match(status.text, /guard|watch/i);     // scene
  assert.match(status.text, /repost/i);
  assert.match(status.text, /off/i);             // risk of turning off named
  assert.ok(ids(status).includes('.antidelete off'), 'commit door off');
  const down = await say(p, '.antidelete off');
  assert.match(down.text, /off/);
  assert.match(down.text, /gone|unseen|no trace|exposed/i); // what was just lost
});

test('scenedelta: rankxp narrates reign, rival gap, next-level distance, doors', async () => {
  const p = mk();
  await say(p, 'warmup');
  p.db.groups[G].activity = {
    [A]: { count: 446, last: 1 }, [B]: { count: 500, last: 1 },
    '234803@s.whatsapp.net': { count: 100, last: 1 } };
  const r = await say(p, '.rankxp'); // this message counts: 447
  assert.match(r.text, /rank #2\/3/);
  assert.match(r.text, /447 msgs/);
  assert.match(r.text, /Lv7/);
  assert.match(r.text, /234802/);                // rival above named
  assert.match(r.text, /53/);                    // gap to the rival
  assert.match(r.text, /43/);                    // msgs to Lv8 (490)
  assert.match(r.text, /Lv8/);
  assert.ok(ids(r).includes('.topmembers'), 'door to the full board');
  assert.ok(rows(r).length >= 2, 'quick-menu rows beyond shop');
});

test('scenedelta: cultivator narrates bottleneck distance, negatives, state door', async () => {
  const p = mk(); p.db.realmLinks[G] = 'arena';
  const u = p.user(A), j = ensureJ(u);
  j.qi = qiNeed(j); j.sect = null; j.weapon = null; j.armor = null;
  const full = await say(p, '.cultivator');
  assert.match(full.text, /bottleneck|breakthrough/i); // scene, not fields
  assert.match(full.text, /full|ready/i);
  assert.match(full.text, /wanderer|no sect|sect.*join|join.*sect/i);
  assert.match(full.text, /bare hands/i);
  assert.match(full.text, /vulnerab|unarm|no blade|empty hands/i);
  assert.ok(ids(full).includes('.breakthrough'),
    'state-aware committing door at full qi, not cultivate');
  assert.ok(rows(full).includes('.sect') || rows(full).includes('.forge'),
    'quick-menu: sect/forge selectable');
  j.qi = Math.max(0, qiNeed(j) - 25);
  const near = await say(p, '.cultivator');
  assert.match(near.text, /25 qi/);              // distance to the gate
  assert.ok(ids(near).includes('.cultivate'), 'cultivate door below full qi');
});
