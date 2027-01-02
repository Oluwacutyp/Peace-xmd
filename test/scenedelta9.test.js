// Scene-delta-door calm/regroup/cooldown: a refusal is a scene with
// an exact clock, not a database print — seconds-true remaining
// under the hour, why the wait exists, what the next rung costs,
// and a door that still works (never a dead generic door).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { regroupRefusal, calmRefusal, waitText } from '../src/regroup.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [B], ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
function arm(p) {
  const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  for (const u of [a, b]) { u.created = Date.now() - 72 * 3600e3; u.attackedFirst = true; }
  a.units = { militant: 20 }; a.wallet = 1000000; b.wallet = 2000000;
  return { a, b };
}

test('scenedelta9: regroup/calm refusals name exact seconds, why, next rung', async () => {
  // Unit exactness: 3m30s is not "4m".
  assert.equal(waitText(3 * 60000 + 30000), '3m 30s');
  assert.equal(waitText(45000), '45s');
  const now = Date.now();
  const u = { name: 'Ada', regroup: { streak: 2, ladderMin: 4, travelMin: 2,
    readyAt: now + 3 * 60000 + 30000 } };
  const rr = regroupRefusal(u, now);
  assert.match(rr, /3m 30s left/);
  assert.match(rr, /4m.*\+.*2m|regroup 4m \+ return run 2m/); // why: ladder + run
  assert.match(rr, /16m/);                                    // next rung named
  assert.doesNotMatch(rr, /[Ff]aster troops\/cars shorten/);  // fixed clock, no fake lever
  const t = { name: 'Bola', calm: { streak: 2, until: now + 2 * 60000 + 15000 } };
  const cr = calmRefusal(t, now);
  assert.match(cr, /2m 15s left/);
  assert.match(cr, /16m/);                                    // next hit extends to cap rung
  // Live clash doors commit, quick-menu mirrors.
  const p = make(); const { a } = arm(p);
  a.regroup = { streak: 2, ladderMin: 4, travelMin: 2, readyAt: Date.now() + 210000 };
  const r = await say(p, '.clash @Bola');
  assert.match(r.text, /3m (29|30)s left/);
  assert.ok(ids(r).includes('.trainall'), 'train door commits while regrouping');
  assert.ok(rows(r).includes('.trainall'), 'quick-menu select-and-apply row');
  assert.ok(!ids(r).includes('.hq'), 'no generic hq door');
});

test('scenedelta9: calm live refusal offers rival door, not generic hq', async () => {
  const p = make(); const { b } = arm(p);
  b.calm = { streak: 1, until: Date.now() + 135000 };
  const r = await say(p, '.clash @Bola');
  assert.match(r.text, /calm window/);
  assert.match(r.text, /2m (14|15)s left/);
  assert.ok(ids(r).includes('.leaderboard'), 'rival-your-size door');
  assert.ok(rows(r).includes('.leaderboard'), 'quick-menu rival row');
  assert.ok(!ids(r).includes('.hq'), 'no generic hq door');
});

test('scenedelta9: daily/weekly/rent name exact clock, amount waiting, working door', async () => {
  const p = make(); const { a } = arm(p);
  a.last.daily = Date.now() - (20 * 3600e3 - (5 * 3600e3 + 3 * 60000 + 30000));
  const d = await say(p, '.daily', { mentions: [] });
  assert.match(d.text, /Daily in 5h 3m/);
  assert.match(d.text, /₦110,000/);                 // amount waiting (100k + Lv1 10k)
  assert.match(d.text, /ready/i);                   // ready clock survives
  assert.ok(ids(d).includes('.work'), 'work door still works');
  assert.ok(rows(d).includes('.work'), 'quick-menu work row');
  assert.ok(!ids(d).includes('.daily'), 'no dead daily door');
  a.last.weekly = Date.now() - (7 * 86400e3 - (26 * 3600e3 + 30 * 60000));
  const w = await say(p, '.weekly', { mentions: [] });
  assert.match(w.text, /Weekly in 26h 30m/);
  assert.match(w.text, /₦800,000/);
  a.land = { yaba: 2 };                             // gross 18,000, tax 10%
  a.last.rent = Date.now() - (20 * 3600e3 - (2 * 3600e3 + 10 * 60000));
  const rent = await say(p, '.rent', { mentions: [] });
  assert.match(rent.text, /Rent again in 2h 10m/);
  assert.match(rent.text, /₦18,000/);               // gross waiting named
  assert.ok(ids(rent).includes('.work') || ids(rent).includes('.daily') === false,
    'a working door, not the dead rent door');
  assert.ok(!ids(rent).includes('.rent'), 'no dead rent door');
});

test('scenedelta9: labour/work cooldowns exact, no dead meanwhile door; jail/icu exact', async () => {
  const p = make(); const { a } = arm(p);
  a.items = { pickaxe: 1, rod: 1 };
  a.last.mine = Date.now() - (3600e3 - 12 * 60000 - 30000);
  const m = await say(p, '.mine', { mentions: [] });
  assert.match(m.text, /12m (29|30)s/);
  assert.match(m.text, /mine|pickaxe/i);
  assert.ok(ids(m).includes('.fish'), 'other labour door still works');
  assert.ok(!ids(m).includes('.mine'), 'no dead mine door');
  // Work cooling AND daily cooling: meanwhile must not offer dead .daily.
  a.last.work = Date.now() - (3600e3 - 20 * 60000);
  a.last.daily = Date.now() - 3600e3;
  const wk = await say(p, '.work', { mentions: [] });
  assert.match(wk.text, /20m/);
  assert.ok(!ids(wk).includes('.daily'), 'daily is cooling too — no dead door');
  assert.ok(!ids(wk).includes('.work'), 'no dead work door');
  // Jail: exact seconds + bail commit door.
  a.jailUntil = Date.now() + 7 * 60000 + 30000; a.jailBail = 50000;
  const j = await say(p, '.work', { mentions: [] });
  assert.match(j.text, /7m (29|30)s left/);
  assert.ok(ids(j).includes('.court bail'), 'bail door commits');
  delete a.jailUntil;
  a.icuUntil = Date.now() + 4 * 60000 + 15000;
  const icu = await say(p, '.work', { mentions: [] });
  assert.match(icu.text, /4m (14|15)s left/);
  assert.ok(ids(icu).includes('.icu discharge'), 'discharge door commits');
});
