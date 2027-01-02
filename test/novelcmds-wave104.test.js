// Novel wave-104 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave104 } from '../src/novelcmds-wave104.js';

test('wave104 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave104(name => names.push(name), {});
  assert.deepEqual(names, ['forgerykeep', 'claimkeep', 'ultimatekeep', 'endowmentkeep', 'releasekeep', 'graduationkeep', 'dividendkeep', 'yieldkeep', 'panelkeep']);
});
