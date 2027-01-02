// Novel wave-2 split guard: bodies register in original order,
// hoisted tables/exports keep real shapes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave2, citizenTier, guildGrade, pillBonusFor,
  CITIZEN_TIERS, MAJOR_REWARDS, PET_BRANCHES } from '../src/novelcmds-wave2.js';

test('wave2 bodies register in original order', () => {
  const names = [];
  registerNovelWave2(name => names.push(name), {});
  assert.deepEqual(names, ['settlement','higherfaction','worldevo',
    'branchevolve','majorquest','statcap','huntlaw','guildtag','dualpath',
    'beastcrystal','pet','beasthuman','curse','traitsteal','ascension',
    'pillforge','starchase','spirittree']);
});
test('hoisted tables + exports keep shapes', () => {
  assert.ok(CITIZEN_TIERS.length >= 5 && MAJOR_REWARDS.vessel
    && Object.keys(PET_BRANCHES).length >= 3);
  assert.equal(citizenTier(0), 0);
  assert.equal(guildGrade(0), 'F');
  assert.ok(pillBonusFor({ tier: 'saint', purity: 100 }) > 0);
});

test('MAJOR_REWARDS.qi closure is bound (gainQi imported)', () => {
  const j = { _u: {}, realm: 0 };
  assert.doesNotThrow(() => MAJOR_REWARDS.qi[1](j));
});
