// Novel wave-109 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave109 } from '../src/novelcmds-wave109.js';

test('wave109 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave109(name => names.push(name), {});
  assert.deepEqual(names, ['buybackmachicolation', 'dissentmachicolation', 'lockmachicolation', 'forfeitmachicolation', 'reprievemachicolation', 'royaltymachicolation', 'reunionmachicolation', 'resonancemachicolation', 'sunsetmachicolation']);
});
