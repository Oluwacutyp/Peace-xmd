// Novel wave-203 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave203 } from '../src/novelcmds-wave203.js';

test('wave203 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave203(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacksallyport', 'dissentsallyport', 'locksallyport', 'forfeitsallyport', 'reprievesallyport', 'royaltysallyport', 'reunionsallyport', 'resonancesallyport', 'sunsetsallyport']);
});
