// Novel wave-262 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave262 } from '../src/novelcmds-wave262.js';

test('wave262 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave262(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerypeletower', 'claimpeletower', 'ultimatepeletower', 'endowmentpeletower', 'releasepeletower', 'graduationpeletower', 'dividendpeletower', 'yieldpeletower', 'panelpeletower']);
});
