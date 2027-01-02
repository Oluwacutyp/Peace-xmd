// Next69 probe: workloops mastery/board/commission state +
// jianghu abilities/books/servants (next68 residual).
// ensureWork sanitized nothing: work:'banana' internal'd
// .crafts/.mastery/.jobs, mastery/log strings internal'd
// .mastery/.learn, junk mastery rendered craftsmen
// "undefined Blacksmith / NaN" and exam "undefined".
// Abilities rendered Lv9999.9999 with books banana/-5/1e9;
// servants rendered undefined/Lvundefined and train made
// LvNaN with 1e12 power. Exact generated shapes survive,
// junk drops/clamps, real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk10-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087', rng: () => 0.5,
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)/);
const J = { realm: 1, stage: 1, rep: 0, energy: 100, stones: 1000 };

test('doorjunk10: junk work/mastery never internal or NaN', async () => {
  for (const work of ['banana', 42, [],
      { mastery: 'banana', earned: 'banana', log: 'banana' },
      { mastery: { blacksmith: 'banana',
          banana: { xp: 999999, rank: 99, shifts: 'x', earned: 'y' } },
        earned: 1e15, log: [null, 'banana', {}] },
      { mastery: { blacksmith: { xp: 'banana', rank: 99, shifts: -5,
          earned: 'banana', best: 'banana', streak: 'banana' } },
        board: [{ prof: 'banana' }], commissions: [{ good: 'banana' }],
        activeShift: { prof: 'banana' },
        activeCommission: { good: 'banana', qty: -5, pay: 1e12 },
        earned: 'banana', log: [{ grade: 'banana' }] }]) {
    const p = boot(seedU({ jianghu: { ...J, work } }));
    clean(await H(p, '.crafts'));
    clean(await H(p, '.mastery'));
    clean(await H(p, '.craftsmen'));
    clean(await H(p, '.jobs'));
    clean(await H(p, '.job'));
    clean(await H(p, '.job deliver'));
    clean(await H(p, '.learn blacksmith exam'));
    assert.equal(p.db.scopes.arena.users[OWN].wallet, 5000000);
  }
  // Real mastery/board/commission kept.
  const board = [{ id: 'job-1-0', prof: 'blacksmith', rank: 'D',
    rankIdx: 0, title: 'Forge blades', employer: 'Merchant Houses',
    region: 'Qinghe Village', energy: 12, pay: 50000,
    produce: ['ore', 2], chance: 60 }];
  const commissions = [{ id: 'com-1-0', good: 'ore', qty: 3,
    employer: 'Merchant Houses', pay: 90000 }];
  const p = boot(seedU({ jianghu: { ...J, mats: { ore: 5, herbs: 0 },
    work: { mastery: { blacksmith: { xp: 150, rank: 1, shifts: 4,
        earned: 200000, best: 'A', streak: 2 } },
      board, commissions, activeShift: null,
      activeCommission: commissions[0], earned: 200000,
      log: [{ title: 'Forge blades', prof: 'blacksmith', grade: 'A',
        pay: 60000, at: 1 }] } } }));
  const m = await H(p, '.mastery'); clean(m);
  assert.match(m.text, /Journeyman/);
  const d = await H(p, '.job deliver'); clean(d);
  assert.match(d.text, /COMMISSION DELIVERED/);
  assert.equal(p.db.scopes.arena.users[OWN].wallet, 5090000);
  assert.equal(p.db.scopes.arena.users[OWN].jianghu.mats.ore, 2);
});

test('doorjunk10: junk abilities/books clamp to real shapes', async () => {
  const p = boot(seedU({ jianghu: { ...J,
    abilities: { shadow: { level: 9999, sub: 9999 },
      banana: { level: 9999, sub: 9 }, fire: 'banana' },
    books: { shadow: 'banana', fire: -5, ice: 1e9, banana: 50 } } }));
  const r = await H(p, '.ability'); clean(r);
  assert.match(r.text, /shadow — Shadow Ability Lv8\.8 · books 0/);
  assert.match(r.text, /fire — Fire Ability · books 0/);
  assert.doesNotMatch(r.text, /1000000000/);
  const j = p.db.scopes.arena.users[OWN].jianghu;
  assert.equal(j.abilities.banana, undefined);
  assert.ok(j.books.ice <= 100000);
  // Real ability/book kept and trainable.
  const q = boot(seedU({ jianghu: { ...J,
    abilities: { shadow: { level: 2, sub: 3 } }, books: { shadow: 2 } } }));
  const t = await H(q, '.ability train shadow'); clean(t);
  assert.match(t.text, /Lv2\.4/);
  assert.equal(q.db.scopes.arena.users[OWN].jianghu.books.shadow, 1);
});

test('doorjunk10: junk servants never undefined/NaN/huge power', async () => {
  const p = boot(seedU({ jianghu: { ...J, servants: [{},
    { name: 123, level: 'banana', power: 1e12 },
    { name: 'Real', level: 2, power: 80 }, 'banana', null] } }));
  const r = await H(p, '.servant'); clean(r);
  assert.match(r.text, /Real · Lv2 · power 80/);
  const t = await H(p, '.servant train'); clean(t);
  assert.match(t.text, /Real Lv3 pow95/);
  const j = p.db.scopes.arena.users[OWN].jianghu;
  assert.ok(j.servants.every(s => typeof s.name === 'string' && s.name
    && Number.isFinite(s.level) && Number.isFinite(s.power)
    && s.power <= 100015));
});
