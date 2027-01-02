// Novel wave-257 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave257 } from '../src/novelcmds-wave257.js';

test('wave257 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave257(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackshellkeep', 'dissentshellkeep', 'lockshellkeep', 'forfeitshellkeep', 'reprieveshellkeep', 'royaltyshellkeep', 'reunionshellkeep', 'resonanceshellkeep', 'sunsetshellkeep']);
});
