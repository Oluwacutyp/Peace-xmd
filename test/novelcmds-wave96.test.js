// Novel wave-96 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave96 } from '../src/novelcmds-wave96.js';

test('wave96 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave96(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryrath', 'claimrath', 'ultimaterath', 'endowmentrath', 'releaserath', 'graduationrath', 'dividendrath', 'yieldrath', 'panelrath']);
});
