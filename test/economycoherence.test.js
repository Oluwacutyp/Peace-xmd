import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace, qtyOf } from '../src/engine.js';
import { supplyOf, mintMoney } from '../src/groupfocus.js';
import { ledgerSummary } from '../src/smdpack.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.1 });
const dm = (p, text, extra = {}) => p.handle({ from: OWNER, name: 'Peace',
  chat: OWNER, text, ...extra });

test('owner money doors: no digit-scavenge, capped, takemoney claims actual', async () => {
  const p = mk(); p.user(A).wallet = 1000;
  for (const t of ['.addmoney junk 5000 extra', '.addmoney 5000 7000',
      '.addmoney 99999999999999999999', '.addmoney 0100',
      '.takemoney junk 500']) {
    const r = await dm(p, t, { mentions: [A] });
    assert.match(r.text, /Nothing (added|taken)/, t);
    assert.equal(p.user(A).wallet, 1000, t);
  }
  let r = await dm(p, '.addmoney 5000', { mentions: [A] });
  assert.match(r.text, /\+₦5,000/); assert.equal(p.user(A).wallet, 6000);
  assert.ok(!r.text.includes('@2348000000002'), 'name not raw number');
  r = await dm(p, '.takemoney 999999', { mentions: [A] });
  assert.match(r.text, /-₦6,000/); assert.match(r.text, /asked ₦999,999/);
  assert.equal(p.user(A).wallet, 0);
});

test('mint: canonical amount only, extra refused, supply sanitized', async () => {
  const p = mk(); const w0 = p.user(OWNER).wallet;
  for (const t of ['.mint 1000 extra', '.mint 1e6', '.mint 100.9',
      '.mint supply extra', '.mint ₦1000', '.mint 0100']) {
    const r = await dm(p, t);
    assert.match(r.text, /nothing printed|Extra/, t);
    assert.equal(p.user(OWNER).wallet, w0, t);
  }
  const r = await dm(p, '.mint 1000');
  assert.match(r.text, /GOD-ISSUANCE/);
  assert.equal(p.user(OWNER).wallet, w0 + 1000);
  p.db.supply = { issued: 'junk' + 'x'.repeat(300), godIssued: NaN,
    burned: -5, liability: A, seq: 'x' };
  const s = supplyOf(p.db);
  assert.equal(s.issued, 0); assert.equal(s.burned, 0);
  assert.ok(Number.isFinite(s.inflationPct));
  const r2 = await dm(p, '.mint supply');
  assert.ok(!/NaN|₦-|junk/.test(r2.text), r2.text);
  const u = { wallet: 'junk' };
  mintMoney(p.db, u, { from: OWNER, amount: 'junk', role: 'owner' });
  assert.equal(u.wallet, 0);
});

test('economy views refuse extra words', async () => {
  const p = mk();
  for (const t of ['.inventory extra', '.land extra', '.cars extra',
      '.garage extra', '.quicktrade extra', '.moneyledger extra',
      '.shop weapons extra', '.titles extra junk',
      '.leaderboard bogus', '.leaderboard snapshot junk',
      '.leaderboard snapshot 2026-13', '.leaderboard snapshot 2026-01 extra']) {
    const r = await dm(p, t);
    assert.match(r.text, /Extra|not a (leaderboard door|month)/, t);
  }
  let r = await dm(p, '.leaderboard snapshot 2026-01');
  assert.match(r.text, /[Ss]napshot 2026-01/);
  r = await dm(p, '.shop weapons');
  assert.match(r.text, /SHOP · WEAPONS/);
});

test('math/ans extra words start/count nothing', async () => {
  const p = mk();
  let r = await dm(p, '.math easy extra');
  assert.match(r.text, /no challenge started/);
  assert.ok(!p.db.math[OWNER]);
  r = await dm(p, '.math easy');
  assert.match(r.text, /MATH CHALLENGE/);
  const ans = p.db.math[OWNER].ans;
  r = await dm(p, `.ans ${ans} extra`);
  assert.match(r.text, /answer not counted/);
  assert.ok(p.db.math[OWNER], 'game still live');
  r = await dm(p, `.ans ${ans}`);
  assert.match(r.text, /wins/);
});

test('give/deposit canonical amounts, no self-give, one person', async () => {
  const p = mk(); p.user(A).wallet = 0;
  let r = await dm(p, '.give 100', { mentions: [OWNER] });
  assert.match(r.text, /yourself/);
  r = await dm(p, '.give 0100', { mentions: [A] });
  assert.match(r.text, /Nothing sent/);
  r = await dm(p, '.give 100', { mentions: [A, OWNER] });
  assert.match(r.text, /one person/);
  assert.equal(p.user(A).wallet, 0);
  r = await dm(p, '.give 100', { mentions: [A] });
  assert.equal(p.user(A).wallet, 100);
  r = await dm(p, '.deposit 0100');
  assert.match(r.text, /Nothing deposited/);
  assert.equal(p.user(OWNER).bank, 0);
});

test('corrupt quantities never render, throw, or NaN a wallet', async () => {
  assert.equal(qtyOf('junk'), 0); assert.equal(qtyOf(NaN), 0);
  assert.equal(qtyOf(-3), 0); assert.equal(qtyOf(2.9), 2);
  const p = mk(); const u = p.user(OWNER);
  u.items = { pistol: 'junk', bogusitem: 5 }; u.land = { plot1: 'x' };
  u.cars = { boguscar: 2 };
  let r = await dm(p, '.inventory');
  assert.ok(!/×junk|×x|bogusitem/.test(r.text), r.text);
  // next84: sanitizeUserState drops corrupt holdings at the
  // reader, so inventory is simply clean — no corrupt note.
  assert.doesNotMatch(r.text, /corrupt entries hidden/);
  r = await dm(p, '.rent');
  assert.match(r.text, /No land paying rent/);
  const w0 = u.wallet;
  r = await dm(p, '.sellall');
  assert.match(r.text, /Nothing to sell/);
  assert.doesNotMatch(r.text, /corrupt entries skipped/);
  assert.equal(u.wallet, w0);
  r = await dm(p, '.land');
  assert.match(r.text, /plots owned 0/);
  r = await dm(p, '.cars');
  assert.ok(!/boguscar/.test(r.text));
});

test('ledger summary corrupt-safe', () => {
  const db = { eventLog: [
    { from: OWNER, amount: 5000, type: 'daily.claimed' },
    { from: OWNER, amount: 'junk', type: 'x' },
    { from: OWNER, amount: NaN, type: 'y' },
    null, 'junk',
    { from: OWNER, amount: -2000, type: 'shop.buy' },
    { from: A, amount: 999, type: 'other' }] };
  const s = ledgerSummary(db, OWNER);
  assert.equal(s.entries, 2); assert.equal(s.in, 5000); assert.equal(s.out, 2000);
  assert.ok(s.recent.every(e => Number.isFinite(e.amount)));
});
