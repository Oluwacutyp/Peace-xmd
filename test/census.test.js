import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALL_COMMANDS } from '../src/registry.js';

// Registry census guard: a stale commands.js push once clobbered the invent
// registration (ghostpoll/announceat/rsvp/rollcall/countdown vanished while
// src/invent.js stayed on disk). Buried = absent, so every recent lane's
// primaries are pinned here by name, and the measured count pins must agree
// with package.json. When a lane adds commands, update the pins in the same
// push — never let a merge silently drop a lane.
const RECENT_LANES = {
  invent: ['ghostpoll', 'announceat', 'rsvp', 'rollcall', 'countdown'],
  fakecall: ['fakecall'],
  products: ['products'],
  livephoto: ['livephoto'],
  pollv6: ['poll'],
  status: ['autolike', 'autostatus'],
  smd: ['tickets', 'ticket', 'menustyle', 'moneyledger'],
  imagine: ['imagine'],
  playvv: ['play', 'viewonce'], // .vv is viewonce's alias, checked below
  selfreply: ['selfreply'],
  syndicate: ['clan','lawyer'],
  aurabanner: ['aurabanner'],
  voicewave: ['voicewave'],
};

test('census: every recent lane registered, no duplicate names', () => {
  const primaries = ALL_COMMANDS.map(c => c.name);
  const allNames = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  for (const [lane, cmds] of Object.entries(RECENT_LANES))
    for (const n of cmds)
      assert.ok(primaries.includes(n), `${lane} lane command .${n} missing from registry`);
  for (const a of ['vv', 'catalog', 'fakevideocall', 'motionphoto', 'proverb'])
    assert.ok(allNames.includes(a), `alias .${a} missing`);
  assert.equal(new Set(primaries).size, primaries.length, 'duplicate primaries');
  assert.equal(new Set(allNames).size, allNames.length, 'duplicate names+aliases');
});

test('census: measured pins agree with package.json description', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const pinned = Number(pkg.description.match(/\((\d+) commands\)/)?.[1]);
  assert.equal(ALL_COMMANDS.length, pinned,
    `registry ${ALL_COMMANDS.length} != package.json pin ${pinned}`);
  assert.equal(ALL_COMMANDS.length, 3666);
  assert.equal(ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]).length, 10050); // +proverb/proverbs aliases (headfix)
});
