// Novel wave-48 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave48 } from '../src/novelcmds-wave48.js';

test('wave48 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave48(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycanon', 'claimcanon', 'ultimatecanon', 'endowmentcanon', 'releasecanon', 'graduationcanon', 'dividendcanon', 'yieldcanon', 'panelcanon']);
});
