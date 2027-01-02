// Novel wave-321 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave321 } from '../src/novelcmds-wave321.js';

test('wave321 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave321(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackstonewall', 'dissentstonewall', 'lockstonewall', 'forfeitstonewall', 'reprievestonewall', 'royaltystonewall', 'reunionstonewall', 'resonancestonewall', 'sunsetstonewall']);
});
