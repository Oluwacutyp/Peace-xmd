// Novel wave-204 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave204 } from '../src/novelcmds-wave204.js';

test('wave204 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave204(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerysallyport', 'claimsallyport', 'ultimatesallyport', 'endowmentsallyport', 'releasesallyport', 'graduationsallyport', 'dividendsallyport', 'yieldsallyport', 'panelsallyport']);
});
