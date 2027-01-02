// Next68 probe: jianghu job/board/trial/promotion record
// fields (next67 residual). sanitizeJ bounded job/board/
// trial/promotion as plain objects only: a REAL job string
// ('minehand') nulled on every reload, so .shift said
// "No job yet" after a restart; a job object internal'd
// .jobs (JOBS[j.job].name). Junk trial rendered
// "undefined-rank ... NaN/undefined" and a negative-need
// trial claimed free promotion + breakthrough. Junk
// promotion trapped .trial start forever ("already
// earned (banana)") while breakthrough refused — a dead
// end. Same reader: exact generated shapes survive,
// junk nulls, real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk9-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087', rng: () => 0.5,
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)/);
const J = { realm: 1, stage: 1, rep: 0, energy: 100 };

test('doorjunk9: real job survives reload, junk job never internal', async () => {
  const p = boot(seedU({ jianghu: { ...J, job: 'minehand',
    jobs: { minehand: 50, banana: 'banana' } } }));
  const board = await H(p, '.jobs'); clean(board);
  assert.match(board.text, /Yours: Spirit Minehand/);
  const shift = await H(p, '.shift'); clean(shift);
  assert.doesNotMatch(shift.text, /No job yet/);
  assert.ok(p.db.scopes.arena.users[OWN].wallet > 5000000);
  for (const job of ['banana', { name: 'x' }, 42, ['minehand']]) {
    const q = boot(seedU({ jianghu: { ...J, job } }));
    clean(await H(q, '.jobs'));
    const r = await H(q, '.shift'); clean(r);
    assert.match(r.text, /No job yet/);
    assert.equal(q.db.scopes.arena.users[OWN].wallet, 5000000);
  }
});

test('doorjunk9: junk trial never undefined or free promotion', async () => {
  for (const trial of [{},
      { kind: 'cultivate', label: 'Cultivate', need: -5, at: 0,
        level: 1, rank: 'D', forRealm: 1, forStage: 1, gate: 'realm' },
      { kind: 'banana', label: 123, need: 'banana', at: 'banana',
        level: 'banana', rank: {}, gate: 'banana' },
      { kind: 'cultivate', label: 'Cultivate', need: 99999, at: -99999,
        level: 1, rank: 'D', forRealm: 1, forStage: 1, gate: 'realm' }]) {
    const p = boot(seedU({ jianghu: { ...J, stage: 9, qi: 99999, trial } })); // major gate: junk trial must not free-promote
    clean(await H(p, '.trial'));
    clean(await H(p, '.trial claim'));
    const r = await H(p, '.breakthrough'); clean(r);
    assert.match(r.text, /promotion quest first/);
    assert.equal(p.db.scopes.arena.users[OWN].jianghu.stage, 9);
  }
  // Real done trial kept and claimable.
  const p = boot(seedU({ jianghu: { ...J, quests: { cultivate: 3 },
    trial: { kind: 'cultivate', label: 'Cultivate', need: 2, at: 0,
      level: 10, rank: 'D', forRealm: 1, forStage: 1, gate: 'realm' } } }));
  const r = await H(p, '.trial'); clean(r);
  assert.match(r.text, /D-rank trial Lv10: Cultivate ×2 \(2\/2\)/);
  clean(await H(p, '.trial claim'));
  assert.deepEqual(p.db.scopes.arena.users[OWN].jianghu.promotion,
    { gate: 'realm', realm: 1, stage: 1 });
});

test('doorjunk9: junk promotion never traps trial start', async () => {
  for (const promotion of [{ gate: 'banana' },
      { gate: 'realm', realm: 'banana', stage: {} },
      { gate: 'system', level: 'banana' }, 'banana', 42]) {
    const p = boot(seedU({ jianghu: { ...J, qi: 99999, promotion } }));
    const r = await H(p, '.trial start'); clean(r);
    assert.match(r.text, /No promotion quest needed/);
  }
  // Real promotion kept and spendable.
  const p = boot(seedU({ jianghu: { ...J, qi: 99999,
    promotion: { gate: 'realm', realm: 1, stage: 1 } } }));
  const r = await H(p, '.trial start'); clean(r);
  assert.match(r.text, /Promotion already earned \(realm\)/);
  clean(await H(p, '.breakthrough'));
  assert.equal(p.db.scopes.arena.users[OWN].jianghu.stage, 2);
});
