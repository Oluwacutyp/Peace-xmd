// Novel wave-17 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave17 } from '../src/novelcmds-wave17.js';

test('wave17 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave17(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycompound', 'dissentcompound', 'lockprecedent', 'forfeitroyalty', 'reprievedividend', 'royaltycompound', 'reunionreinvest', 'resonancedividend', 'sunsetroyalty']);
});
