import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel, NOVEL_COMMANDS } from '../src/novelsystems.js';

// Value words: catalog ids / kinds / regions / tribute kinds past a
// known sub (higherfaction pledge/tribute, immortalsect join/tribute,
// higherworld travel, worldevo feed, factionwar/pact regions,
// settlement buildings, decrees, regalia pieces, reincarnate spend,
// sectshop items, pet branches, majorquest rewards, antidote
// recipes, auction/consign kinds, meritvault skills/deeds...).
// Bogus values were usage-refused in-body unnamed — or masked behind
// pledge/join/mayor/heir/no-pet checks. .factionwar declare [region]
// was advertised but Extra-refused by arity, and a bogus region
// would silently fall back to the home region. Guard in
// novelHandDoor names the bogus word, nothing done; bare doors keep
// in-body usage/status; clean values reach their branch.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 1000000; j.cores = 1000; j.energy = 10000;
  j.realm = 5; j.contribution = 10000;
  const n = ensureNovel(u); n.fame = 100; n.legacyPts = 50;
  n.citizen.pts = 500; n.citizen.lifetime = 500;
  return { p, u, j, n }; };
const say = (p, text) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true });

const BOGUS = [
  '.higherfaction pledge boguszz', '.higherfaction tribute boguszz 10',
  '.immortalsect join boguszz', '.immortalsect tribute boguszz 10',
  '.higherworld travel boguszz', '.worldevo feed boguszz 10',
  '.factionwar declare boguszz', '.factionwar strike boguszz',
  '.factionwar defend boguszz', '.factionpact ally boguszz',
  '.factionpact truce boguszz 100', '.factionpact tribute boguszz 100',
  '.factionpact steal boguszz', '.betrayal betray boguszz',
  '.nativewar declare boguszz', '.settlementbuild build boguszz',
  '.settlementbuild upgrade boguszz', '.settlementbuild repair boguszz',
  '.mayor repair boguszz', '.mayorbudget set boguszz 10000',
  '.mayorbudget spend boguszz', '.decree issue boguszz',
  '.sectregalia decree boguszz', '.regaliarelic decree boguszz',
  '.sectregalia forge boguszz', '.regaliarelic list boguszz 100',
  '.reincarnate spend boguszz', '.sectshop buy boguszz',
  '.pet evolve boguszz', '.majorquest choose boguszz',
  '.antidote brew boguszz', '.auctionhouse consign boguszz 1 10000',
  '.meritvault unlock boguszz', '.meritvault deed boguszz',
  '.immortalsect market consign boguszz 1 100',
  '.nativewar sealed consign boguszz 1 100',
];

test('bogus value words named on every value door, nothing spent', async () => {
  for (const c of BOGUS) {
    const { p, j, n } = mk();
    const before = JSON.stringify([j.stones, j.cores, j.energy, n.fame, n.legacyPts]);
    const r = await say(p, c);
    assert.match(r.text, /Unknown “boguszz”/, c);
    assert.equal(JSON.stringify([j.stones, j.cores, j.energy, n.fame, n.legacyPts]), before, c);
  }
});

test('clean values reach their branch, bare doors keep usage', async () => {
  const { p } = mk();
  for (const c of ['.higherfaction pledge dragonpalace',
    '.higherworld travel jadeheaven', '.worldevo feed cores 1',
    '.settlementbuild build wall', '.sectshop buy herbs',
    '.antidote brew cleardew', '.meritvault deed save',
    '.reincarnate spend wil', '.factionpact steal qinghe']) {
    const r = await say(p, c);
    assert.doesNotMatch(r.text, /Unknown “/, c);
  }
  for (const c of ['.higherfaction pledge', '.higherfaction tribute',
    '.factionwar declare', '.pet evolve', '.decree issue']) {
    const r = await say(p, c);
    assert.doesNotMatch(r.text, /Unknown “/, c);
  }
});

test('factionwar region form reachable, no silent home fallback', async () => {
  const { p, n } = mk();
  n.higher.faction = 'dragonpalace';
  const r = await say(p, '.factionwar declare bamboo');
  assert.doesNotMatch(r.text, /Extra|Unknown “/);
  assert.match(r.text, /Bamboo Sea|No spirit tree/);
  const r2 = await say(p, '.factionwar declare boguszz');
  assert.match(r2.text, /Unknown “boguszz”/);
});

test('tribute kinds guarded past pledge/join masking', async () => {
  const { p, n } = mk();
  assert.match((await say(p, '.higherfaction tribute boguszz 10')).text,
    /Unknown “boguszz”/);
  n.higher.faction = 'dragonpalace';
  assert.doesNotMatch((await say(p, '.higherfaction tribute cores 1')).text,
    /Unknown “/);
  assert.match((await say(p, '.immortalsect tribute boguszz 10')).text,
    /Unknown “boguszz”/);
  n.immortalSect.id = 'jadecourt';
  assert.doesNotMatch((await say(p, '.immortalsect tribute stones 1')).text,
    /Unknown “/);
});

test('consign kinds guarded, clean consign reaches branch', async () => {
  const { p } = mk();
  assert.match((await say(p, '.immortalsect consign boguszz 1 100')).text,
    /Unknown “boguszz”/);
  assert.doesNotMatch((await say(p, '.auctionhouse consign cores 1 10000')).text,
    /Unknown “/);
});

test('registry intact', () => {
  assert.equal(NOVEL_COMMANDS.length, 3049);
});
