import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const OWNER = '2348065574087@s.whatsapp.net', A = '2348000000001@s.whatsapp.net',
  B = '2348000000002@s.whatsapp.net', C = '2348000000003@s.whatsapp.net',
  D = '2348000000004@s.whatsapp.net';
const G = '120363000000000001@g.us', G2 = '120363000000000002@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.99 });
const grp = (p, from, text, mentions = [], chat = G) =>
  p.handle({ from, name: 'User', chat, isGroup: true, isAdmin: true, botAdmin: true, text, mentions });
const dm = (p, from, text) => p.handle({ from, name: 'User', chat: '', isGroup: false, text });
const fed = p => Object.values(p.db.federations || {})[0];

test('federation bogus/extra doors change nothing, named', async () => {
  const p = mk();
  assert.match((await grp(p, A, '.federation bogus')).text, /Unknown federation door/);
  assert.match((await grp(p, A, '.federation create Shield')).text, /Federation created: Shield/);
  for (const t of ['.federation bogus', '.federation info extra', '.federation leave extra'])
    assert.match((await grp(p, A, t)).text, /Unknown|Extra|NOT left/i, t);
  assert.equal(p.db.groups[G].fedId, fed(p).id);
  assert.deepEqual(fed(p).groups, [G]);
  assert.match((await grp(p, A, '.federation info')).text, /Shield/);
  assert.match((await grp(p, A, '.federation leave')).text, /Left \*Shield\*/);
});

test('federation create name bounded, never JID or empty slug; join strict', async () => {
  const p = mk();
  for (const t of ['.federation create ' + 'X'.repeat(500), '.federation create !!!',
    '.federation create @' + B, '.federation create x'])
    assert.match((await grp(p, A, t)).text, /name refused/i, t.slice(0, 30));
  assert.equal(Object.keys(p.db.federations || {}).length, 0);
  await grp(p, A, '.federation create Shield Crew');
  const code = fed(p).code;
  assert.match((await grp(p, B, '.federation join', [], G2)).text, /Which code/);
  assert.match((await grp(p, B, `.federation join ${code} extra`, [], G2)).text, /Extra words/);
  assert.equal(p.db.groups[G2]?.fedId, undefined);
  assert.match((await grp(p, B, `.federation join ${code}`, [], G2)).text, /Linked to Shield Crew/);
  const logLen = fed(p).log.length;
  assert.match((await grp(p, B, `.federation join ${code}`, [], G2)).text, /already linked/i);
  assert.equal(fed(p).log.length, logLen);
});

test('federation transfer/admin strict and honest', async () => {
  const p = mk();
  await grp(p, A, '.federation create Shield');
  assert.match((await grp(p, A, '.federation transfer @x', [A])).text, /already owns/);
  assert.match((await grp(p, A, '.federation transfer @x @y', [B, C])).text, /One new owner/);
  assert.match((await grp(p, A, '.federation transfer @x please', [B])).text, /Extra words/);
  assert.equal(fed(p).owner, A);
  assert.match((await grp(p, A, '.federation admin bogus @x', [B])).text, /Extra words/);
  assert.deepEqual(fed(p).admins, [A]);
  assert.match((await grp(p, A, '.federation admin @x', [B])).text, /now a fed admin/);
  assert.match((await grp(p, A, '.federation admin @x', [B])).text, /already a fed admin/);
  assert.match((await grp(p, A, '.federation admin remove @x', [C])).text, /not a fed admin/);
  assert.match((await grp(p, A, '.federation admin list extra')).text, /Extra words/);
  assert.match((await grp(p, A, '.federation admin remove @x', [B])).text, /removed from/);
  assert.match((await grp(p, A, '.federation transfer @x', [B])).text, /transferred/);
  assert.equal(fed(p).owner, B);
});

