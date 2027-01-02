// Novel wave-194 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave194 } from '../src/novelcmds-wave194.js';

test('wave194 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave194(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryfosse', 'claimfosse', 'ultimatefosse', 'endowmentfosse', 'releasefosse', 'graduationfosse', 'dividendfosse', 'yieldfosse', 'panelfosse']);
});
