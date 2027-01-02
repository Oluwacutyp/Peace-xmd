// Novel wave-273 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave273 } from '../src/novelcmds-wave273.js';

test('wave273 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave273(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackwatchtower', 'dissentwatchtower', 'lockwatchtower', 'forfeitwatchtower', 'reprievewatchtower', 'royaltywatchtower', 'reunionwatchtower', 'resonancewatchtower', 'sunsetwatchtower']);
});
