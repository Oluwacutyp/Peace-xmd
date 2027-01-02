// Novel wave-44 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave44 } from '../src/novelcmds-wave44.js';

test('wave44 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave44(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryordinance', 'claimordinance', 'ultimateordinance', 'endowmentordinance', 'releaseordinance', 'graduationordinance', 'dividendordinance', 'yieldordinance', 'panelordinance']);
});
