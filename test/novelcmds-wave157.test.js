// Novel wave-157 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave157 } from '../src/novelcmds-wave157.js';

test('wave157 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave157(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackbonnet', 'dissentbonnet', 'lockbonnet', 'forfeitbonnet', 'reprievebonnet', 'royaltybonnet', 'reunionbonnet', 'resonancebonnet', 'sunsetbonnet']);
});
