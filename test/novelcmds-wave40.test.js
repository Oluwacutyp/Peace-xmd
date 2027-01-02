// Novel wave-40 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave40 } from '../src/novelcmds-wave40.js';

test('wave40 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave40(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryedict', 'claimedict', 'ultimateedict', 'endowmentedict', 'releaseedict', 'graduationedict', 'dividendedict', 'yieldedict', 'paneledict']);
});
