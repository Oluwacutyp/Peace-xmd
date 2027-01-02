// Novel wave-117 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave117 } from '../src/novelcmds-wave117.js';

test('wave117 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave117(name => names.push(name), {});
  assert.deepEqual(names, ['buybackturret', 'dissentturret', 'lockturret', 'forfeitturret', 'reprieveturret', 'royaltyturret', 'reunionturret', 'resonanceturret', 'sunsetturret']);
});
