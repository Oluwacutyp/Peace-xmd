// Novel wave-19 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave19 } from '../src/novelcmds-wave19.js';

test('wave19 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave19(name => names.push(name), {});
  assert.deepEqual(names, ['forgerylaw', 'dissentbid', 'lockcompound', 'forfeitclaim', 'reprieveclaim', 'royaltyclaimlaw', 'reunioncompound', 'resonanceclaim', 'sunsetclaim']);
});
