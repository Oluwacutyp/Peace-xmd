// Novel wave-264 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave264 } from '../src/novelcmds-wave264.js';

test('wave264 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave264(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryfortalice', 'claimfortalice', 'ultimatefortalice', 'endowmentfortalice', 'releasefortalice', 'graduationfortalice', 'dividendfortalice', 'yieldfortalice', 'panelfortalice']);
});
