// Novel wave-31 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave31 } from '../src/novelcmds-wave31.js';

test('wave31 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave31(name => names.push(name), {});
  assert.deepEqual(names, ['buybackledger', 'dissentledger', 'lockledger', 'forfeitledger', 'reprieveledger', 'royaltyledger', 'reunionledger', 'resonanceledger', 'sunsetledger']);
});
