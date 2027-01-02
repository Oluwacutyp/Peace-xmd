// Novel wave-308 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave308 } from '../src/novelcmds-wave308.js';

test('wave308 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave308(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryironkeep', 'claimironkeep', 'ultimateironkeep', 'endowmentironkeep', 'releaseironkeep', 'graduationironkeep', 'dividendironkeep', 'yieldironkeep', 'panelironkeep']);
});
