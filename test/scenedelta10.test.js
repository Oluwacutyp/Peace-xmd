// Scene-delta-door ceil clocks: respect/import/nuke/worldsim/
// careers/finder refusals name the exact remaining second, why the
// clock exists, what waits behind it, and a door that still works —
// never "tomorrow", a window instead of a remaining, a ceil hour,
// or "a few seconds" a database could print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net', G = 'g@g.us';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [B], ...extra });
const grp = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: G,
  text, isGroup: true, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3, D = 864e5;
function arm(p) {
  const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  for (const u of [a, b]) { u.created = Date.now() - 72 * H; u.attackedFirst = true; }
  a.wallet = 1000000; b.wallet = 2000000;
  return { a, b };
}

test('scenedelta10: respect exact clock not tomorrow; finder exact seconds', async () => {
  const p = make(); const { a } = arm(p);
  a.last.respect = Date.now() - (20 * H - (19 * H + 30 * 60000 + 30000));
  const r = await dm(p, '.respect @Bola');
  assert.match(r.text, /19h 30m (29|30)s/);        // exact, not "tomorrow"
  assert.doesNotMatch(r.text, /again tomorrow/i);
  assert.match(r.text, /20h/);                      // why: the daily clock
  assert.ok(ids(r).includes('.friends'), 'working door');
  assert.ok(rows(r).includes('.friends'), 'quick-menu row');
  assert.ok(!ids(r).some(id => id.startsWith('.respect')), 'no dead respect door');
  await dm(p, '.find money', { mentions: [] });     // arms the 3s finder clock
  const f = await dm(p, '.find wallet', { mentions: [] });
  assert.match(f.text, /[123]s/);                   // exact seconds left
  assert.doesNotMatch(f.text, /few seconds/i);
  assert.ok(ids(f).includes('.menu'), 'menu door still works');
  assert.ok(rows(f).includes('.menu'), 'quick-menu menu row');
});

test('scenedelta10: import cooldown/combat lock name remaining, not window', async () => {
  const p = make(); arm(p);
  await dm(p, '.wallet', { mentions: [] });         // arena account exists
  await grp(p, '.importpolicy allowed copy');
  p.db.imports ??= {}; p.db.imports[G] ??= {};
  p.db.imports[G][A] = Date.now() - (30 * D - (12 * D + 3 * H + 30 * 60000));
  const r = await grp(p, '.importaccount from arena confirm');
  assert.match(r.text, /12d 3h/);                   // remaining, not "(30d)"
  assert.match(r.text, /30d|one import/i);          // why: window law named
  assert.ok(ids(r).includes('.myaccounts'), 'passport door works');
  assert.ok(rows(r).includes('.myaccounts'), 'quick-menu passport row');
  // Combat lock: move import after a clash names the exact wait.
  const p2 = make(); const { a } = arm(p2);
  await dm(p2, '.wallet', { mentions: [] });
  await grp(p2, '.importpolicy allowed move');
  p2.db.scopes.arena.users[A].last.clash =
    Date.now() - (H - (42 * 60000 + 30000));
  const c = await grp(p2, '.importaccount from arena confirm');
  assert.match(c.text, /42m (29|30)s/);
  assert.match(c.text, /clash|combat/i);
  assert.ok(ids(c).includes('.myaccounts'), 'passport door works');
  assert.ok(rows(c).includes('.myaccounts'), 'quick-menu passport row');
});

