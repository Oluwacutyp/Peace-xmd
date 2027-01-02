// Novel wave-3 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave3 } from '../src/novelcmds-wave3.js';

test('wave3 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave3(name => names.push(name), {});
  assert.deepEqual(names, ['higherworld', 'guildboard', 'settlementbuild', 'beasttide', 'pillpoison', 'petbreed', 'factionwar', 'reincarnate']);
  for (const k of ['HIGHER_REGIONS', 'GUILD_QUESTS', 'guildQuestUnlocked', 'BUILDINGS', 'buildingCost', 'beastTideHp', 'impurityGain', 'impurityBand', 'GEN2_FORMS', 'gen2Form', 'treeWarHp', 'legacyPointsFor'])
    assert.ok(out[k] !== undefined, k);
});
