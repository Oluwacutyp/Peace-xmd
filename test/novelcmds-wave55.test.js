// Novel wave-55 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave55 } from '../src/novelcmds-wave55.js';

test('wave55 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave55(name => names.push(name), {});
  assert.deepEqual(names, ['buybackstele', 'dissentstele', 'lockstele', 'forfeitstele', 'reprievestele', 'royaltystele', 'reunionstele', 'resonancestele', 'sunsetstele']);
});
