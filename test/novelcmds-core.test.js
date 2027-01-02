// Novel command-body split guard: core bodies register in the
// exact original order through the host cmd(), hand-door tables
// stay exported, pure helpers keep their shapes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerNovelCore, deathRoll, coreYield, moonPhase,
  SECT_SHOP, VAULT, PREY, RECIPES } from '../src/novelcmds-core.js';

test('core bodies register in original order, census shape kept', () => {
  const names = [];
  registerNovelCore((name, desc, run, aliases = []) =>
    names.push(name), {});
  assert.deepEqual(names, ['sectexam','disciple','sectshop','missionhall',
    'enlighten','absorbcore','auctionhouse','fame','ladders','fakerating',
    'hunger','moon','meritvault','soulhunt','elderlaw','manual','bloodbank',
    'qistage','packrules','chessgrade','companion','recipe','knights',
    'deathodds']);
});
test('hand-door tables + pure helpers exported with real shapes', () => {
  assert.ok(SECT_SHOP.some(x => x[1] === 'pill'));
  assert.ok(VAULT.length >= 8 && PREY.wolf && RECIPES.fangblade);
  assert.equal(deathRoll(() => 0.99), 'cripple');
  assert.equal(coreYield({ realm: 2 }, 2, 10).qi, 200);
  assert.equal(typeof moonPhase().full, 'boolean');
});
