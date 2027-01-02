// Novel wave-246 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave246 } from '../src/novelcmds-wave246.js';

test('wave246 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave246(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerykraal', 'claimkraal', 'ultimatekraal', 'endowmentkraal', 'releasekraal', 'graduationkraal', 'dividendkraal', 'yieldkraal', 'panelkraal']);
});
