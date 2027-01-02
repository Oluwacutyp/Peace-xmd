// Novel wave-148 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave148 } from '../src/novelcmds-wave148.js';

test('wave148 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave148(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['forgeryembrasure', 'claimembrasure', 'ultimateembrasure', 'endowmentembrasure', 'releaseembrasure', 'graduationembrasure', 'dividendembrasure', 'yieldembrasure', 'panelembrasure']);
});
