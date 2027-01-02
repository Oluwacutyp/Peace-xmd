// Novel wave-259 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave259 } from '../src/novelcmds-wave259.js';

test('wave259 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave259(name => names.push(name), { C: [] });
  assert.deepEqual(names, ['buybacktowerhouse', 'dissenttowerhouse', 'locktowerhouse', 'forfeittowerhouse', 'reprievetowerhouse', 'royaltytowerhouse', 'reuniontowerhouse', 'resonancetowerhouse', 'sunsettowerhouse']);
});
