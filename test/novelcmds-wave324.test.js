// Novel wave-324 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave324 } from '../src/novelcmds-wave324.js';

test('wave324 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave324(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryhighwall', 'claimhighwall', 'ultimatehighwall', 'endowmenthighwall', 'releasehighwall', 'graduationhighwall', 'dividendhighwall', 'yieldhighwall', 'panelhighwall']);
});
