// Novel wave-136 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave136 } from '../src/novelcmds-wave136.js';

test('wave136 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave136(name => names.push(name), {});
  assert.deepEqual(names, ['forgerycrownwork', 'claimcrownwork', 'ultimatecrownwork', 'endowmentcrownwork', 'releasecrownwork', 'graduationcrownwork', 'dividendcrownwork', 'yieldcrownwork', 'panelcrownwork']);
});
