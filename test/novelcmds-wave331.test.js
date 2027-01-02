// Novel wave-331 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave331 } from '../src/novelcmds-wave331.js';

test('wave331 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave331(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacktowerwall', 'dissenttowerwall', 'locktowerwall', 'forfeittowerwall', 'reprievetowerwall', 'royaltytowerwall', 'reuniontowerwall', 'resonancetowerwall', 'sunsettowerwall']);
});