test('scenedelta10: nuke salvage/group/launcher clocks exact, amount waiting', async () => {
  const p = make();
  await grp(p, '.wallet');
  const a = p.withChatScope(G, true, () => p.db.users[A]);
  a.wallet = 1000000; a.created = Date.now() - 72 * H; a.attackedFirst = true;
  p.db.nukes = { [G]: { state: 'detonated',
    detonatedAt: Date.now() - (6 * H - (2 * H + 15 * 60000 + 30000)),
    falloutPool: 1000000, falloutUntil: Date.now() + 12 * H } };
  a.last.salvage = Date.now() - (H - (23 * 60000 + 30000));
  const s = await grp(p, '.nuke salvage');
  assert.match(s.text, /23m (29|30)s/);             // not ceil "24m"
  assert.match(s.text, /₦1,000,000/);               // pool waiting
  assert.match(s.text, /₦100,000/);                 // next take (10%) named
  assert.ok(ids(s).includes('.work'), 'work door still works');
  assert.ok(rows(s).includes('.work'), 'quick-menu work row');
  assert.ok(!ids(s).includes('.nuke salvage'), 'no dead salvage door');
  const g = await grp(p, '.nuke');
  assert.match(g.text, /2h 15m (29|30)s/);          // not ceil "3h"
  assert.ok(!ids(g).includes('.nuke salvage'),
    'salvage is cooling for this user — no dead meanwhile door');
  assert.ok(ids(g).includes('.work'), 'working door instead');
  // Launcher clock on a fresh group state.
  const p2 = make();
  await grp(p2, '.wallet');
  const a2 = p2.withChatScope(G, true, () => p2.db.users[A]);
  a2.wallet = 1000000; a2.created = Date.now() - 72 * H;
  a2.attackedFirst = true; a2.items = { sarmat: 1 };
  a2.last.nuke = Date.now() - (24 * H - (7 * H + 30 * 60000 + 30000));
  const l = await grp(p2, '.nuke');
  assert.match(l.text, /7h 30m (29|30)s/);          // not ceil "8h"
  assert.match(l.text, /24h/);                      // why: launcher clock
  assert.ok(rows(l).length >= 1, 'quick-menu row present');
  assert.ok(!ids(l).includes('.nuke'), 'no dead launch door');
});

test('scenedelta10: worldsim rent/evict/business + careers shift exact', async () => {
  const p = make();
  await grp(p, '.wallet');
  const a = p.withChatScope(G, true, () => p.db.users[A]);
  a.wallet = 50000000; a.created = Date.now() - 72 * H; a.attackedFirst = true;
  a.land = { yaba: 1 }; a.cars = { benz: 1 };
  a.property = { yaba: { zone: 'residential', tenants: 2, condition: 70,
    hood: 50, lastRentAt: Date.now() - (20 * H - (3 * H + 10 * 60000 + 30000)),
    evictAt: Date.now() - (7 * D - (2 * D + 4 * H + 30 * 60000)), noticeAt: 0 } };
  const rent = await grp(p, '.property rent yaba');
  assert.match(rent.text, /3h 10m (29|30)s/);       // not ceil "4h"
  assert.match(rent.text, /₦[\d,]+/);               // gross waiting named
  assert.match(rent.text, /tenant/i);
  assert.ok(rows(rent).length >= 1, 'quick-menu row');
  assert.ok(!ids(rent).includes('.property rent yaba'), 'no dead rent door');
  const ev = await grp(p, '.property evict yaba');
  assert.match(ev.text, /2d 4h/);                   // not ceil "3d"
  assert.match(ev.text, /₦18,000/);                 // court fee waiting named
  assert.ok(ids(ev).includes('.property rent yaba') === false,
    'rent is cooling too — no dead meanwhile door');
  assert.ok(rows(ev).length >= 1, 'quick-menu row');
  a.vehicle = { fuel: 60, condition: 80, insuredUntil: 0,
    lastBusinessAt: Date.now() - (20 * H - (5 * H + 20 * 60000 + 30000)) };
  const biz = await grp(p, '.vehicle business');
  assert.match(biz.text, /5h 20m (29|30)s/);        // not ceil "6h"
  assert.match(biz.text, /₦[\d,]+/);                // run gross waiting
  assert.ok(ids(biz).includes('.work'), 'work door still works');
  assert.ok(rows(biz).includes('.work'), 'quick-menu work row');
  // Careers shift clock.
  await grp(p, '.apply okada');
  await grp(p, '.clockin');
  a.career.lastShiftAt = Date.now() - (3 * H - (H + 12 * 60000 + 30000));
  a.career.pendingPay = 45000; a.career.pendingShifts = 1;
  const shift = await grp(p, '.clockin');
  assert.match(shift.text, /1h 12m (29|30)s/);      // not ceil "73m"
  assert.match(shift.text, /₦45,000/);              // paycheck waiting
  assert.ok(ids(shift).includes('.paycheck'), 'paycheck door commits');
  assert.ok(rows(shift).includes('.paycheck'), 'quick-menu paycheck row');
  const works = await grp(p, '.activeworks');
  assert.match(works.text, /Next shift: 1h 12m/);   // status exact too
});
