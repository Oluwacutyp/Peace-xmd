// Novel wave-205 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave205 } from '../src/novelcmds-wave205.js';

test('wave205 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave205(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackpostern', 'dissentpostern', 'lockpostern', 'forfeitpostern', 'reprievepostern', 'royaltypostern', 'reunionpostern', 'resonancepostern', 'sunsetpostern']);
});
