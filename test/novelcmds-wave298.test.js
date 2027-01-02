// Novel wave-298 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave298 } from '../src/novelcmds-wave298.js';

test('wave298 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave298(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryforthouse', 'claimforthouse', 'ultimateforthouse', 'endowmentforthouse', 'releaseforthouse', 'graduationforthouse', 'dividendforthouse', 'yieldforthouse', 'panelforthouse']);
});
