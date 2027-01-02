// Novel wave-125 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave125 } from '../src/novelcmds-wave125.js';

test('wave125 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave125(name => names.push(name), {});
  assert.deepEqual(names, ['buybackravelin', 'dissentravelin', 'lockravelin', 'forfeitravelin', 'reprieveravelin', 'royaltyravelin', 'reunionravelin', 'resonanceravelin', 'sunsetravelin']);
});
