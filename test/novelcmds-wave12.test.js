// Novel wave-12 split guard: bodies register in original order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelWave12 } from '../src/novelcmds-wave12.js';

test('wave12 bodies register in original order', () => {
  const names = [];
  const out = registerNovelWave12(name => names.push(name), {});
  assert.deepEqual(names, ['relicprovenance', 'precedentdissent', 'curseoverride', 'regentappeal', 'leagueplayoff', 'royaltyaudit', 'gen10syndicate', 'hallcapstone', 'treatyrenewal']);
});
