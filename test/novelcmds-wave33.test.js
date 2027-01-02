// Novel wave-33 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave33 } from '../src/novelcmds-wave33.js';

test('wave33 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave33(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcharter', 'dissentcharter', 'lockcharter', 'forfeitcharter', 'reprievecharter', 'royaltycharter', 'reunioncharter', 'resonancecharter', 'sunsetcharter']);
});
