// Novel wave-26 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave26 } from '../src/novelcmds-wave26.js';

test('wave26 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave26(name => names.push(name), {});
  assert.deepEqual(names, ['forgerygavel', 'claimgavel', 'ultimategavel', 'endowmentgavel', 'releasegavel', 'graduationgavel', 'dividendgavel', 'yieldgavel', 'panelgavel']);
});
