// Novel wave-223 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave223 } from '../src/novelcmds-wave223.js';

test('wave223 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave223(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackcitadel', 'dissentcitadel', 'lockcitadel', 'forfeitcitadel', 'reprievecitadel', 'royaltycitadel', 'reunioncitadel', 'resonancecitadel', 'sunsetcitadel']);
});
