// Novel wave-133 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave133 } from '../src/novelcmds-wave133.js';

test('wave133 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave133(name => names.push(name), {});
  assert.deepEqual(names, ['buybackhornwork', 'dissenthornwork', 'lockhornwork', 'forfeithornwork', 'reprievehornwork', 'royaltyhornwork', 'reunionhornwork', 'resonancehornwork', 'sunsethornwork']);
});
