// Novel wave-18 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave18 } from '../src/novelcmds-wave18.js';

test('wave18 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave18(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryclaim', 'dissentclaim', 'lockroyalty', 'forfeitcompound', 'reprievecompound', 'royaltyclaim', 'reunionyield', 'resonancecompound', 'sunsetcompound']);
});
