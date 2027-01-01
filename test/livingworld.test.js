import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { resolveForces, forceTier, shelterOf } from '../src/forces.js';
const mk = (rng = () => 0.5) => new Peace({ owner: 'o@s.whatsapp.net', rng,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, t, from = 'a@s.whatsapp.net', name = 'Ada') => p.handle({ from, name, chat: '', text: t });
const seq = (...v) => { let i = 0; return () => v[Math.min(i++, v.length - 1)]; };

test('forces ladder: police -> EFCC -> FBI by heat/stakes; shelter truth', () => {
  assert.match(forceTier(0, 0).name, /Police/);
  assert.match(forceTier(50, 0).name, /EFCC/);
  assert.match(forceTier(90, 0).name, /FBI/);
  assert.equal(shelterOf({ items: { bunker: 1 } }).cover, 1);
  assert.equal(shelterOf({ insured: true }).cover, 0.8);
  assert.equal(shelterOf({}), null);
});

test('forces outcomes: clean, chased, arrested, seized — consequences, no lockout', () => {
  const u = { wallet: 1_000_000 };
  assert.equal(resolveForces({ u, heat: 0, stakes: 100_000, rng: seq(0.99) }).outcome, 'clean');
  assert.equal(resolveForces({ u, heat: 90, stakes: 9_000_000, rng: seq(0, 0.99), success: true }).outcome, 'chased');
  const before = u.wallet;
  const arr = resolveForces({ u, heat: 50, stakes: 2_000_000, rng: seq(0, 0.4), success: true });
  assert.equal(arr.outcome, 'arrested'); assert.ok(u.wallet < before); assert.equal(u.arrests, 1);
  const sei = resolveForces({ u, heat: 90, stakes: 9_000_000, rng: seq(0, 0), success: true });
  assert.equal(sei.outcome, 'seized'); assert.ok(sei.seized > 0); assert.equal(sei.heatAfter, 45);
});

test('heist has NO artificial timer: immediate repeat raids, forces react', async () => {
  const p = mk(seq(0, 0.5, 0.5, 0.99, 0, 0.5, 0.5, 0.99));
  await say(p, '.register'); await say(p, '.buy pistol');
  const h1 = await say(p, '.heist lagos');
  assert.match(h1.text, /BREACHED|Police|EFCC|FBI/);
  const h2 = await say(p, '.heist lagos');
  assert.doesNotMatch(h2.text, /again in|cooldown/i);
  assert.match(h2.text, /BREACHED|held|ARRESTED|SEIZED|CHASED|traffic/i);
});

test('wallet architecture order: wallet, bank, safe/assets, galaxy, net worth', async () => {
  const p = mk(); await say(p, '.register');
  const w = await say(p, '.wallet');
  const iW = w.text.indexOf('Wallet'), iB = w.text.indexOf('Bank'),
    iA = w.text.indexOf('Assets'), iN = w.text.indexOf('Net worth');
  assert.ok(iW >= 0 && iW < iB && iB < iA && iA < iN, w.text);
});
