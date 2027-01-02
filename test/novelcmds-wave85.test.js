// Novel wave-85 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave85 } from '../src/novelcmds-wave85.js';

test('wave85 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave85(name => names.push(name), {});
  assert.deepEqual(names, ['buybacksarsen', 'dissentsarsen', 'locksarsen', 'forfeitsarsen', 'reprievesarsen', 'royaltysarsen', 'reunionsarsen', 'resonancesarsen', 'sunsetsarsen']);
});