test('fban strict: duration, reason, self, multi, re-ban keeps appeals', async () => {
  const p = mk();
  await grp(p, A, '.federation create Shield');
  assert.match((await grp(p, A, '.fban @x 0d spam', [C])).text, /Duration refused/);
  assert.match((await grp(p, A, '.fban @x 99999d spam', [C])).text, /Duration refused/);
  assert.match((await grp(p, A, '.fban @x ' + 'R'.repeat(2000), [C])).text, /too long/);
  assert.match((await grp(p, B, '.fban @x oops', [B])).text, /yourself/);
  assert.match((await grp(p, A, '.fban @x @y spam', [C, D])).text, /One fban/);
  assert.deepEqual(Object.keys(fed(p).bans), []);
  assert.match((await grp(p, A, '.fban @x 7d spam', [C])).text, /expires in 7d/);
  await dm(p, C, '.fedappeal sorry');
  assert.match((await grp(p, A, '.fban @x again', [C])).text, /already fbanned/);
  assert.equal(fed(p).bans[C].appeals.length, 1);
  assert.match((await grp(p, A, '.unfban @x please', [C])).text, /Extra words/);
  assert.ok(fed(p).bans[C]);
  assert.match((await grp(p, A, '.unfban @x', [C])).text, /lifted/);
});

test('corrupt federation never throws, substring admin grants nothing', async () => {
  const p = mk();
  p.db.federations = { bad: { id: 'bad', name: 123, code: 'ABC123', owner: 'junk',
    admins: A, groups: 'nope',
    bans: { [C]: null, [D]: { reason: { x: 1 }, expires: 'junk', appeal: { y: 2 } } },
    log: [null, { at: 'junk', type: 'fban', target: C, by: A }] },
    junk: 'nope', junk2: null };
  p.db.groups[G] = { fedId: 'bad' };
  for (const t of ['.federation', '.federation info', '.fbanlist', '.fedlog',
    '.adminpanel', '.permissions'])
    assert.doesNotMatch((await grp(p, A, t)).text, /failed \(internal\)|NaN|object Object/, t);
  const f = p.db.federations.bad;
  assert.equal(f.name, 'Federation');
  assert.deepEqual(f.admins, []);
  // next75: fedId is what enforcement reads, so membership
  // reconciles to contain this linked group (info counts
  // what banning sees); corrupt groups still never throw.
  assert.deepEqual(f.groups, [G]);
  assert.deepEqual(Object.keys(f.bans), [D]);
  assert.equal(f.bans[D].reason, 'no reason recorded');
  // admins stored as a string must not substring-match a sender
  p.db.federations.bad.admins = A;
  p.db.federations.bad.groups = [G];
  const r = await p.handle({ from: '2348000000001', name: 'User', chat: G, isGroup: true, isAdmin: false, text: '.fban @x spam', mentions: [B] });
  assert.match(r.text, /admins only/);
  assert.equal(f.bans[B], undefined);
  assert.match((await grp(p, A, '.federation leave')).text, /Left/);
});

test('duplicate join codes regenerated; appeal bounded and expired honest', async () => {
  const p = mk();
  p.db.federations = {
    f1: { id: 'f1', name: 'One', code: 'ABC123', owner: A, admins: [A], groups: [G], bans: {}, log: [] },
    f2: { id: 'f2', name: 'Two', code: 'ABC123', owner: B, admins: [B], groups: [], bans: {}, log: [] } };
  await grp(p, A, '.federation info');
  assert.notEqual(p.db.federations.f1.code, p.db.federations.f2.code);
  const q = mk();
  await grp(q, A, '.federation create Shield');
  await grp(q, A, '.fban @x spam', [C]);
  for (let i = 0; i < 30; i++) await dm(q, C, '.fedappeal appeal ' + i);
  assert.equal(fed(q).bans[C].appeals.length, 20);
  assert.match((await dm(q, C, '.fedappeal ' + 'x'.repeat(400))).text, /too long/);
  fed(q).bans[C].expires = Date.now() - 1000;
  assert.match((await dm(q, C, '.fedappeal expired')).text, /No active fban/);
  assert.equal(fed(q).bans[C], undefined);
});

test('fbanlist bounded render', async () => {
  const p = mk();
  await grp(p, A, '.federation create Shield');
  for (let i = 0; i < 200; i++)
    fed(p).bans['2348000' + String(100000 + i) + '@s.whatsapp.net'] =
      { reason: 'spam reason here', by: A, at: Date.now(), expires: null };
  const r = await grp(p, A, '.fbanlist');
  assert.ok(r.text.length < 2500, 'len ' + r.text.length);
  assert.match(r.text, /and 180 more/);
  assert.equal(r.mentions.length, 20);
});
