// Novel wave-83 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave83 } from '../src/novelcmds-wave83.js';

test('wave83 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave83(name => names.push(name), {});
  assert.deepEqual(names, ['buybackcapstone', 'dissentcapstone', 'lockcapstone', 'forfeitcapstone', 'reprievecapstone', 'royaltycapstone', 'reunioncapstone', 'resonancecapstone', 'sunsetcapstone']);
});
