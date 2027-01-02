// Novel wave-296 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave296 } from '../src/novelcmds-wave296.js';

test('wave296 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave296(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycastlekeep', 'claimcastlekeep', 'ultimatecastlekeep', 'endowmentcastlekeep', 'releasecastlekeep', 'graduationcastlekeep', 'dividendcastlekeep', 'yieldcastlekeep', 'panelcastlekeep']);
});
