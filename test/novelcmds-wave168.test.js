// Novel wave-168 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave168 } from '../src/novelcmds-wave168.js';

test('wave168 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave168(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryditch', 'claimditch', 'ultimateditch', 'endowmentditch', 'releaseditch', 'graduationditch', 'dividendditch', 'yieldditch', 'panelditch']);
});
