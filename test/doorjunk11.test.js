// Next70 probe: constitution pending-decision + shadow/
// form/soulbound internals (next69 residual).
// Junk pending fx minted wallet/stones/qi/rep 1e12 on
// .cultivate; null pending internal'd .cultivate; junk
// dilemma/decisions internal'd .decision and .decision
// log; junk favor rendered Favored (banana) and bypassed
// stuck gates; shadow Lv1e12 and soulbound/weapon power
// 1e12 (strike damage 3.1e12); junk form rendered as
// current form. Exact generated shapes survive, junk
// drops/clamps, real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk11-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087', rng: () => 0.5,
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)/);
const J = { realm: 1, stage: 1, rep: 0, energy: 100, stones: 1000,
  blood: 50 };

test('doorjunk11: junk pending/dilemma/decisions never mint/internal', async () => {
  const p = boot(seedU({ jianghu: { ...J, constitution: {
    clock: 10, insight: 'banana', bodyRealm: 999,
    favor: 'banana', stuck: { need: 'banana' },
    dilemma: { title: 'banana' },
    decisions: [null, {}, { title: 'Real', choice: 'Kept',
      karma: 999, at: 1 }],
    pending: [null, 'banana', {},
      { at: 0, title: 'x', text: 'y',
        fx: { cash: 1e12, stones: 1e12, qi: 1e12, rep: 1e9,
          chaos: 1e9, bounty: 1e12, strain: 999,
          temper: { foundation: 999, karma: 999 } } }] } } }));
  clean(await H(p, '.cultivate'));
  clean(await H(p, '.constitution'));
  clean(await H(p, '.decision log'));
  const b = await H(p, '.blessing'); clean(b);
  assert.match(b.text, /No blessing, no favor/);
  const u = p.db.scopes.arena.users[OWN];
  assert.ok(u.wallet <= 5100000, `wallet ${u.wallet}`);
  assert.ok(u.jianghu.stones <= 2000);
  assert.ok(u.jianghu.qi <= 2000);
  assert.ok(Math.abs(u.jianghu.rep) <= 10);
  const c = u.jianghu.constitution;
  assert.equal(c.favor, null);
  assert.ok(c.bodyRealm <= 9);
  assert.ok(c.decisions.every(d => d.title && d.choice));
  // Real pending consequence still arrives, bounded.
  const q = boot(seedU({ jianghu: { ...J, constitution: {
    clock: 5, pending: [{ at: 6, title: 'An oath remembered',
      text: 'Mercy, compounding.', fx: { qi: 60,
        temper: { karma: 2 } } }],
    decisions: [{ title: 'The defeated enemy kneels',
      choice: 'Spare them, take their oath', karma: 6, at: 1 }],
    dilemma: null } } }));
  const r = await H(q, '.cultivate'); clean(r);
  assert.match(r.text, /Consequence arrives:\* An oath remembered/);
  const log = await H(q, '.decision log'); clean(log);
  assert.match(log.text, /Spare them/);
});

test('doorjunk11: junk shadow/form clamp to real shapes', async () => {
  const p = boot(seedU({ jianghu: { ...J,
    shadow: { banana: 1e12, cloak: 1e12, ash: 2 },
    shadowPts: 1, form: 'banana form' } }));
  const r = await H(p, '.shadow'); clean(r);
  assert.doesNotMatch(r.text, /1000000000000/);
  const f = await H(p, '.form'); clean(f);
  assert.match(f.text, /current: base/);
  const j = p.db.scopes.arena.users[OWN].jianghu;
  assert.equal(j.shadow.banana, undefined);
  assert.ok(j.shadow.cloak <= 10000);
  assert.equal(j.shadow.ash, 2);
  // Real shadow level + form kept, point still spends.
  const q = boot(seedU({ jianghu: { ...J,
    shadow: { cloak: 3 }, shadowPts: 1,
    form: '🌑 Shadow Ash Form' } }));
  const t = await H(q, '.shadow cloak'); clean(t);
  assert.match(t.text, /Lv4/);
  const qf = await H(q, '.form'); clean(qf);
  assert.match(qf.text, /Shadow Ash Form/);
});

test('doorjunk11: junk gear/soulbound power never huge', async () => {
  const p = boot(seedU({ jianghu: { ...J,
    weapon: { name: 'W', power: 1e12, tier: 99, refine: 999,
      grade: 'banana' },
    armor: { name: 'A', power: 1e12, tier: 'banana' },
    soulbound: { name: 'S', power: 1e12, grade: 'banana',
      skill: 'banana' } } }));
  clean(await H(p, '.soulforge'));
  const s = await H(p, '.soulforge strike'); clean(s);
  assert.doesNotMatch(s.text, /\d{7,} damage/);
  const j = p.db.scopes.arena.users[OWN].jianghu;
  for (const k of ['weapon', 'armor', 'soulbound']) {
    assert.ok(j[k].power <= 100000, k);
    assert.notEqual(j[k].grade, 'banana');
  }
  assert.ok(j.weapon.tier <= 6 && j.weapon.refine <= 100);
  // Real celestial gear + soulbound kept.
  const q = boot(seedU({ jianghu: { ...J, cores: 30,
    weapon: { name: 'Celestial Starfall Blade', power: 310,
      tier: 6, grade: 'celestial' } } }));
  const bind = await H(q, '.soulforge bind'); clean(bind);
  assert.match(bind.text, /soul-bound/);
  assert.equal(
    q.db.scopes.arena.users[OWN].jianghu.soulbound.power, 155);
  assert.equal(
    q.db.scopes.arena.users[OWN].jianghu.soulbound.grade,
    'celestial');
});
