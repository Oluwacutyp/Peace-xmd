// Novel wave-253 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave253 } from '../src/novelcmds-wave253.js';

test('wave253 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave253(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcastrum', 'dissentcastrum', 'lockcastrum', 'forfeitcastrum', 'reprievecastrum', 'royaltycastrum', 'reunioncastrum', 'resonancecastrum', 'sunsetcastrum']);
});
