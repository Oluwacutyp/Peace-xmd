// Novel wave-237 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave237 } from '../src/novelcmds-wave237.js';

test('wave237 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave237(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackwagenburg', 'dissentwagenburg', 'lockwagenburg', 'forfeitwagenburg', 'reprievewagenburg', 'royaltywagenburg', 'reunionwagenburg', 'resonancewagenburg', 'sunsetwagenburg']);
});
