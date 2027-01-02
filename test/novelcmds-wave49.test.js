// Novel wave-49 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave49 } from '../src/novelcmds-wave49.js';

test('wave49 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave49(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcodex', 'dissentcodex', 'lockcodex', 'forfeitcodex', 'reprievecodex', 'royaltycodex', 'reunioncodex', 'resonancecodex', 'sunsetcodex']);
});
