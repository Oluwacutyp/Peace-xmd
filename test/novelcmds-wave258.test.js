// Novel wave-258 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave258 } from '../src/novelcmds-wave258.js';

test('wave258 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave258(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryshellkeep', 'claimshellkeep', 'ultimateshellkeep', 'endowmentshellkeep', 'releaseshellkeep', 'graduationshellkeep', 'dividendshellkeep', 'yieldshellkeep', 'panelshellkeep']);
});
