// Novel wave-254 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave254 } from '../src/novelcmds-wave254.js';

test('wave254 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave254(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerycastrum', 'claimcastrum', 'ultimatecastrum', 'endowmentcastrum', 'releasecastrum', 'graduationcastrum', 'dividendcastrum', 'yieldcastrum', 'panelcastrum']);
});
