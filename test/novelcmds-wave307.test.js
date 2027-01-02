// Novel wave-307 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave307 } from '../src/novelcmds-wave307.js';

test('wave307 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave307(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackironkeep', 'dissentironkeep', 'lockironkeep', 'forfeitironkeep', 'reprieveironkeep', 'royaltyironkeep', 'reunionironkeep', 'resonanceironkeep', 'sunsetironkeep']);
});
