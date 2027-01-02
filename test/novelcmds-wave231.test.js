// Novel wave-231 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave231 } from '../src/novelcmds-wave231.js';

test('wave231 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave231(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackfraise', 'dissentfraise', 'lockfraise', 'forfeitfraise', 'reprievefraise', 'royaltyfraise', 'reunionfraise', 'resonancefraise', 'sunsetfraise']);
});
