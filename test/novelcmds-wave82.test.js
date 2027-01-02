// Novel wave-82 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave82 } from '../src/novelcmds-wave82.js';

test('wave82 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave82(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryorthostat', 'claimorthostat', 'ultimateorthostat', 'endowmentorthostat', 'releaseorthostat', 'graduationorthostat', 'dividendorthostat', 'yieldorthostat', 'panelorthostat']);
});
