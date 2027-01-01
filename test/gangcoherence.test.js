import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000001@s.whatsapp.net', A = '2348000000002@s.whatsapp.net',
  B = '2348000000003@s.whatsapp.net', C = '2348000000004@s.whatsapp.net';
const mk = (seq = [0.9, 0.1]) => new Peace({ owner: OWNER, rng: () => seq.shift() ?? 0.5 });
const dm = (p, text, from = A) => p.handle({ from, name: 'User', chat: from, text });

test('gang bogus/extra doors change nothing, named', async () => {
  const p = mk();
  assert.match((await dm(p, '.gang create Alpha Crew')).text, /Gang founded: Alpha Crew/);
  for (const t of ['.gang bogus', '.gang leave extra', '.gang list extra',
    '.gang list 999', '.gang list junk', '.gang info alpha-crew extra',
    '.gang join alpha-crew extra'])
    assert.match((await dm(p, t, B)).text, /Unknown|Extra|not a page|does not exist/i, t);
  assert.deepEqual(p.db.gangs['alpha-crew'].members, [A]);
  assert.match((await dm(p, '.gang info beta')).text, /No gang by that name/);
  assert.match((await dm(p, '.gang info alpha-crew', B)).text, /Alpha Crew/);
  assert.match((await dm(p, '.gang info Alpha Crew', B)).text, /Alpha Crew/);
  assert.match((await dm(p, '.gang')).text, /Alpha Crew/);
});

test('gang create name bounded, never JID or empty id', async () => {
  const p = mk();
  for (const t of ['.gang create ' + 'X'.repeat(500), '.gang create !!!',
    '.gang create @' + B, '.gang create x'])
    assert.match((await dm(p, t)).text, /name refused/i, t.slice(0, 30));
  assert.equal(Object.values(p.db.gangs).filter(g => g.leader === A).length, 0);
  assert.match((await dm(p, '.gang create Alpha Crew')).text, /Gang founded/);
  assert.match((await dm(p, '.gang create Alpha Crew', B)).text, /exists/);
});

test('gang join/leave flow honest', async () => {
  const p = mk();
  await dm(p, '.gang create Alpha Crew');
  assert.match((await dm(p, '.gang join')).text, /Which gang/);
  assert.match((await dm(p, '.gang join alpha-crew')).text, /already in/i);
  assert.match((await dm(p, '.gang join Alpha Crew', B)).text, /joined Alpha Crew/);
  assert.match((await dm(p, '.gang join alpha-crew', B)).text, /already in/i);
  assert.match((await dm(p, '.gang create Beta', C)).text, /Gang founded/);
  assert.match((await dm(p, '.gang join beta', B)).text, /Already in \*Alpha Crew\*/);
  assert.match((await dm(p, '.gang leave extra', B)).text, /Extra words/);
  assert.ok(p.db.gangs['alpha-crew'].members.includes(B));
  assert.match((await dm(p, '.gang leave', B)).text, /Left \*Alpha Crew\*/);
  assert.match((await dm(p, '.gang join beta', B)).text, /joined Beta/);
  // leader leaves: succession to next member
  await dm(p, '.gang join alpha-crew', C).catch(() => {});
  const g = p.db.gangs['alpha-crew'];
  if (!g.members.includes(C)) g.members.push(C);
  await dm(p, '.gang leave');
  assert.equal(g.leader, C);
});

test('gang list paged and bounded', async () => {
  const p = mk();
  for (let i = 0; i < 45; i++)
    p.db.gangs['g' + i] = { id: 'g' + i, name: 'Gang ' + i, leader: B, members: [B], wins: 0, losses: 0, treasury: 0 };
  const r1 = await dm(p, '.gang list');
  assert.match(r1.text, /page 1\/3/); assert.ok(r1.text.length < 3000);
  assert.match((await dm(p, '.gang list 3')).text, /page 3\/3/);
  assert.match((await dm(p, '.gang list 4')).text, /does not exist/);
  assert.match((await dm(p, '.gang list 01')).text, /not a page/);
});

