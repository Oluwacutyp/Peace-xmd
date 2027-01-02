// Novel wave-149 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave149 } from '../src/novelcmds-wave149.js';

test('wave149 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave149(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackmerlon', 'dissentmerlon', 'lockmerlon', 'forfeitmerlon', 'reprievemerlon', 'royaltymerlon', 'reunionmerlon', 'resonancemerlon', 'sunsetmerlon']);
});
