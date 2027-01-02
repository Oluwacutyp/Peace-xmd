// Novel wave-229 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave229 } from '../src/novelcmds-wave229.js';

test('wave229 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave229(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybackchevauxdefrise', 'dissentchevauxdefrise', 'lockchevauxdefrise', 'forfeitchevauxdefrise', 'reprievechevauxdefrise', 'royaltychevauxdefrise', 'reunionchevauxdefrise', 'resonancechevauxdefrise', 'sunsetchevauxdefrise']);
});
