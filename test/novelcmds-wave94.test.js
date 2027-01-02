// Novel wave-94 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave94 } from '../src/novelcmds-wave94.js';

test('wave94 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave94(name => names.push(name), {});
  assert.deepEqual(names, ['forgerydun', 'claimdun', 'ultimatedun', 'endowmentdun', 'releasedun', 'graduationdun', 'dividenddun', 'yielddun', 'paneldun']);
});
