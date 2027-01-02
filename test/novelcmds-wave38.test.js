// Novel wave-38 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave38 } from '../src/novelcmds-wave38.js';

test('wave38 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave38(name => names.push(name), {});
  assert.deepEqual(names, ['forgerydecree', 'claimdecree', 'ultimatedecree', 'endowmentdecree', 'releasedecree', 'graduationdecree', 'dividenddecree', 'yielddecree', 'paneldecree']);
});
