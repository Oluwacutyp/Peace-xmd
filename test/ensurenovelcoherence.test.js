// ensureNovel corrupt-state coherence: persisted/imported junk types
// must never throw (citizen/vaccine strings died on nested ??= lines)
// or render (fame 'z', hunger 'full', titles 'King'). Sanitized on
// first sight of a novel object against the exact default schema;
// healthy state is preserved byte-for-byte.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureNovel } from '../src/novelsystems.js';

// Simulate load/import/clone: corruption arrives on a fresh object.
const loaded = mutate => {
  const u = { name: 'Ada' };
  ensureNovel(u);
  mutate(u.jianghu.novel);
  return ensureNovel(structuredClone(u));
};

test('throwing shapes repaired: citizen/vaccine/novel junk', () => {
  const n = loaded(x => { x.citizen = 'rich'; x.vaccine = 'yes'; });
  assert.deepEqual(n.citizen, { pts: 0, tier: 0, claimedAt: 0, lifetime: 0 });
  assert.equal(n.vaccine.level, 0);
  assert.equal(n.vaccine.boosters, 0);
  for (const junk of ['junk', [1, 2], 42, null]) {
    const u = { name: 'Ada', jianghu: { novel: junk } };
    const m = ensureNovel(u);
    assert.equal(m.fame, 0);
    assert.ok(!Array.isArray(m));
  }
});

test('numeric/bool/string junk repaired and clamped', () => {
  const n = loaded(x => {
    x.fame = 'z'; x.merit = -50; x.deeds = 1e30; x.hunger = 'full';
    x.hungerAt = 'then'; x.weakness = 9999; x.crippled = 'yes';
    x.ascended = 1; x.chess = { rank: 9 }; x.moonClaimed = 12345;
    x.generation = 'z'; x.majorClaimedRealm = 'z'; x.stipendAt = 1e30;
  });
  assert.equal(n.fame, 0);
  assert.equal(n.merit, 0);
  assert.equal(n.deeds, 1e12);
  assert.equal(n.hunger, 100);
  assert.ok(Number.isFinite(n.hungerAt));
  assert.equal(n.weakness, 100);
  assert.equal(n.crippled, false);
  assert.equal(n.ascended, false);
  assert.equal(n.chess, 'Pawn');
  assert.equal(n.moonClaimed, '');
  assert.equal(n.generation, 1);
  assert.equal(n.majorClaimedRealm, -1);
  assert.ok(n.stipendAt < Date.now() + 11 * 365 * 86400e3);
});

test('arrays/maps/nested junk repaired and bounded', () => {
  const n = loaded(x => {
    x.titles = 'King'; x.packRules = 'none'; x.companions = { a: 1 };
    x.bond = [1, 2]; x.vault = 'gold'; x.donors = 7;
    x.soul = { prey: 'all', essence: 'z', orbs: -2, scrolls: 'x', techniques: {} };
    x.citizen = { pts: 'z', tier: 99, claimedAt: 'x', lifetime: -5 };
    x.vaccine = { level: 'z', at: 'x', boosters: -3, variants: 'junk', masters: [] };
    x.titles2 = undefined;
    x.regalia = Array.from({ length: 5000 }, (_, i) => 'R' + i);
  });
  assert.deepEqual(n.titles, []);
  assert.deepEqual(n.packRules, []);
  assert.deepEqual(n.companions, []);
  assert.deepEqual(n.bond, {});
  assert.deepEqual(n.vault, {});
  assert.deepEqual(n.donors, {});
  assert.deepEqual(n.soul, { prey: {}, essence: 0, orbs: 0, scrolls: [], techniques: [] });
  assert.deepEqual(n.citizen, { pts: 0, tier: 99, claimedAt: 0, lifetime: 0 });
  assert.equal(n.vaccine.level, 0);
  assert.equal(n.vaccine.boosters, 0);
  assert.deepEqual(n.vaccine.variants, {});
  assert.deepEqual(n.vaccine.masters, {});
  assert.equal(n.regalia.length, 1000);
});

test('null-default fields bounded generic, legit shapes kept', () => {
  const n = loaded(x => {
    x.pet = { name: 'Cub', form: 'Spirit Cub', xp: 40, level: 2, power: 55 };
    x.exam = { stage: 1, score: 'z' };
    x.activeTitle = 'x'.repeat(5000);
    x.heir = [1, 2, 3];
    x.fakeRating = 'masked';
  });
  assert.equal(n.pet.name, 'Cub');
  assert.equal(n.pet.level, 2);
  assert.equal(n.exam.score, 0);
  assert.equal(n.activeTitle.length, 200);
  assert.deepEqual(n.heir, [1, 2, 3]);
  assert.equal(n.fakeRating, 'masked');
});

test('healthy state preserved exactly', () => {
  const u = { name: 'Ada' };
  const n = ensureNovel(u);
  n.fame = 1234; n.hunger = 55; n.hungerAt = Date.now();
  n.chess = 'Knight'; n.crippled = true; n.generation = 3;
  n.majorClaimedRealm = 2; n.authTrialCredit = -1;
  n.titles = ['First Ascendant']; n.activeTitle = 'First Ascendant';
  n.citizen = { pts: 500, tier: 2, claimedAt: 123, lifetime: 900 };
  n.vaccine = { level: 2, at: 456, boosters: 1, variants: { a: 1 }, masters: {} };
  n.bond = { 'b@s.whatsapp.net': 7 };
  n.pet = { name: 'Cub', level: 2 };
  n.stipendAt = Date.now() + 86400e3;
  const before = structuredClone(n);
  const after = ensureNovel(structuredClone(u));
  assert.deepEqual(after, before);
});

test('engine renders corrupt novel clean, no throw/NaN', async () => {
  const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  const say = text => p.handle({ from: 'u@s.whatsapp.net', name: 'Ada',
    chat: 'g@g.us', text, isGroup: true });
  await say('.fame');
  const u = p.db.scopes['group:g@g.us'].users['u@s.whatsapp.net'];
  u.jianghu.novel = { fame: 'z', hunger: 'full', citizen: 'rich',
    vaccine: 'yes', titles: 'King', chess: { rank: 9 } };
  for (const c of ['.fame', '.hunger', '.disciple', '.chessgrade']) {
    const r = await say(c);
    assert.ok(r && typeof r.text === 'string', c);
    assert.doesNotMatch(r.text, /NaN|undefined|\[object/, c);
  }
});
