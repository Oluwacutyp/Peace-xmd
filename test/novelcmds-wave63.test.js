// Novel wave-63 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave63 } from '../src/novelcmds-wave63.js';

test('wave63 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave63(name => names.push(name), {});
  assert.deepEqual(names, ['buybackmenhir', 'dissentmenhir', 'lockmenhir', 'forfeitmenhir', 'reprievemenhir', 'royaltymenhir', 'reunionmenhir', 'resonancemenhir', 'sunsetmenhir']);
});
