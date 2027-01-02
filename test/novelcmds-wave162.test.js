// Novel wave-162 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave162 } from '../src/novelcmds-wave162.js';

test('wave162 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave162(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerybanquette', 'claimbanquette', 'ultimatebanquette', 'endowmentbanquette', 'releasebanquette', 'graduationbanquette', 'dividendbanquette', 'yieldbanquette', 'panelbanquette']);
});
