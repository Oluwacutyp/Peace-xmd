// Novel wave-23 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave23 } from '../src/novelcmds-wave23.js';

test('wave23 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave23(name => names.push(name), {});
  assert.deepEqual(names, ['forgerymark', 'dissentcite', 'lockmark', 'forfeitmark', 'reprievemark', 'royaltymark', 'reunionmark', 'resonancecite', 'sunsetmark']);
});
