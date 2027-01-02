// Novel wave-103 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave103 } from '../src/novelcmds-wave103.js';

test('wave103 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave103(name => names.push(name), {});
  assert.deepEqual(names, ['buybackkeep', 'dissentkeep', 'lockkeep', 'forfeitkeep', 'reprievekeep', 'royaltykeep', 'reunionkeep', 'resonancekeep', 'sunsetkeep']);
});
