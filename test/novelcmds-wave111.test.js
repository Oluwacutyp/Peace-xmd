// Novel wave-111 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave111 } from '../src/novelcmds-wave111.js';

test('wave111 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave111(name => names.push(name), {});
  assert.deepEqual(names, ['buybackportcullis', 'dissentportcullis', 'lockportcullis', 'forfeitportcullis', 'reprieveportcullis', 'royaltyportcullis', 'reunionportcullis', 'resonanceportcullis', 'sunsetportcullis']);
});
