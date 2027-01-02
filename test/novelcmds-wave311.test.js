// Novel wave-311 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave311 } from '../src/novelcmds-wave311.js';

test('wave311 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave311(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcliffkeep', 'dissentcliffkeep', 'lockcliffkeep', 'forfeitcliffkeep', 'reprievecliffkeep', 'royaltycliffkeep', 'reunioncliffkeep', 'resonancecliffkeep', 'sunsetcliffkeep']);
});
