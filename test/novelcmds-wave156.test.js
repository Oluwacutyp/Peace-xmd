// Novel wave-156 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave156 } from '../src/novelcmds-wave156.js';

test('wave156 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave156(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerylunette', 'claimlunette', 'ultimatelunette', 'endowmentlunette', 'releaselunette', 'graduationlunette', 'dividendlunette', 'yieldlunette', 'panellunette']);
});
