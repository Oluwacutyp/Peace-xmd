// Novel wave-250 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave250 } from '../src/novelcmds-wave250.js';

test('wave250 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave250(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryoppidum', 'claimoppidum', 'ultimateoppidum', 'endowmentoppidum', 'releaseoppidum', 'graduationoppidum', 'dividendoppidum', 'yieldoppidum', 'paneloppidum']);
});
