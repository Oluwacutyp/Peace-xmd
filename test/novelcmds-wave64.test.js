// Novel wave-64 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave64 } from '../src/novelcmds-wave64.js';

test('wave64 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave64(name => names.push(name), {});
  assert.deepEqual(names, ['forgerymenhir', 'claimmenhir', 'ultimatemenhir', 'endowmentmenhir', 'releasemenhir', 'graduationmenhir', 'dividendmenhir', 'yieldmenhir', 'panelmenhir']);
});
