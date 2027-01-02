// Novel wave-4 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave4 } from '../src/novelcmds-wave4.js';

test('wave4 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave4(name => names.push(name), {});
  assert.deepEqual(names, ['immortalsect', 'guildraid', 'mayor', 'tideboss', 'antidote', 'petfusion', 'factionpact', 'pastlife']);
  for (const k of ['IMMORTAL_SECTS', 'IMMORTAL_RANKS', 'immortalRankFor', 'guildRaidHp', 'tideBossHp', 'ANTIDOTE_RECIPES', 'antidotePotency', 'GEN3_FORMS', 'gen3Form', 'PAST_LIFE_QUESTS', 'inheritedTalent'])
    assert.ok(out[k] !== undefined, k);
});
