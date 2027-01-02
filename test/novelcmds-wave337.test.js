// Novel wave-337 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave337 } from '../src/novelcmds-wave337.js';

test('wave337 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave337(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackkeepwall', 'dissentkeepwall', 'lockkeepwall', 'forfeitkeepwall', 'reprievekeepwall', 'royaltykeepwall', 'reunionkeepwall', 'resonancekeepwall', 'sunsetkeepwall']);
});
