// Next71 probe: contract/flags/hidden/daily/quests/ach
// + mats internals (next70 residual).
// Junk passXp 1e9 minted wallet ~1e18 + stones 2.5e14 on
// .pass claim (quadratic loop); junk quests string
// NaN-poisoned passXp and rendered banana counts; junk
// flags granted story achievement, junk hidden rendered
// discovered and blocked phoenix, junk daily blocked
// claim, mats 1e12 rendered/stored, partial records
// rendered contribution/pills undefined. Exact generated
// shapes survive, junk drops/clamps, real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk12-'));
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

test('doorjunk12: junk pass/quests never mint/NaN', async () => {
  const p = boot(seedU({ jianghu: { ...J, passXp: 1e9,
    passClaimed: 0,
    quests: { cultivate: 'banana', explore: -5,
      contract: 1e12, cook: { x: 1 }, banana: 999 } } }));
  const c = await H(p, '.pass claim'); clean(c);
  const u = p.db.scopes.arena.users[OWN];
  assert.ok(u.wallet < 200000000, `wallet ${u.wallet}`);
  assert.ok(u.jianghu.stones < 30000, `stones ${u.jianghu.stones}`);
  assert.ok(u.jianghu.passXp <= 10000);
  clean(await H(p, '.cultivate'));
  assert.ok(Number.isFinite(u.jianghu.passXp));
  assert.equal(u.jianghu.quests.banana, undefined);
  assert.ok(u.jianghu.quests.contract <= 1000000);
  for (const v of Object.values(u.jianghu.quests))
    assert.ok(Number.isFinite(v) && v >= 0);
  // Real pass progress + quest counts kept, claim pays.
  const q = boot(seedU({ jianghu: { ...J, passXp: 250,
    passClaimed: 1, quests: { cultivate: 2 } } }));
  const r = await H(q, '.pass claim'); clean(r);
  assert.match(r.text, /claimed to Lv3: \+25 stones/);
  assert.equal(q.db.scopes.arena.users[OWN].jianghu.quests.cultivate, 2);
});

test('doorjunk12: junk flags/hidden/daily/ach/contract', async () => {
  const today = new Date().toISOString().slice(0, 10);
  const p = boot(seedU({ jianghu: { ...J, deaths: 1,
    flags: { heir: 'banana', free: 0, spy: 1 },
    hidden: { banana: true, phoenix: 'yes' },
    daily: { cultivate: 'banana', banana: true },
    dailyDay: today, quests: { cultivate: 1 },
    ach: { banana: 1e12, rich: 'yes' },
    contract: { pay: 1e12, name: 'banana' } } }));
  const cult = await H(p, '.cultivator'); clean(cult);
  assert.doesNotMatch(cult.text, /Finish Season 1 story/);
  const hid = await H(p, '.hiddenquest'); clean(hid);
  assert.match(hid.text, /Phoenix Rebirth/);
  const dq = await H(p, '.dailyquest claim'); clean(dq);
  assert.match(dq.text, /Daily quests complete/);
  const j = p.db.scopes.arena.users[OWN].jianghu;
  assert.equal(j.contract, null);
  assert.equal(j.ach.banana, undefined);
  assert.equal(j.hidden.banana, undefined);
  // Real flags/hidden kept.
  const q = boot(seedU({ jianghu: { ...J,
    flags: { heir: true }, hidden: { phoenix: true } } }));
  assert.match((await H(q, '.cultivator')).text,
    /Finish Season 1 story/);
  assert.match((await H(q, '.hiddenquest')).text, /phoenix/);
});

test('doorjunk12: junk mats clamp, partial defaults render', async () => {
  const p = boot(seedU({ jianghu: { ...J,
    mats: { ore: 1e12, herbs: 1e12, banana: 5 } } }));
  const f = await H(p, '.forge'); clean(f);
  assert.doesNotMatch(f.text, /1000000000000/);
  clean(await H(p, '.alchemy'));
  clean(await H(p, '.cultivator'));
  const j = p.db.scopes.arena.users[OWN].jianghu;
  assert.ok(j.mats.ore <= 100000 && j.mats.herbs <= 100000);
  assert.equal(j.mats.banana, undefined);
  // Real mats kept.
  const q = boot(seedU({ jianghu: { ...J,
    mats: { ore: 7, herbs: 3 } } }));
  assert.match((await H(q, '.forge')).text, /Ore 7 · herbs 3/);
});
