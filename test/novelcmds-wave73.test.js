// Novel wave-73 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave73 } from '../src/novelcmds-wave73.js';

test('wave73 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave73(name => names.push(name), {});
  assert.deepEqual(names, ['buybackhenge', 'dissenthenge', 'lockhenge', 'forfeithenge', 'reprievehenge', 'royaltyhenge', 'reunionhenge', 'resonancehenge', 'sunsethenge']);
});
