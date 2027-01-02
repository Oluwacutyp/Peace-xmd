// Next90 probe: case/watchlist exact shapes.
// Junk case charge (5000 chars + forged line) walled .court
// and .whereami; junk force forged lines in case/watchlist
// files; absurd courtAt blocked .court trial forever with an
// absurd clock; future openedAt froze evidence decay; junk
// watchlist strikes rendered an absurd strike count. Writer
// shapes only: charge is one of the three openCase charges,
// force is one collapsed line <=60, courtAt within a sane
// window (writer: opened+30m), openedAt never future,
// strikes 1..100 (applyBust caps at 100). Real kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { GEO_COMMANDS, openCase, evidenceNow }
  from '../src/geography.js';
const court = GEO_COMMANDS.find(c => c.name === 'court');
const where = GEO_COMMANDS.find(c => c.name === 'whereami');
const run = (cmd, u, args = []) => cmd.run({ u, args,
  mentions: [], peace: { db: {} }, from: 'a' });
const junkCase = () => ({ node: 'yaba',
  force: 'F\n│ forged force\n' + 'y'.repeat(5000),
  charge: 'x'.repeat(5000) + '\n│ forged charge',
  bail: 200000, evidence: 95,
  openedAt: Date.now() + 1e15, courtAt: Date.now() + 1e15 });

test('doorjunk31: junk case never walls/forges/blocks trial', () => {
  const u = { name: 'A', wallet: 1000000, bank: 0, heat: 50,
    case: junkCase() };
  const r = run(court, u);
  assert.ok(r.text.length < 2000, 'wall: ' + r.text.length);
  assert.doesNotMatch(r.text, /forged|xxxx|yyyy/);
  assert.match(r.text,
    /Street robbery|Grand theft|Armed vault robbery/);
  assert.doesNotMatch(r.text, /Trial: in \d{4,}/,
    'absurd trial clock: ' + r.text.slice(0, 300));
  const w = run(where, u);
  assert.ok(w.text.length < 3000, 'where wall: ' + w.text.length);
  assert.doesNotMatch(w.text, /forged|xxxx/);
  // Evidence decay unfreezes: healed openedAt is not future.
  assert.ok(u.case.openedAt <= Date.now(),
    'openedAt healed: ' + u.case.openedAt);
  assert.ok(evidenceNow(u, Date.now() + 10 * 60000) < 95,
    'evidence decays');
  // Trial door actually opens despite junk courtAt.
  const t = run(court, u, ['trial']);
  assert.match(t.text, /CONVICTED|ACQUITTED/);
  assert.equal(u.case, undefined);
});

test('doorjunk31: junk watchlist bounded, no forged line', () => {
  const u = { name: 'A', wallet: 0, bank: 0, heat: 50,
    watchlist: { until: Date.now() + 864e5, strikes: 1e18,
      since: Date.now(),
      force: 'F\n│ forged agency\n' + 'z'.repeat(5000) } };
  const r = run(court, u, ['watchlist']);
  assert.ok(r.text.length < 2000, 'wall: ' + r.text.length);
  assert.doesNotMatch(r.text, /forged|zzzz/);
  const m = r.text.match(/Strike (\d+)/);
  assert.ok(m && Number(m[1]) >= 1 && Number(m[1]) <= 100,
    'strike bounded: ' + r.text.slice(0, 200));
  const w = run(where, u);
  assert.doesNotMatch(w.text, /strike 1000000|forged/);
});

test('doorjunk31: real case/watchlist kept at face', () => {
  const u = { name: 'A', wallet: 1000000, bank: 0, heat: 50 };
  const c = openCase(u, { node: 'ikoyi', stakes: 9000000,
    force: '🕵️ FBI Joint Task Force' });
  assert.equal(c.charge, 'Armed vault robbery');
  const r = run(court, u);
  assert.match(r.text, /Armed vault robbery/);
  assert.match(r.text, /FBI Joint Task Force/);
  assert.match(r.text, /Ikoyi/);
  assert.match(r.text, /Trial: in (29|30)m/);
  assert.equal(u.case.openedAt, c.openedAt);
  assert.equal(u.case.courtAt, c.courtAt);
  u.watchlist = { until: Date.now() + 2 * 864e5, strikes: 3,
    since: Date.now(), force: '🦅 EFCC' };
  const f = run(court, u, ['watchlist']);
  assert.match(f.text, /EFCC/);
  assert.match(f.text, /Strike 3/);
});
