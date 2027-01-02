// Novel wave-135 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave135 } from '../src/novelcmds-wave135.js';

test('wave135 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave135(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcrownwork', 'dissentcrownwork', 'lockcrownwork', 'forfeitcrownwork', 'reprievecrownwork', 'royaltycrownwork', 'reunioncrownwork', 'resonancecrownwork', 'sunsetcrownwork']);
});
