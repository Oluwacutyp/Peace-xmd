// Next64 probe: per-user sub-record junk internal'd, rendered
// banana/undefined/NaN, or granted phantom benefits forever.
// u.career as a bare string threw "Cannot create property
// 'licenses' on string" at .career/.careers/.clockin/.apply;
// a career lastShiftAt stamped years out rested 5,256,180m and
// junk pass/capUnlocked strings unlocked the cap; u.debts as a
// bare string internal'd .loan and a junk debt record rendered
// "loan undefined" through default settlement; u.arena junk
// rendered rating undefined/banana; u.gameStats junk rendered
// undefined stats; u.partner junk rendered a phantom @banana
// partner blocking propose; u.galaxyPass junk string held the
// pass (Abuja +25% grant); u.bankLocked beyond the bank locked
// withdrawals forever with no debt to repay; junk car
// quantities rendered Clout NaN and junk armoury/sf levels
// rendered Power NaN. One reader in sanitizeUserState plus
// door guards: junk resets/drops, real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk5-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text, from = OWN, chat) => p.handle({
  from, name: 'Peace', chat: chat || from, text, mentions: [],
  isGroup: !!chat, isAdmin: true });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);
const future = Date.now() + 10 * 365 * 864e5;

test('doorjunk5: career/debts junk never internal or immortal', async () => {
  let p = boot(seedU({ career: 'banana', debts: 'banana' }));
  let r = await H(p, '.career'); noInternal(r);
  assert.match(r.text, /No career yet/);
  r = await H(p, '.careers'); noInternal(r);
  r = await H(p, '.loan'); noInternal(r);
  assert.match(r.text, /No debts/);
  // Junk fields inside real records.
  p = boot(seedU({
    career: { id: 'okada', level: 3, xp: 10, licenses: {},
      lastShiftAt: future, pass: 'banana', capUnlocked: 'banana' },
    debts: [{ owed: 'banana', principal: 'banana' },
      { id: 'LNREAL', owed: 50000, principal: 50000,
        lender: 'system', collateral: 'none', rate: 0.008,
        borrowedAt: Date.now(), lastAccrual: Date.now(),
        dueAt: Date.now() + 7 * 864e5 }] }));
  r = await H(p, '.career'); noInternal(r);
  assert.doesNotMatch(r.text, /unlocked/);
  r = await H(p, '.clockin'); noInternal(r);
  assert.doesNotMatch(r.text, /5256180|Rest, Okada/);
  r = await H(p, '.loan'); noInternal(r);
  assert.doesNotMatch(r.text, /undefined|banana/);
  assert.match(r.text, /LNREAL: owed ₦50,000/);
  // Real career kept.
  p = boot(seedU({ career: { id: 'okada', level: 3, xp: 10,
    licenses: {}, lastShiftAt: Date.now(), pass: true,
    capUnlocked: true } }));
  r = await H(p, '.career'); noInternal(r);
  assert.match(r.text, /Career level 3\/∞ \(unlocked\)/);
});

test('doorjunk5: arena/gameStats/partner/pass junk never phantom', async () => {
  let p = boot(seedU({ arena: 'banana', gameStats: 'banana',
    partner: 'banana', galaxyPass: 'banana' }));
  let r = await H(p, '.arena'); noInternal(r);
  assert.match(r.text, /rating 1000 · 0W\/0L/);
  r = await H(p, '.gamestats'); noInternal(r);
  assert.doesNotMatch(r.text, /undefined/);
  assert.match(r.text, /Wins 0/);
  r = await H(p, '.partner'); noInternal(r);
  assert.match(r.text, /Single/);
  r = await H(p, '.pass'); noInternal(r);
  assert.doesNotMatch(r.text, /held ✅/);
  // Junk fields inside real records.
  p = boot(seedU({ arena: { rating: 'banana', wins: 'banana',
      losses: -3 },
    gameStats: { wins: 'banana', played: 'banana', earned: -5 } }));
  r = await H(p, '.arena'); noInternal(r);
  assert.match(r.text, /rating 1000 · 0W\/0L/);
  r = await H(p, '.gamestats'); noInternal(r);
  assert.doesNotMatch(r.text, /undefined|banana|NaN/);
  // Real records kept.
  p = boot(seedU({ arena: { rating: 1234, wins: 7, losses: 2 },
    gameStats: { wins: 7, losses: 2, draws: 1, streak: 3,
      best: 5, earned: 9000, played: 10 },
    partner: B, galaxyPass: Date.now() }));
  r = await H(p, '.arena');
  assert.match(r.text, /rating 1234 · 7W\/2L/);
  r = await H(p, '.gamestats');
  assert.match(r.text, /Wins 7/);
  r = await H(p, '.partner');
  assert.match(r.text, /Partner: @Bola/);
  r = await H(p, '.pass');
  assert.match(r.text, /held ✅/);
});

test('doorjunk5: bankLocked/cars/levels junk never NaN or over-lock', async () => {
  let p = boot(seedU({ bankLocked: 999999999,
    cars: { benz: 'banana', car1: 2 }, items: { sword: 'banana' },
    units: { soldier: 'banana' }, armouryLv: 'banana',
    sfLv: 'banana', heat: 'banana', fatigue: 'banana' }));
  let r = await H(p, '.withdraw all'); noInternal(r);
  assert.doesNotMatch(r.text, /999,999,999/);
  r = await H(p, '.garage'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN|banana/);
  r = await H(p, '.profile'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN/);
  assert.match(r.text, /Power ATK 10 DEF 10/);
  r = await H(p, '.whereami'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN|banana/);
  // Real lock/car/levels kept.
  p = boot(seedU({ bankLocked: 400000, cars: { benz: 1 },
    armouryLv: 1, sfLv: 1 }));
  r = await H(p, '.withdraw all'); noInternal(r);
  assert.match(r.text, /Withdrew ₦600,000/);
  assert.match(r.text, /Bank ₦400,000/);
  r = await H(p, '.garage'); noInternal(r);
  assert.match(r.text, /Clout 60/);
  r = await H(p, '.profile'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN/);
});
