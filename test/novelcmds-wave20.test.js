// Novel wave-20 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave20 } from '../src/novelcmds-wave20.js';

test('wave20 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave20(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcompound', 'claimbid', 'ultimatelaw', 'endowmentlaw', 'releaselaw', 'graduationlaw', 'dividendcompound', 'yieldlaw', 'panellaw']);
});
