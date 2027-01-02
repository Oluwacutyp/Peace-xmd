// Next49 probe (next48 residual: sudo/banned/personalFocus
// stored shapes): db.sudo='banana' crashed .sudolist/.sudo/
// .addsudo (map/push not functions), db.sudo={} crashed EVERY
// command (includes not a function), and a sudo STRING merely
// containing a member's JID granted owner commands by substring
// match. db.banned='banana' crashed .banlist, db.banned={}
// crashed every command, and a group banned string containing
// a JID removed that member. personalFocus 'constructor'
// passed PROFILES[] prototype lookup: .focus showed undefined
// and .focus me constructor crashed.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { migrateSettings } from '../src/settings.js';

const G = '120363000000000000@g.us';
const ME = '2348065574087@s.whatsapp.net';
const A = '2348000000001@s.whatsapp.net';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const grp = (p, text, from = ME, extra = {}) => p.handle(
  { from, name: 'P', chat: G, text, isGroup: true,
    isAdmin: from === ME, botAdmin: true, ...extra });
const dm = (p, text, from = ME, extra = {}) => p.handle(
  { from, name: 'P', chat: from, text, isGroup: false, ...extra });

test('listjunkdoors: junk lists never crash or grant', async () => {
  const p = mk(); p.db.sudo = 'banana';
  assert.match((await grp(p, '.sudolist')).text, /No sudo/);
  assert.match((await grp(p, '.sudo')).text, /No sudo/);
  assert.match((await grp(p, '.addsudo @a', ME,
    { mentions: [A] })).text, /now sudo/);
  assert.deepEqual(p.db.sudo, [A]);

  const q = mk(); q.db.sudo = {};
  assert.match((await grp(q, '.ping', A)).text, /Peace-xmd alive/);
  const r = mk(); r.db.sudo = 'prefix' + A + 'suffix';
  assert.doesNotMatch((await grp(r, '.autoread on', A)).text,
    /Auto-read.*on\./);

  const s = mk(); s.db.banned = 'banana';
  assert.match((await grp(s, '.banlist')).text, /Nobody banned/);
  assert.match((await dm(s, '.ban @a', ME,
    { mentions: [A] })).text, /banned from the bot/);
  assert.deepEqual(s.db.banned, [A]);
  assert.equal(await dm(s, '.ping', A), null);
  assert.match((await dm(s, '.unban @a', ME,
    { mentions: [A] })).text, /unbanned/);
  assert.deepEqual(s.db.banned, []);

  const t = mk(); t.db.banned = {};
  assert.match((await grp(t, '.ping', A)).text, /Peace-xmd alive/);
  const u = mk(); u.db.groups[G] = { banned: 'x' + A };
  assert.match((await grp(u, '.ping', A)).text, /Peace-xmd alive/);

  const v = mk(); v.db.personalFocus = { [ME]: 'constructor' };
  assert.match((await grp(v, '.focus')).text, /Group focus: Galaxy/);
  assert.match((await grp(v, '.focus me constructor')).text,
    /Personal focus:/);
  assert.match((await grp(v, '.focus')).text, /Group focus: Galaxy/);
});

test('listjunkdoors: migrate normalizes, keeps real entries', () => {
  const p = mk();
  p.db.sudo = A; // legacy single-string store: one real entry
  p.db.banned = [A, A, 'banana', 42, null, 'x@s.whatsapp.net'];
  p.db.groups[G] = { banned: A };
  p.db.groups['120363000000000001@g.us'] = { banned: 'banana' };
  p.db.personalFocus = { [ME]: 'constructor', [A]: 'yoruba' };
  migrateSettings(p.db);
  assert.deepEqual(p.db.sudo, [A]);
  assert.deepEqual(p.db.banned, [A, 'x@s.whatsapp.net']);
  assert.deepEqual(p.db.groups[G].banned, [A]);
  assert.deepEqual(
    p.db.groups['120363000000000001@g.us'].banned, []);
  assert.deepEqual(p.db.personalFocus, { [A]: 'yoruba' });
  const q = mk(); q.db.sudo = {}; q.db.banned = 'banana';
  migrateSettings(q.db);
  assert.deepEqual(q.db.sudo, []); assert.deepEqual(q.db.banned, []);
});

test('listjunkdoors: real doors still work', async () => {
  const p = mk();
  assert.match((await grp(p, '.sudo @a', ME,
    { mentions: [A] })).text, /now sudo/);
  assert.match((await grp(p, '.autoread on', A)).text,
    /Auto-read.*on\./);
  assert.match((await grp(p, '.sudolist')).text, /Sudo:/);
  assert.match((await grp(p, '.addowner list')).text, /Owners:/);
  assert.match((await grp(p, '.sudo del @a', ME,
    { mentions: [A] })).text, /sudo removed/);
  assert.deepEqual(p.db.sudo, []);
  assert.match((await grp(p, '.ban @a', ME,
    { mentions: [A] })).text, /banned from this group/);
  assert.match((await grp(p, '.ping', A)).text,
    /banned from this group/);
  assert.match((await grp(p, '.focus me yoruba')).text, /Yoruba/);
  assert.equal(p.db.personalFocus[ME], 'yoruba');
});
