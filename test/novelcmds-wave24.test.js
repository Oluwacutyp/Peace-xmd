// Novel wave-24 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave24 } from '../src/novelcmds-wave24.js';

test('wave24 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave24(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycite', 'claimmark', 'ultimatemark', 'endowmentmark', 'releasemark', 'graduationmark', 'dividendmark', 'yieldcite', 'panelmark']);
});
