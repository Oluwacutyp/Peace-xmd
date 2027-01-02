// Scene-delta-door status-line ceil clocks: panel lines name the
// exact remaining second, why, what waits, and a working door —
// never a ceil day/hour/minute or "~min" a database could print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net', G = 'g@g.us';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const grp = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: G,
  text, isGroup: true, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3, D = 864e5, M = 60000;
function tails(a) {
  const now = Date.now();
  a.watchlist = { until: now + 2 * D + 4 * H + 30 * M, strikes: 2, force: 'EFCC' };
  a.depositSanctionUntil = now + 5 * H + 30 * M + 30000;
  a.jailUntil = now + 7 * M + 30000; a.jailBail = 250000;
}
function arm(p) {
  const a = p.user(A, 'Ada'), b = p.user(B, 'Bola');
  for (const u of [a, b]) { u.created = Date.now() - 72 * H; u.attackedFirst = true; }
  a.wallet = 1000000; b.wallet = 2000000;
  return { a, b };
}

test('scenedelta11: whereami/watchlist/jailed panels exact, bail door commits', async () => {
  const p = make(); const { a } = arm(p); tails(a);
  delete a.jailUntil; // jail gate blocks whereami (its own exact scene)
  const w = await dm(p, '.whereami');
  assert.match(w.text, /2d 4h (29|30)m/);            // tail, not ceil "3d"
  assert.match(w.text, /5h 30m (29|30)s/);           // sanction, not ceil "6h"
  assert.match(w.text, /₦1,000,000/);                // pocket exposed named
  assert.ok(ids(w).includes('.clan vault deposit all'), 'seal commit door');
  assert.ok(rows(w).includes('.clan vault deposit all'), 'quick-menu seal row');
  a.jailUntil = Date.now() + 7 * M + 30000; a.jailBail = 250000;
  const f = await dm(p, '.court watchlist');
  assert.match(f.text, /2d 4h (29|30)m/);
  assert.match(f.text, /5h 30m (29|30)s/);
  assert.match(f.text, /7m (29|30)s/);
  assert.ok(ids(f).includes('.court bail'), 'watchlist file bail door');
  assert.ok(rows(f).includes('.court bail'), 'quick-menu bail row');
  const j = await dm(p, '.court');
  assert.match(j.text, /7m (29|30)s/);
  assert.doesNotMatch(j.text, /8m left/);
  assert.ok(ids(j).includes('.court bail') && rows(j).includes('.court bail'));
});

test('scenedelta11: trial clock exact not ~min, case file exact, no dead trial door', async () => {
  const p = make(); const { a } = arm(p);
  a.case = { node: 'yaba', force: 'Police', charge: 'Street robbery',
    bail: 200000, evidence: 50, openedAt: Date.now(),
    courtAt: Date.now() + 42 * M + 30000 };
  const t = await dm(p, '.court trial');
  assert.match(t.text, /42m (29|30)s/);
  assert.doesNotMatch(t.text, /~43|~42 min/);
  assert.match(t.text, /₦200,000/);                  // bail door priced
  assert.ok(ids(t).includes('.court bail') && rows(t).includes('.court bail'));
  const c = await dm(p, '.court');
  assert.match(c.text, /42m (29|30)s/);
  assert.doesNotMatch(c.text, /in ~\d+ min/);
  assert.ok(!ids(c).includes('.court trial'), 'no dead early-trial door');
  assert.ok(ids(c).includes('.court bail') && rows(c).includes('.court bail'));
});

test('scenedelta11: sanction file + wallet panel exact clocks, pocket exposed', async () => {
  const p = make(); const { a } = arm(p); tails(a); delete a.jailUntil;
  const s = await dm(p, '.sanction');
  assert.match(s.text, /5h 30m (29|30)s/);           // not ceil "6h left"
  assert.match(s.text, /2d 4h (29|30)m/);            // watchlist clock, not bare "active"
  assert.match(s.text, /₦1,000,000/);                // pocket exposed named
  assert.ok(ids(s).includes('.court watchlist'), 'court file door');
  assert.ok(rows(s).includes('.court watchlist'), 'quick-menu court row');
  const wal = await dm(p, '.wallet');
  assert.match(wal.text, /2d 4h (29|30)m/);
  assert.match(wal.text, /5h 30m (29|30)s/);
  // Sanction + jail without a watchlist still show on the wallet panel.
  const p2 = make(); const { a: a2 } = arm(p2);
  a2.depositSanctionUntil = Date.now() + 5 * H + 30 * M + 30000;
  a2.jailUntil = Date.now() + 7 * M + 30000; a2.jailBail = 250000;
  const wal2 = await dm(p2, '.wallet');
  assert.match(wal2.text, /5h 30m (29|30)s/);
  assert.match(wal2.text, /7m (29|30)s/);
});

test('scenedelta11: race/arena expiry + shield dossier exact, accept door commits', async () => {
  const p = make(); const { a } = arm(p);
  a.cars = { camry: 1 };
  a.vehicle = { fuel: 60, condition: 80, lastBusinessAt: 0,
    insuredUntil: Date.now() + 2 * D + 4 * H + 30 * M };
  p.db.vehicleRaces = { r1: { id: 'r1', from: B, to: A, wager: 50000,
    state: 'open', at: Date.now(), expiresAt: Date.now() + 23 * M + 30000 } };
  const v = await dm(p, '.vehicle');
  assert.match(v.text, /23m (29|30)s/);              // not ceil "24m"
  assert.match(v.text, /2d 4h (29|30)m/);            // insurance clock, not bare ACTIVE
  assert.match(v.text, /₦50,000/);                   // escrow waiting
  assert.ok(ids(v).includes('.vehicle accept'), 'accept commit door');
  assert.ok(rows(v).includes('.vehicle accept'), 'quick-menu accept row');
  p.db.arenaChallenges = { a1: { id: 'a1', from: B, to: A, wager: 40000,
    state: 'open', at: Date.now(), expiresAt: Date.now() + 5 * H + 30 * M + 30000,
    spectators: [] } };
  const sp = await dm(p, '.arena spectate');
  assert.match(sp.text, /5h 30m (29|30)s/);          // not ceil "6h"
  assert.match(sp.text, /₦40,000/);
  assert.ok(ids(sp).includes('.arena accept'), 'arena accept door');
  assert.ok(rows(sp).includes('.arena accept'), 'quick-menu accept row');
  await grp(p, '.gang create Night Owls');
  const g = p.withChatScope(G, true, () => p.db.gangs['night-owls']);
  g.shieldUntil = Date.now() + 5 * H + 30 * M + 30000;
  const d = await grp(p, '.clan');
  assert.match(d.text, /ACTIVE ✅ \(5h 30m (29|30)s left\)/); // not ceil "6h left"
});
