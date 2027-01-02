// Novel wave-102 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave102 } from '../src/novelcmds-wave102.js';

test('wave102 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave102(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybailey', 'claimbailey', 'ultimatebailey', 'endowmentbailey', 'releasebailey', 'graduationbailey', 'dividendbailey', 'yieldbailey', 'panelbailey']);
});
