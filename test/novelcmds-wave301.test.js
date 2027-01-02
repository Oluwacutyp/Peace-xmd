// Novel wave-301 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave301 } from '../src/novelcmds-wave301.js';

test('wave301 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave301(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackinnerkeep', 'dissentinnerkeep', 'lockinnerkeep', 'forfeitinnerkeep', 'reprieveinnerkeep', 'royaltyinnerkeep', 'reunioninnerkeep', 'resonanceinnerkeep', 'sunsetinnerkeep']);
});
