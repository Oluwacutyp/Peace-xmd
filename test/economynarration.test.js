// Stephanie residual: economy deed-receipt narration + art doors.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const H = (p, text, mentions = []) => p.handle({ from: 'u@s.whatsapp.net',
  name: 'Peace', chat: 'g@g.us', text, isGroup: true, mentions });
const art = r => (r.buttons || []).find(b => b.label === '🎨 Photoreal art');
const fresh = () => { const p = mk();
  const u = p.user('u@s.whatsapp.net', 'Peace');
  u.wallet = 5000000; u.bank = 2000000;
  const v = p.user('v@s.whatsapp.net', 'Vic'); v.wallet = 100000;
  return { p, u, v }; };

test('economy deed receipts narrate + bounded art door, amounts kept', async () => {
  const cases = [
    ['.deposit 1000', /Deposited ₦1,000/], ['.dep 1000', /Deposited ₦1,000/],
    ['.withdraw 500', /Withdrew ₦500/], ['.daily', /Daily ₦110,000/],
    ['.weekly', /Weekly ₦800,000/], ['.work', /earned ₦/],
    ['.give @v 100', /→ Vic: ₦100/, ['v@s.whatsapp.net']],
    ['.rob @v', /STREET ROBBERY/, ['v@s.whatsapp.net']],
    ['.clash @v', /CLASH —/, ['v@s.whatsapp.net']],
    ['.loan borrow 10000', /\*LOAN .*₦10,000/],
    ['.armoury upgrade', /Armoury Lv 1/],
    ['.sellall', /Sold 2× Pistol for ₦45,900/, null, u => { u.items = { pistol: 2 }; }],
    ['.mine', /Mined gems: \+₦/, null, u => { u.items = { pickaxe: 1 }; }],
    ['.trainall', /Trained .* for ₦/],
    ['.sellcar bugatti', /Sold Bugatti Chiron for ₦/, null, u => { u.cars = { bugatti: 1 }; }],
  ];
  for (const [t, re, mentions, setup] of cases) {
    const { p, u } = fresh(); setup && setup(u);
    const r = await H(p, t, mentions || []);
    assert.match(r.text, re, t);
    assert.match(r.text, /🎙️ /, t);
    assert.equal((r.text.match(/🎙️/g) || []).length, 1, t);
    assert.ok(art(r), t);
    assert.match(art(r).id, /^\.imagine photorealistic Lagos Nigeria/);
    assert.ok(art(r).id.length <= 200, t);
    assert.ok(r.text.split('🎙️ ')[1].split('\n')[0].length <= 180, t);
  }
});

test('refusals, usage, cooldowns, read-only views stay clean', async () => {
  const cases = ['.deposit bogus', '.deposit 999999999', '.withdraw 999999999',
    '.daily extra', '.work extra', '.slots bogus', '.heist', '.heist lagos',
    '.mine', '.fish', '.sellall', '.rent', '.wallet', '.bank', '.shop',
    '.inventory', '.leaderboard', '.loan', '.loan borrow 999999999',
    '.loan repay all', '.biz', '.biz collect', '.tax', '.tax pay',
    '.armoury', '.ans 5', '.give @v 999999999'];
  for (const t of cases) {
    const { p } = fresh();
    const r = await H(p, t, t.includes('@') ? ['v@s.whatsapp.net'] : []);
    assert.ok(!art(r), t);
    assert.ok(!/🎙️ The market women|🎙️ Lagos never|🎙️ They say the Galaxy|🎙️ A danfo|🎙️ In Peace Galaxy|🎙️ The city clerks/.test(r.text), t);
  }
  // Cooldown second claim stays clean.
  const { p } = fresh();
  await H(p, '.daily');
  const again = await H(p, '.daily');
  assert.ok(!art(again), 'daily cooldown');
});

test('already-narrated buy/hire not double-narrated; slots card narrates in sync', async () => {
  const { p } = fresh();
  const buy = await H(p, '.buy pistol');
  assert.equal((buy.text.match(/🎙️/g) || []).length, 1);
  const hire = await H(p, '.hire bodyguard');
  assert.equal((hire.text.match(/🎙️/g) || []).length, 1);
  const slots = await H(p, '.slots 100');
  assert.ok(slots.media, 'slots keeps its visual card');
  assert.ok(art(slots));
  assert.equal((slots.text.match(/🎙️/g) || []).length, 1);
  assert.equal(slots.media.caption, slots.text);
});
