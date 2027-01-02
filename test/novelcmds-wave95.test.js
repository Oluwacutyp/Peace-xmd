// Novel wave-95 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave95 } from '../src/novelcmds-wave95.js';

test('wave95 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave95(name => names.push(name), {});
  assert.deepEqual(names, ['buybackrath', 'dissentrath', 'lockrath', 'forfeitrath', 'reprieverath', 'royaltyrath', 'reunionrath', 'resonancerath', 'sunsetrath']);
});
