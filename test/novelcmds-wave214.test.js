// Novel wave-214 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave214 } from '../src/novelcmds-wave214.js';

test('wave214 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave214(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerypalisade', 'claimpalisade', 'ultimatepalisade', 'endowmentpalisade', 'releasepalisade', 'graduationpalisade', 'dividendpalisade', 'yieldpalisade', 'panelpalisade']);
});
