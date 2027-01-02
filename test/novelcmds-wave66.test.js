// Novel wave-66 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave66 } from '../src/novelcmds-wave66.js';

test('wave66 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave66(name => names.push(name), {});
  assert.deepEqual(names, ['forgerydolmen', 'claimdolmen', 'ultimatedolmen', 'endowmentdolmen', 'releasedolmen', 'graduationdolmen', 'dividenddolmen', 'yielddolmen', 'paneldolmen']);
});
