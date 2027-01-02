// Novel wave-53 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave53 } from '../src/novelcmds-wave53.js';

test('wave53 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave53(name => names.push(name), {});
  assert.deepEqual(names, ['buybackscroll', 'dissentscroll', 'lockscroll', 'forfeitscroll', 'reprievescroll', 'royaltyscroll', 'reunionscroll', 'resonancescroll', 'sunsetscroll']);
});
