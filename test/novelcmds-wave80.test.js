// Novel wave-80 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave80 } from '../src/novelcmds-wave80.js';

test('wave80 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave80(name => names.push(name), {});
  assert.deepEqual(names, ['forgerymegalith', 'claimmegalith', 'ultimatemegalith', 'endowmentmegalith', 'releasemegalith', 'graduationmegalith', 'dividendmegalith', 'yieldmegalith', 'panelmegalith']);
});
