// Novel wave-45 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave45 } from '../src/novelcmds-wave45.js';

test('wave45 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave45(name => names.push(name), {});
  assert.deepEqual(names, ['buybackstatute', 'dissentstatute', 'lockstatute', 'forfeitstatute', 'reprievestatute', 'royaltystatute', 'reunionstatute', 'resonancestatute', 'sunsetstatute']);
});
