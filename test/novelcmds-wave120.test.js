// Novel wave-120 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave120 } from '../src/novelcmds-wave120.js';

test('wave120 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave120(name => names.push(name), {});
  assert.deepEqual(names, ['forgerybastion', 'claimbastion', 'ultimatebastion', 'endowmentbastion', 'releasebastion', 'graduationbastion', 'dividendbastion', 'yieldbastion', 'panelbastion']);
});
