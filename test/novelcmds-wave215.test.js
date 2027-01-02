// Novel wave-215 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave215 } from '../src/novelcmds-wave215.js';

test('wave215 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave215(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackabatis', 'dissentabatis', 'lockabatis', 'forfeitabatis', 'reprieveabatis', 'royaltyabatis', 'reunionabatis', 'resonanceabatis', 'sunsetabatis']);
});
