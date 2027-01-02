// Novel wave-122 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave122 } from '../src/novelcmds-wave122.js';

test('wave122 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave122(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryredoubt', 'claimredoubt', 'ultimateredoubt', 'endowmentredoubt', 'releaseredoubt', 'graduationredoubt', 'dividendredoubt', 'yieldredoubt', 'panelredoubt']);
});
