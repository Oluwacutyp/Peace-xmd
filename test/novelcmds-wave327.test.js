// Novel wave-327 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave327 } from '../src/novelcmds-wave327.js';

test('wave327 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave327(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackouterwall', 'dissentouterwall', 'lockouterwall', 'forfeitouterwall', 'reprieveouterwall', 'royaltyouterwall', 'reunionouterwall', 'resonanceouterwall', 'sunsetouterwall']);
});
