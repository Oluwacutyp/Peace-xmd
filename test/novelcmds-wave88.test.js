// Novel wave-88 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave88 } from '../src/novelcmds-wave88.js';

test('wave88 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave88(name => names.push(name), {});
  assert.deepEqual(names, ['forgerylintel', 'claimlintel', 'ultimatelintel', 'endowmentlintel', 'releaselintel', 'graduationlintel', 'dividendlintel', 'yieldlintel', 'panellintel']);
});
