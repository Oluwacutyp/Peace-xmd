// Novel wave-166 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave166 } from '../src/novelcmds-wave166.js';

test('wave166 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave166(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryscarp', 'claimscarp', 'ultimatescarp', 'endowmentscarp', 'releasescarp', 'graduationscarp', 'dividendscarp', 'yieldscarp', 'panelscarp']);
});
