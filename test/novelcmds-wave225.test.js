// Novel wave-225 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave225 } from '../src/novelcmds-wave225.js';

test('wave225 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave225(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackflank', 'dissentflank', 'lockflank', 'forfeitflank', 'reprieveflank', 'royaltyflank', 'reunionflank', 'resonanceflank', 'sunsetflank']);
});
