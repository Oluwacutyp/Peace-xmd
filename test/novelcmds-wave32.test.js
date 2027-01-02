// Novel wave-32 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave32 } from '../src/novelcmds-wave32.js';

test('wave32 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave32(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryledger', 'claimledger', 'ultimateledger', 'endowmentledger', 'releaseledger', 'graduationledger', 'dividendledger', 'yieldledger', 'panelledger']);
});
