// Novel wave-126 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave126 } from '../src/novelcmds-wave126.js';

test('wave126 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave126(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryravelin', 'claimravelin', 'ultimateravelin', 'endowmentravelin', 'releaseravelin', 'graduationravelin', 'dividendravelin', 'yieldravelin', 'panelravelin']);
});