test('gangwar strict: accept extra, bogus, pending, self', async () => {
  const p = mk();
  await dm(p, '.gang create Alpha');
  await dm(p, '.gang create Beta', B);
  assert.match((await dm(p, '.gangwar')).text, /Declare on whom/);
  assert.match((await dm(p, '.gangwar bogus')).text, /No gang by that name/);
  assert.match((await dm(p, '.gangwar beta extra')).text, /Extra words/);
  assert.deepEqual(p.db.gangWars ?? {}, {});
  assert.match((await dm(p, '.gangwar alpha')).text, /own gang/);
  assert.match((await dm(p, '.gangwar beta')).text, /declares war/);
  assert.match((await dm(p, '.gangwar beta')).text, /already has a challenge/);
  assert.match((await dm(p, '.gangwar accept extra', B)).text, /Extra words/);
  assert.ok(p.db.gangWars.alpha);
  assert.match((await dm(p, '.gangwar accept', B)).text, /wins the gang war/);
  assert.equal(p.db.gangs.alpha.wins, 1); assert.equal(p.db.gangs.beta.losses, 1);
  // corrupt self-war never fights
  p.db.gangWars = { alpha: { from: 'alpha', to: 'alpha' }, junk: 'x' };
  assert.match((await dm(p, '.gangwar accept')).text, /No war challenge/);
  assert.equal(p.db.gangs.alpha.wins, 1);
});

test('corrupt gangs never throw, NaN, or raw', async () => {
  const p = mk();
  p.db.gangs = {
    bad: { id: 'bad', name: 'Bad' + 'Y'.repeat(300), leader: 'junk', members: 'nope', wins: 'junk', losses: NaN, treasury: 'junk', rep: 'lots', territoryPts: -5 },
    bad2: { id: 'bad2', name: 123, members: [A, A, 'junkjid', B], wins: -2, losses: 'x', treasury: -100, leader: B },
    bad3: null, '': { id: '', name: '!!!', members: [C] },
  };
  for (const t of ['.gang', '.gang list', '.gang info bad2', '.gang info bad']) {
    const r = await dm(p, t);
    assert.doesNotMatch(r.text, /NaN|junk|-2W|₦-|lots/, t);
    assert.ok(r.text.length < 3000, t);
  }
  assert.deepEqual(p.db.gangs.bad2.members, [A, B]);
  assert.equal(p.db.gangs.bad2.treasury, 0);
  // corrupt power inputs
  const u = p.user(A); u.level = 'junk'; u.units = { a: 'junk', b: NaN }; u.jianghu = { realm: 'x' };
  assert.doesNotMatch((await dm(p, '.gang info bad2')).text, /NaN|junk/);
  // corrupt vault on leave: no junk claimed returned
  p.db.gangs.bad2.personalVaults = { [A]: 'junk' }; u.bank = 'junk';
  const r = await dm(p, '.gang leave');
  assert.match(r.text, /Left/); assert.doesNotMatch(r.text, /junk/);
  assert.ok(Number.isFinite(u.bank));
});

test('corrupt war numerics never NaN', async () => {
  const p = mk();
  await dm(p, '.gang create Alpha');
  await dm(p, '.gang create Beta', B);
  for (const id of ['alpha', 'beta']) {
    const g = p.db.gangs[id];
    g.treasury = 'junk'; g.rep = 'lots'; g.territoryPts = 'x'; g.wins = 'w'; g.losses = null;
  }
  await dm(p, '.gangwar beta');
  const r = await dm(p, '.gangwar accept', B);
  assert.doesNotMatch(r.text, /NaN|lots|x10/);
  for (const id of ['alpha', 'beta']) {
    const g = p.db.gangs[id];
    for (const k of ['wins', 'losses', 'treasury', 'rep', 'territoryPts'])
      assert.ok(Number.isFinite(g[k]) && g[k] >= 0, `${id}.${k}`);
  }
});
