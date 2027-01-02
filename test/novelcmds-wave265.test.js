// Novel wave-265 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave265 } from '../src/novelcmds-wave265.js';

test('wave265 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave265(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackbastionkeep', 'dissentbastionkeep', 'lockbastionkeep', 'forfeitbastionkeep', 'reprievebastionkeep', 'royaltybastionkeep', 'reunionbastionkeep', 'resonancebastionkeep', 'sunsetbastionkeep']);
});
