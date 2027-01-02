// Energyshare mechanics: recipient credited, unresolved/self refused
// with nothing deducted, reserve has a priced refill source.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * 3600e3; ensureJ(a);
  const b = p.user(B, 'Bea'); b.created = Date.now() - 72 * 3600e3; ensureJ(b);
  ensureNovel(a).deep = { energy: 60 };
  ensureNovel(b).deep = { energy: 10 };
  return { p, a, b }; };

test('energyshare: recipient is credited, both ledgers move', async () => {
  const { p, a, b } = setup();
  const r = await dm(p, '.energyshare @Bea 25');
  assert.equal(ensureNovel(a).deep.energy, 35);
  assert.equal(ensureNovel(a).deep.sharedOut, 25);
  assert.equal(ensureNovel(b).deep.energy, 35, 'recipient reserve credited');
  assert.equal(ensureNovel(b).deep.sharedIn, 25, 'recipient sharedIn credited');
  assert.match(r.text, /Bea/); assert.match(r.text, /35/);
  assert.match(r.text, /permanent/i);
});

test('energyshare: unresolved target and self-give deduct nothing', async () => {
  const { p, a } = setup();
  let r = await dm(p, '.energyshare @Ghost 10');
  assert.equal(ensureNovel(a).deep.energy, 60, 'nothing deducted for nobody');
  assert.equal(ensureNovel(a).deep.sharedOut || 0, 0);
  assert.match(r.text, /nothing given|no one|not.*played|tag/i);
  r = await dm(p, '.energyshare @Ada 10');
  assert.equal(ensureNovel(a).deep.energy, 60, 'self-give moves nothing');
  assert.equal(ensureNovel(a).deep.sharedOut || 0, 0);
  assert.match(r.text, /yourself|own reserve/i);
});

test('energyshare: reserve refill is priced, capped, exact', async () => {
  const { p, a } = setup();
  const j = ensureJ(a); j.stones = 30;
  ensureNovel(a).deep.energy = 10;
  let r = await dm(p, '.energyshare refill');
  assert.equal(ensureNovel(a).deep.energy, 35, '+25 landed');
  assert.equal(j.stones, 20, '10 stones paid');
  assert.match(r.text, /35/); assert.match(r.text, /10 stones|stones 20/);
  // Cap: refill never past 100, and a full reserve burns no stones.
  ensureNovel(a).deep.energy = 90;
  r = await dm(p, '.energyshare refill');
  assert.equal(ensureNovel(a).deep.energy, 100);
  r = await dm(p, '.energyshare refill');
  assert.equal(j.stones, 10, 'full reserve: second refill at 90 paid, full one free refusal');
  assert.match(r.text, /full|100/);
  // Short wall offers the refill door when stones cover it.
  ensureNovel(a).deep.energy = 7; j.stones = 30;
  r = await dm(p, '.energyshare @Bea 25');
  assert.ok(ids(r).includes('.energyshare refill'), 'refill commit door');
  assert.ok(rows(r).includes('.energyshare refill'), 'refill quick-menu row');
  assert.doesNotMatch(r.text, /does not refill/);
});

test('energyshare: status names refill door, no dead end', async () => {
  const { p, a } = setup();
  ensureJ(a).stones = 30; ensureNovel(a).deep.energy = 40;
  const r = await dm(p, '.energyshare');
  assert.match(r.text, /reserve 40/i);
  assert.ok(ids(r).includes('.energyshare refill'));
});
