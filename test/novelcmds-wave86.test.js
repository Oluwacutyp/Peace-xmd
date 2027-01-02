// Novel wave-86 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave86 } from '../src/novelcmds-wave86.js';

test('wave86 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave86(name => names.push(name), {});
  assert.deepEqual(names, ['forgerysarsen', 'claimsarsen', 'ultimatesarsen', 'endowmentsarsen', 'releasesarsen', 'graduationsarsen', 'dividendsarsen', 'yieldsarsen', 'panelsarsen']);
});
