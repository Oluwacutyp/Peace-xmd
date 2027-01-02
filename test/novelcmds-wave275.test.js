// Novel wave-275 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave275 } from '../src/novelcmds-wave275.js';

test('wave275 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave275(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackkeepfast', 'dissentkeepfast', 'lockkeepfast', 'forfeitkeepfast', 'reprievekeepfast', 'royaltykeepfast', 'reunionkeepfast', 'resonancekeepfast', 'sunsetkeepfast']);
});
