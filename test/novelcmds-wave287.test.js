// Novel wave-287 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave287 } from '../src/novelcmds-wave287.js';

test('wave287 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave287(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackouterbailey', 'dissentouterbailey', 'lockouterbailey', 'forfeitouterbailey', 'reprieveouterbailey', 'royaltyouterbailey', 'reunionouterbailey', 'resonanceouterbailey', 'sunsetouterbailey']);
});
