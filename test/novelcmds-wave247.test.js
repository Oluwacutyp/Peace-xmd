// Novel wave-247 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave247 } from '../src/novelcmds-wave247.js';

test('wave247 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave247(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackhillfort', 'dissenthillfort', 'lockhillfort', 'forfeithillfort', 'reprievehillfort', 'royaltyhillfort', 'reunionhillfort', 'resonancehillfort', 'sunsethillfort']);
});
