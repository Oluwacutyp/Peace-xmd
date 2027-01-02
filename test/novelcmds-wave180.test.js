// Novel wave-180 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave180 } from '../src/novelcmds-wave180.js';

test('wave180 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave180(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryplaceofarms', 'claimplaceofarms', 'ultimateplaceofarms', 'endowmentplaceofarms', 'releaseplaceofarms', 'graduationplaceofarms', 'dividendplaceofarms', 'yieldplaceofarms', 'panelplaceofarms']);
});
