// Novel wave-190 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave190 } from '../src/novelcmds-wave190.js';

test('wave190 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave190(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryenceinte', 'claimenceinte', 'ultimateenceinte', 'endowmentenceinte', 'releaseenceinte', 'graduationenceinte', 'dividendenceinte', 'yieldenceinte', 'panelenceinte']);
});
