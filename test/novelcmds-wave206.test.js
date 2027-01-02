// Novel wave-206 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave206 } from '../src/novelcmds-wave206.js';

test('wave206 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave206(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerypostern', 'claimpostern', 'ultimatepostern', 'endowmentpostern', 'releasepostern', 'graduationpostern', 'dividendpostern', 'yieldpostern', 'panelpostern']);
});
