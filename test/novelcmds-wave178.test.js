// Novel wave-178 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave178 } from '../src/novelcmds-wave178.js';

test('wave178 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave178(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryorillon', 'claimorillon', 'ultimateorillon', 'endowmentorillon', 'releaseorillon', 'graduationorillon', 'dividendorillon', 'yieldorillon', 'panelorillon']);
});
