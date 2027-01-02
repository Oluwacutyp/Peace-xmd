// Novel wave-240 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave240 } from '../src/novelcmds-wave240.js';

test('wave240 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave240(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgerylaager', 'claimlaager', 'ultimatelager', 'endowmentlaager', 'releaselaager', 'graduationlaager', 'dividendlaager', 'yieldlaager', 'panellaager']);
});
