// Novel wave-332 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave332 } from '../src/novelcmds-wave332.js';

test('wave332 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave332(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerytowerwall', 'claimtowerwall', 'ultimatetowerwall', 'endowmenttowerwall', 'releasetowerwall', 'graduationtowerwall', 'dividendtowerwall', 'yieldtowerwall', 'paneltowerwall']);
});
