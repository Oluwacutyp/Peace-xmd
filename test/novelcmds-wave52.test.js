// Novel wave-52 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave52 } from '../src/novelcmds-wave52.js';

test('wave52 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave52(name => names.push(name), {});
  assert.deepEqual(names, ['forgerytome', 'claimtome', 'ultimatetome', 'endowmenttome', 'releasetome', 'graduationtome', 'dividendtome', 'yieldtome', 'paneltome']);
});
