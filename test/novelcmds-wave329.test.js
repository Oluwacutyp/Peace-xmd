// Novel wave-329 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave329 } from '../src/novelcmds-wave329.js';

test('wave329 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave329(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackgatewall', 'dissentgatewall', 'lockgatewall', 'forfeitgatewall', 'reprievegatewall', 'royaltygatewall', 'reuniongatewall', 'resonancegatewall', 'sunsetgatewall']);
});
