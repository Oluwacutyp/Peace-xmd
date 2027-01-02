// Novel wave-11 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave11 } from '../src/novelcmds-wave11.js';

test('wave11 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave11(name => names.push(name), {});
  assert.deepEqual(names, ['regaliarelic', 'precedentchain', 'curseveto', 'regentrecall', 'leaguedivision', 'patentcompulsory', 'petgen10', 'halltier', 'treatysunset']);
});
