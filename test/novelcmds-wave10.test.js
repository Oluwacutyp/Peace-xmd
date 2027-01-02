// Novel wave-10 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave10 } from '../src/novelcmds-wave10.js';

test('wave10 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave10(name => names.push(name), {});
  assert.deepEqual(names, ['heirinherit', 'cursefusion', 'regentaudit', 'stableleague', 'patentterm', 'petvoid', 'hallpool', 'treatyratify']);
});
