// Novel wave-7 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave7 } from '../src/novelcmds-wave7.js';

test('wave7 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave7(name => names.push(name), {});
  assert.deepEqual(names, ['heirtourney', 'raiddraft', 'mayorbudget', 'mutlineage', 'poisonpatent', 'petorigin', 'hunterguild', 'heirwar']);
});
