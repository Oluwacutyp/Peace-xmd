// Novel wave-289 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave289 } from '../src/novelcmds-wave289.js';

test('wave289 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave289(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackinnerbailey', 'dissentinnerbailey', 'lockinnerbailey', 'forfeitinnerbailey', 'reprieveinnerbailey', 'royaltyinnerbailey', 'reunioninnerbailey', 'resonanceinnerbailey', 'sunsetinnerbailey']);
});
