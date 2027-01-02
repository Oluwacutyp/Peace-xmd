// Novel wave-319 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave319 } from '../src/novelcmds-wave319.js';

test('wave319 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave319(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackshieldwall', 'dissentshieldwall', 'lockshieldwall', 'forfeitshieldwall', 'reprieveshieldwall', 'royaltyshieldwall', 'reunionshieldwall', 'resonanceshieldwall', 'sunsetshieldwall']);
});
