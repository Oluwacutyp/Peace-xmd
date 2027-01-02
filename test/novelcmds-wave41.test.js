// Novel wave-41 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave41 } from '../src/novelcmds-wave41.js';

test('wave41 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave41(name => names.push(name), {});
  assert.deepEqual(names, ['buybackmandate', 'dissentmandate', 'lockmandate', 'forfeitmandate', 'reprievemandate', 'royaltymandate', 'reunionmandate', 'resonancemandate', 'sunsetmandate']);
});
