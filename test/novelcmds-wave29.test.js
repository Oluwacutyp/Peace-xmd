// Novel wave-29 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave29 } from '../src/novelcmds-wave29.js';

test('wave29 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave29(name => names.push(name), {});
  assert.deepEqual(names, ['buybackvault', 'dissentvault', 'lockvault', 'forfeitvault', 'reprievevault', 'royaltyvault', 'reunionvault', 'resonancevault', 'sunsetvault']);
});
