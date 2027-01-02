// Novel wave-325 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave325 } from '../src/novelcmds-wave325.js';

test('wave325 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave325(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackinnerwall', 'dissentinnerwall', 'lockinnerwall', 'forfeitinnerwall', 'reprieveinnerwall', 'royaltyinnerwall', 'reunioninnerwall', 'resonanceinnerwall', 'sunsetinnerwall']);
});
