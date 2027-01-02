// Novel wave-161 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave161 } from '../src/novelcmds-wave161.js';

test('wave161 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave161(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackbanquette', 'dissentbanquette', 'lockbanquette', 'forfeitbanquette', 'reprievebanquette', 'royaltybanquette', 'reunionbanquette', 'resonancebanquette', 'sunsetbanquette']);
});
