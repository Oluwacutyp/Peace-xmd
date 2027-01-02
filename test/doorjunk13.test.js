// Next72 probe: novel/system sub-object internals
// (next71 residual). Junk novel balances clamped only at
// 1e12: soul orbs 1e12 cracked for +40 stones/+1 crystal
// each, legacy 1e12 spent into citizen pts, meat/
// beastCrystals/citizen/merit/fame 1e12 rendered and
// spendable, junk heirFaction internal'd .heirfaction,
// junk bond/title/chess rendered banana, citizen tier 99.
// Exact generated envelopes survive, junk drops/clamps,
// real novel records kept, timestamps never clamped away.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = novel => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000,
    jianghu: { realm: 1, stage: 1, rep: 0, energy: 100,
      stones: 1000, blood: 50, novel } },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk13-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087', rng: () => 0.5,
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)|1000000000000/);
const nov = p => p.db.scopes.arena.users[OWN].jianghu.novel;

test('doorjunk13: junk soul/legacy/meat never mint', async () => {
  const p = boot(seedU({
    soul: { prey: { wolf: 2, banana: 9 }, essence: 1e12,
      orbs: 1e12, scrolls: [], techniques: [] },
    legacyPts: 1e12, meat: 1e12, hunger: 50, generation: 1e9 }));
  clean(await H(p, '.soulhunt'));
  clean(await H(p, '.soulhunt orb'));
  const n = nov(p);
  assert.ok(n.soul.essence <= 99, `essence ${n.soul.essence}`);
  assert.ok(n.soul.orbs <= 10000, `orbs ${n.soul.orbs}`);
  assert.equal(n.soul.prey.banana, undefined);
  assert.equal(n.soul.prey.wolf, 2);
  clean(await H(p, '.reincarnate spend citizen'));
  assert.ok(n.legacyPts <= 100000, `legacy ${n.legacyPts}`);
  assert.ok(n.generation <= 10000, `generation ${n.generation}`);
  clean(await H(p, '.hunger eat'));
  assert.ok(n.meat <= 100000, `meat ${n.meat}`);
  // Real soul/legacy/meat kept, orb still cracks.
  const q = boot(seedU({
    soul: { prey: { wolf: 1 }, essence: 40, orbs: 2,
      scrolls: [], techniques: [] },
    legacyPts: 12, meat: 3, hunger: 50, generation: 2 }));
  assert.match((await H(q, '.soulhunt orb')).text,
    /Treasure orb cracked: \+40 spirit stones/);
  assert.equal(nov(q).soul.orbs, 1);
  assert.equal(nov(q).legacyPts, 12);
  assert.equal(nov(q).meat, 3);
});

test('doorjunk13: junk fame/merit/citizen/crystals clamp', async () => {
  const p = boot(seedU({ fame: 1e12, merit: 1e12, deeds: 1e12,
    citizen: { pts: 1e12, lifetime: 50, tier: 99, claimedAt: 0 },
    beastCrystals: 1e12, starPts: 1e12, guildMerit: 1e12,
    heirFactionPts: 1e12 }));
  clean(await H(p, '.fame'));
  clean(await H(p, '.meritvault'));
  clean(await H(p, '.settlement'));
  clean(await H(p, '.beastcrystal'));
  const n = nov(p);
  for (const k of ['fame', 'merit', 'deeds', 'beastCrystals',
      'starPts', 'guildMerit', 'heirFactionPts'])
    assert.ok(n[k] <= 100000, `${k} ${n[k]}`);
  assert.ok(n.citizen.pts <= n.citizen.lifetime,
    `pts ${n.citizen.pts} lifetime ${n.citizen.lifetime}`);
  assert.equal(n.citizen.tier, 1);
  // Real balances kept.
  const q = boot(seedU({ fame: 130, merit: 40,
    citizen: { pts: 30, lifetime: 80, tier: 2, claimedAt: 0 },
    beastCrystals: 4 }));
  assert.match((await H(q, '.fame')).text, /FAME 130/);
  assert.equal(nov(q).citizen.pts, 30);
  assert.equal(nov(q).citizen.tier, 2);
  assert.equal(nov(q).beastCrystals, 4);
});

test('doorjunk13: junk faction/bond/title/chess/vault drop', async () => {
  const until = Date.now() + 3 * 86400e3;
  const p = boot(seedU({ heirFaction: 'banana',
    bond: { banana: 1e12, [B]: 3 },
    titles: ['banana', 'Village Name'], activeTitle: 'banana',
    chess: 'banana', pawnPts: 1e12,
    vault: { banana: true, shield: true },
    heartInsurance: { region: 'qinghe', cover: 1e12,
      premium: 1e12, until } }));
  clean(await H(p, '.heirfaction'));
  clean(await H(p, '.fame'));
  clean(await H(p, '.chessgrade'));
  clean(await H(p, '.meritvault'));
  const n = nov(p);
  assert.equal(n.heirFaction, null);
  assert.equal(n.bond.banana, undefined);
  assert.equal(n.bond[B], 3);
  assert.deepEqual(n.titles, ['Village Name']);
  assert.equal(n.activeTitle, null);
  assert.equal(n.chess, 'Pawn');
  assert.ok(n.pawnPts <= 100000);
  assert.equal(n.vault.banana, undefined);
  assert.equal(n.vault.shield, true);
  // Insurance cover clamps to envelope, expiry survives.
  assert.ok(n.heartInsurance.cover <= 2000,
    `cover ${n.heartInsurance.cover}`);
  assert.equal(n.heartInsurance.until, until);
  // Real faction/title/chess kept.
  const q = boot(seedU({ heirFaction: 'true',
    titles: ['Village Name'], activeTitle: 'Village Name',
    chess: 'Knight', fame: 20 }));
  clean(await H(q, '.heirfaction'));
  assert.equal(nov(q).heirFaction, 'true');
  assert.equal(nov(q).activeTitle, 'Village Name');
  assert.equal(nov(q).chess, 'Knight');
});
