// Scene-delta-door breakthrough/promote/statcap walls: exact missing,
// why, working earn/evolve door that commits, never flat print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '', text,
  isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng'; j.realm = 0; j.stage = 1;
  return { p, a, j }; };

test('scenedelta28: breakthrough qi-short exact, no dead breakthrough', async () => {
  const { p, j } = setup(); j.qi = 40; j.cores = 4; // need 100, missing 60 = 4 cores
  let r = await dm(p, '.breakthrough');
  assert.match(r.text, /60 more qi|60 qi more/);
  assert.match(r.text, /Stage 2/);
  assert.ok(ids(r).includes('.cores absorb'), 'absorb door commits and closes gap');
  assert.ok(ids(r).includes('.cultivate'), 'cultivate door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.ok(!ids(r).includes('.breakthrough'), 'no dead breakthrough door');
  assert.equal(j.qi, 40); assert.equal(j.cores, 4);
  j.cores = 0; j.energy = 0;
  r = await dm(p, '.breakthrough');
  assert.ok(!ids(r).includes('.cultivate'), 'no dead cultivate at 0 energy');
  assert.ok(ids(r).includes('.rest') || ids(r).includes('.cook'), 'recovery door commits');
});

test('scenedelta28: promote cap exact, system status commits', async () => {
  const { p, j } = setup();
  j.system = 'vampire'; j.sysLevel = 2; j.sysXp = 150; j.cores = 7; j.stones = 0;
  let r = await dm(p, '.system promote');
  assert.match(r.text, /50 more XP|50 XP more/);
  assert.match(r.text, /\+3 stat points/);
  assert.ok(ids(r).includes('.cores absorb'), 'absorb +56 XP door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.ok(!ids(r).includes('.system promote'), 'no dead promote door');
  assert.equal(j.sysLevel, 2); assert.equal(j.sysXp, 150);
  r = await dm(p, '.system');
  assert.match(r.text, /50 XP|50 more/);
  assert.ok(!ids(r).includes('.system promote'), 'status no dead promote');
  j.sysXp = 200;
  r = await dm(p, '.system');
  assert.ok(ids(r).includes('.system promote'), 'status promote door commits at cap');
});

test('scenedelta28: statcap add capped exact, points preserved', async () => {
  const { p, j } = setup();
  j.system = 'vampire'; j.evolution = 0; j.realm = 0; j.statPoints = 3;
  j.stats.str = 25; // cap 25
  let r = await dm(p, '.sysstats add str');
  assert.match(r.text, /STR 25\/25|25\/25/);
  assert.match(r.text, /50/); // next vessel cap
  assert.match(r.text, /3 stat points|3 points/);
  assert.ok(ids(r).some(x => x.startsWith('.sysstats add ') && x !== '.sysstats add str'),
    'uncapped stat door commits');
  assert.ok(ids(r).includes('.evolve'), 'evolve door named');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.equal(j.statPoints, 3); assert.equal(j.stats.str, 25);
  for (const k of Object.keys(j.stats)) j.stats[k] = 25;
  r = await dm(p, '.sysstats');
  assert.match(r.text, /capped|vessel/i);
  assert.ok(!ids(r).some(x => x.startsWith('.sysstats add')), 'no dead add when all capped');
  assert.ok(ids(r).includes('.evolve') || ids(r).includes('.statcap'), 'widen door commits');
});

test('scenedelta28: no flat breakthrough/promote/statcap shape remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Not yet: qi \$\{j\.qi\}\/\$\{qiNeed\(j\)\}/);
  assert.doesNotMatch(src, /Not at the cap: XP \$\{j\.sysXp\}/);
  assert.doesNotMatch(src, /is capped at \$\{statCapFor\(j\)\} by your evolution vessel — points cannot pour past it\. Evolve to widen the cap: \.evolve · \.statcap/);
});
