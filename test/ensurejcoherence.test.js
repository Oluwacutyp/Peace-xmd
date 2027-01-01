// ensureJ corrupt-state coherence: persisted/imported junk must never
// throw (jianghu/stats/constitution strings died on ??= lines) or
// render NaN/undefined (realm 99, sect/region junk, servant power 'z').
// Sanitized on first sight of a jianghu object; healthy state preserved.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ, jPower, bodyPower, REALMS } from '../src/jianghu.js';

test('throwing shapes repaired: jianghu/stats/constitution junk', () => {
  for (const junk of ['junk', [1, 2], 42]) {
    const j = ensureJ({ jianghu: junk });
    assert.equal(j.realm, 0);
    assert.ok(!Array.isArray(j));
  }
  assert.equal(ensureJ({ jianghu: { stats: 'strong' } }).stats.str, 5);
  const c = ensureJ({ jianghu: { constitution: 'rich' } }).constitution;
  assert.equal(c.cultType, 'qi');
  assert.equal(c.foundation, 50);
});

test('enums and progression clamped to real doors', () => {
  const j = ensureJ({ jianghu: { realm: 99, stage: 'z', sect: 'nope', region: 'nope', story: 'nope', world: 'nope', profession: 'nope', system: 5, path: {}, evolution: 99 } });
  assert.equal(j.realm, REALMS.length - 1);
  assert.equal(j.stage, 1);
  assert.equal(j.sect, null);
  assert.equal(j.region, 'qinghe');
  assert.equal(j.story, 'prologue');
  assert.equal(j.world, 'real');
  assert.equal(j.profession, null);
  assert.equal(j.system, null);
  assert.equal(j.path, null);
  assert.equal(j.evolution, 3);
});

test('numeric junk repaired and clamped', () => {
  const j = ensureJ({ jianghu: { contribution: 'z', pills: -5, profXp: 1e30, blood: 9999, injury: 'z', sysLevel: 0, vip: 'z', transformUntil: 'z', rep: 'z' } });
  assert.equal(j.contribution, 0);
  assert.equal(j.pills, 0);
  assert.ok(j.profXp <= 1e12);
  assert.equal(j.blood, 100);
  assert.equal(j.injury, 0);
  assert.equal(j.sysLevel, 1);
  assert.equal(j.vip, 0);
  assert.equal(j.transformUntil, 0);
  assert.equal(j.rep, 0);
});

test('maps/arrays/servants/gear bounded, power never NaN/throw', () => {
  const u = { jianghu: { skills: { flowing: 'z', bogus: 5 }, equipped: 'flowing',
    servants: [{ power: 'z' }, null, 'x'], weapon: { name: 'W', power: 'z' }, armor: 'x',
    abilities: { a: 'z', b: { level: 'z', sub: 2 } }, shadow: { s: 'z' },
    quests: 'x', flags: 'x', questLog: Array(100000).fill('x') } };
  const j = ensureJ(u);
  assert.deepEqual(j.skills, { flowing: 1 });
  assert.deepEqual(j.equipped, ['flowing']);
  assert.equal(j.servants.length, 1);
  assert.equal(j.weapon.power, 0);
  assert.equal(j.armor, null);
  assert.equal(j.abilities.b.level, 0);
  assert.equal(j.shadow.s, 0);
  assert.deepEqual(j.quests, {});
  assert.equal(j.questLog.length, 200);
  assert.ok(Number.isFinite(jPower(u)));
  assert.ok(Number.isFinite(bodyPower(u)));
});

test('healthy state preserved exactly', () => {
  const u = { jianghu: { realm: 2, stage: 3, qi: 50, stones: 7, sect: 'azure', region: 'bamboo',
    story: 'rider', world: 'blend', profession: 'healer', system: 'dragon', path: 'dragon',
    skills: { flowing: 2, breath: 3 }, equipped: ['flowing'],
    weapon: { name: 'Sword', power: 30 }, talent: { name: 'Spirit Root', mult: 1.1 },
    stats: { str: 9, agi: 5, vit: 5, int: 5, luck: 5, per: 5, cha: 5, wil: 5 },
    servants: [{ name: 'Imp', power: 10 }], family: 'Peace' } };
  const before = structuredClone(u.jianghu);
  const j = ensureJ(u);
  for (const k of Object.keys(before)) assert.deepEqual(j[k], before[k], k);
  assert.ok(jPower(u) > 0);
});

test('engine renders corrupt jianghu clean', async () => {
  const peace = new Peace({ rng: () => 0.5 });
  const u = peace.user('2348012345678@s.whatsapp.net');
  u.jianghu = { realm: 99, stage: 'z', sect: 'nope', region: 'nope', skills: 'x', servants: [null], weapon: 'x' };
  for (const cmd of ['.galaxy', '.cultivator', '.sect', '.story']) {
    const r = await peace.handle({ chat: '2348012345678@s.whatsapp.net', sender: '2348012345678@s.whatsapp.net', text: cmd, isGroup: false });
    const text = JSON.stringify(r);
    assert.ok(!/NaN|undefined|\[object/.test(text), cmd + ' ' + text.slice(0, 200));
  }
});
