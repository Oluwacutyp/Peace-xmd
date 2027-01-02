// Novel wave-72 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave72 } from '../src/novelcmds-wave72.js';

test('wave72 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave72(name => names.push(name), {});
  assert.deepEqual(names, ['forgerytrilithon', 'claimtrilithon', 'ultimatetrilithon', 'endowmenttrilithon', 'releasetrilithon', 'graduationtrilithon', 'dividendtrilithon', 'yieldtrilithon', 'paneltrilithon']);
});
