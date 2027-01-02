// Next58 probe: the stores next57 left unprobed crashed BOOT
// itself. Persisted scopes/gangs/settings as a bare string, the
// owner gang record as a bare string, and gang members/ranks/
// groups as bare strings all threw "Cannot create property ...
// on string" / "g.members.map is not a function" in the Peace
// constructor — bot down, every command, until the save is hand-
// edited. A world record as a bare string internal'd .world
// forever; legacy db.users as a bare string migrated its
// characters in as phantom users {"0":"b","1":"a",...}.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const boot = (db, opts = {}) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-storejunk-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); }, ...opts });
};
const H = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);

test('storejunk: persisted store junk never crashes boot', async () => {
  for (const db of [{ scopes: 'banana' }, { gangs: 'banana' },
      { gangs: { peacethefirst: 'banana' } },
      { identity: 'banana', realmLinks: 'banana' }]) {
    const p = boot(db);
    const r = await H(p, '.ping'); noInternal(r);
    assert.match(r.text, /alive/);
    const c = await H(p, '.clan'); noInternal(c);
    assert.match(c.text, /SYNDICATE DOSSIER/);
  }
  // Settings junk + an owner name to record: boot must survive.
  let p = boot({ settings: 'banana' }, { ownerName: 'Boss' });
  let r = await H(p, '.ping'); noInternal(r);
  assert.match(r.text, /alive/);
  // Gang roster fields as bare strings: real gang survives.
  p = boot({ gangs: { peacethefirst: { id: 'peacethefirst',
    name: 'Peacethefirst', leader: '2348065574087@s.whatsapp.net',
    members: 'banana', ranks: 'banana', groups: 'banana',
    treasury: 5000, autoOwner: true } } });
  r = await H(p, '.clan'); noInternal(r);
  assert.match(r.text, /SYNDICATE DOSSIER/);
  assert.equal(p.db.gangs.peacethefirst.treasury, 5000);
  assert.ok(p.db.gangs.peacethefirst.members
    .includes('2348065574087@s.whatsapp.net'));
});

test('storejunk: world junk never internal, real world kept', async () => {
  let p = boot({ scopes: { arena: { users: {}, world: 'banana' } } });
  let r = await H(p, '.world'); noInternal(r);
  assert.match(r.text, /LIVING WORLD/);
  assert.doesNotMatch(r.text, /NaN/);
  p = boot({ world: 'banana' });
  r = await H(p, '.world'); noInternal(r);
  assert.match(r.text, /LIVING WORLD/);
  // Post-boot mutation shape (legacy writer) same door.
  p = boot({}); p.db.scopes.arena.world = 'banana';
  r = await H(p, '.world'); noInternal(r);
  assert.match(r.text, /LIVING WORLD/);
  // Real world untouched: price/season survive the reader.
  const now = Date.now();
  p = boot({ scopes: { arena: { users: {}, world: {
    prices: { ore: 21000 }, supply: { ore: 90 }, season: 2,
    event: 'festival', tick: 3, chronicle: [], raid: null,
    gmQuests: {}, seasonAt: now, eventAt: now } } } });
  r = await H(p, '.world'); noInternal(r);
  assert.match(r.text, /21,000/);
  assert.equal(p.db.world.season, 2);
});

test('storejunk: legacy users junk, real records untouched', async () => {
  // Bare-string legacy users must not migrate in as char users.
  let p = boot({ users: 'banana' });
  let r = await H(p, '.ping'); noInternal(r);
  assert.deepEqual(Object.keys(p.db.scopes.arena.users)
    .filter(k => /^[0-9]$/.test(k)), []);
  // Real scope user + identity/realm links survive.
  p = boot({ scopes: { arena: { users: {
      '2348065574087@s.whatsapp.net': { name: 'Peace', wallet: 777 } } } },
    identity: { '123@lid': '2348065574087@s.whatsapp.net' },
    realmLinks: { 'g@g.us': 'arena' } });
  r = await H(p, '.wallet'); noInternal(r);
  assert.match(r.text, /777/);
  assert.equal(p.db.identity['123@lid'],
    '2348065574087@s.whatsapp.net');
  assert.equal(p.db.realmLinks['g@g.us'], 'arena');
});
