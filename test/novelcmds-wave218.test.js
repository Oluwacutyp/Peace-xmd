// Novel wave-218 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave218 } from '../src/novelcmds-wave218.js';

test('wave218 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave218(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerygabion', 'claimgabion', 'ultimategabion', 'endowmentgabion', 'releasegabion', 'graduationgabion', 'dividendgabion', 'yieldgabion', 'panelgabion']);
});
