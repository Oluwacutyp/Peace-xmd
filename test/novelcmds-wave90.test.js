// Novel wave-90 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave90 } from '../src/novelcmds-wave90.js';

test('wave90 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave90(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryquern', 'claimquern', 'ultimatequern', 'endowmentquern', 'releasequern', 'graduationquern', 'dividendquern', 'yieldquern', 'panelquern']);
});
