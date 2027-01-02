// Novel wave-118 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave118 } from '../src/novelcmds-wave118.js';

test('wave118 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave118(name => names.push(name), {});
  assert.deepEqual(names, ['forgeryturret', 'claimturret', 'ultimateturret', 'endowmentturret', 'releaseturret', 'graduationturret', 'dividendturret', 'yieldturret', 'panelturret']);
});
