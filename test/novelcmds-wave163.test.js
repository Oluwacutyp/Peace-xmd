// Novel wave-163 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave163 } from '../src/novelcmds-wave163.js';

test('wave163 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave163(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackterreplein', 'dissentterreplein', 'lockterreplein', 'forfeitterreplein', 'reprieveterreplein', 'royaltyterreplein', 'reunionterreplein', 'resonanceterreplein', 'sunsetterreplein']);
});
