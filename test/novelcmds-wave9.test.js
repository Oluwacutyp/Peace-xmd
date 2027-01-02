// Novel wave-9 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave9 } from '../src/novelcmds-wave9.js';

test('wave9 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave9(name => names.push(name), {});
  assert.deepEqual(names, ['heirset', 'cursephase', 'taxappeal', 'stablebreed', 'patentmarket', 'petdao', 'hunterhall', 'treatylaw']);
});
