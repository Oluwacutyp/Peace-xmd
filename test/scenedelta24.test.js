// Scene-delta-door aura/alchemy/skills walls: exact missing, why,
// working earn/gather door that commits, never a flat database print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '', text,
  isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng';
  return { p, a, j }; };

test('scenedelta24: aura no-form wall exact', async () => {
  const { p, j } = setup();
  j.skills = { breath: 1 }; j.stones = 5; j.aura = 0;
  const r = await dm(p, '.aura');
  assert.match(r.text, /Flowing Sword Form/);
  assert.match(r.text, /free/i);
  assert.match(r.text, /20 stones/);
  assert.match(r.text, /15 more/);
  assert.ok(ids(r).includes('.skills learn flowing'), 'free form door commits');
  assert.ok(rows(r).includes('.skills learn flowing'), 'quick-menu row');
  assert.doesNotMatch(r.text, /^Learn a sword\/spear form first: \.skills$/m);
  assert.equal(j.aura, 0); assert.equal(j.stones, 5);
});

test('scenedelta24: alchemy herbs wall exact', async () => {
  const { p, j } = setup();
  j.mats.herbs = 1; j.pills = 0;
  let r = await dm(p, '.alchemy brew');
  assert.match(r.text, /wants 4 herbs/);
  assert.match(r.text, /3 more herbs/);
  assert.match(r.text, /breakthrough/i);
  assert.ok(ids(r).includes('.travel bamboo') || ids(r).includes('.explore'),
    'gather door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.ok(!ids(r).includes('.alchemy brew'), 'no dead brew door');
  assert.doesNotMatch(r.text, /Need 4 herbs \(have 1\)/);
  assert.equal(j.mats.herbs, 1); assert.equal(j.pills, 0);
  r = await dm(p, '.alchemy');
  assert.match(r.text, /3 more herbs/);
  assert.ok(!ids(r).includes('.alchemy brew'), 'hub: no dead brew door');
  j.mats.herbs = 4;
  r = await dm(p, '.alchemy');
  assert.ok(ids(r).includes('.alchemy brew'), 'hub brew commits when ready');
});

test('scenedelta24: skills cash wall exact', async () => {
  const { p, a, j } = setup();
  a.wallet = 10000; j.skills = { flowing: 1, breath: 1 };
  let r = await dm(p, '.skills learn nameless');
  assert.match(r.text, /Nameless Spear Thrust/);
  assert.match(r.text, /wants ₦80,000/);
  assert.match(r.text, /₦70,000 more/);
  assert.ok(ids(r).includes('.mercenary escort') || ids(r).includes('.contracts')
    || ids(r).includes('.explore'), 'earn door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.doesNotMatch(r.text, /Need ₦80,000 for Nameless Spear Thrust \. Wallet/);
  assert.equal(a.wallet, 10000); assert.equal(j.skills.nameless, undefined);
  // Library never offers a dead learn door.
  r = await dm(p, '.skills');
  assert.ok(!ids(r).includes('.skills learn voidstep'), 'no dead voidstep door');
  // Train level-up wall names exact missing too.
  j.skills.nameless = 1; a.wallet = 10000;
  r = await dm(p, '.skills train nameless');
  assert.match(r.text, /Lv2/);
  assert.match(r.text, /₦58,000 more/);
  assert.equal(a.wallet, 10000); assert.equal(j.skills.nameless, 1);
});

test('scenedelta24: no flat aura/alchemy/skills wall remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Learn a sword\/spear form first: \.skills/);
  assert.doesNotMatch(src, /Need 4 herbs \(have/);
  assert.doesNotMatch(src, /Need \$\{fmt\(cost\)\} for \$\{s\.name\}/);
});
