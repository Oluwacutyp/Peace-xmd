// Novel wave-191 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave191 } from '../src/novelcmds-wave191.js';

test('wave191 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave191(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackmoat', 'dissentmoat', 'lockmoat', 'forfeitmoat', 'reprievemoat', 'royaltymoat', 'reunionmoat', 'resonancemoat', 'sunsetmoat']);
});
