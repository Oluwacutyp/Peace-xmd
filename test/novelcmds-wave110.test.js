// Novel wave-110 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave110 } from '../src/novelcmds-wave110.js';

test('wave110 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave110(name => names.push(name), {});
  assert.deepEqual(names, ['forgerymachicolation', 'claimmachicolation', 'ultimatemachicolation', 'endowmentmachicolation', 'releasemachicolation', 'graduationmachicolation', 'dividendmachicolation', 'yieldmachicolation', 'panelmachicolation']);
});
