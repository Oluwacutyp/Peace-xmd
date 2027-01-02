// Novel wave-78 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave78 } from '../src/novelcmds-wave78.js';

test('wave78 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave78(name => names.push(name), {});
  assert.deepEqual(names, ['forgerytumulus', 'claimtumulus', 'ultimatetumulus', 'endowmenttumulus', 'releasetumulus', 'graduationtumulus', 'dividendtumulus', 'yieldtumulus', 'paneltumulus']);
});
