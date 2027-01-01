import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { formatCommunity } from '../src/useful.js';
import { exportSettings, importSettings, starterQuest } from '../src/coherence.js';

const OWNER = '2348065574087@s.whatsapp.net', A = '2348000000001@s.whatsapp.net';
const G = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.99 });
const grp = (p, text) => p.handle({ from: A, name: 'User', chat: G, isGroup: true, isAdmin: true, botAdmin: true, text, mentions: [] });
const dm = (p, text) => p.handle({ from: A, name: 'User', chat: '', isGroup: false, text });
const code = bundle => 'PEACESET1.' + Buffer.from(JSON.stringify(bundle)).toString('base64url');

test('deploy bogus/extra named, nothing done', async () => {
  const p = mk();
  assert.match((await grp(p, '.deploy bogus')).text, /Unknown .deploy door/);
  assert.match((await grp(p, '.getbot bogus')).text, /Unknown .deploy door/);
  assert.match((await grp(p, '.deploy quest extra')).text, /nothing done/);
  assert.match((await grp(p, '.deploy export extra')).text, /nothing done/);
  assert.match((await grp(p, '.deploy import')).text, /needs the bundle code/);
  const c = code({ v: 1, kind: 'peace-settings', settings: { welcome: true } });
  assert.match((await grp(p, `.deploy import ${c} extra`)).text, /nothing done/);
  assert.equal(p.db.groups[G]?.welcome, undefined);
  assert.match((await grp(p, '.deploy')).text, /Deploy your own/);
});

test('import junk values skipped named, valid applied, mode synced', async () => {
  const p = mk();
  const c = code({ v: 1, kind: 'peace-settings', settings: {
    welcome: 'yes', welcomeText: 'W'.repeat(600), rules: { x: 1 }, antilink: 'junk',
    antilinkMode: 'kick', warnLimit: -5, worldMode: 'junk', menuStyle: 123, antitag: true,
  }, federation: { name: 'F'.repeat(100) } });
  const r = await grp(p, `.deploy import ${c}`);
  assert.match(r.text, /applied: antilinkMode, antitag/);
  assert.match(r.text, /Skipped invalid: welcome, welcomeText, rules, antilink, warnLimit, worldMode, menuStyle/);
  assert.doesNotMatch(r.text, /FFFF/);
  const g = p.db.groups[G];
  assert.equal(g.antilinkMode, 'kick'); assert.equal(g.antilink, true);
  assert.equal(g.antilinkkick, true); assert.equal(g.warnLimit, undefined);
});

test('import shape guards: array settings, huge code, fed name object', () => {
  assert.equal(importSettings({ groups: {} }, G,
    code({ v: 1, kind: 'peace-settings', settings: [1, 2] })).ok, false);
  assert.equal(importSettings({ groups: {} }, G, 'PEACESET1.' + 'A'.repeat(9000)).error, 'code too long');
  const r = importSettings({ groups: {} }, G,
    code({ v: 1, kind: 'peace-settings', settings: {}, federation: { name: { x: 1 } } }));
  assert.equal(r.ok, true); assert.equal(r.federation, null);
});

test('export only valid settings, roundtrip keeps antilinkMode', () => {
  const db = { groups: { [G]: { welcome: true, welcomeText: 'W'.repeat(600),
    warnLimit: 'junk', antilinkMode: 'delete', menuStyle: 2 } }, federations: {} };
  const out = exportSettings(db, G);
  assert.ok(out.length < 1000);
  const db2 = { groups: {} };
  const r = importSettings(db2, G, out);
  assert.deepEqual(r.applied.sort(), ['antilinkMode', 'menuStyle', 'welcome']);
  assert.equal(db2.groups[G].deletelinks, true);
});

test('starter quest corrupt state never counts junk', () => {
  assert.equal(starterQuest({ groups: { [G]: { antilink: 'junk', welcome: {}, questPanel: 'yes' } }, federations: {} }, G).n, 0);
  assert.equal(starterQuest({ groups: { [G]: 'junk' } }, G).n, 0);
  assert.equal(starterQuest({ groups: { [G]: { antilinkMode: 'warn', welcome: true } }, federations: {} }, G).n, 2);
});

test('community DM refused, group action kept', async () => {
  const p = mk();
  const r = await dm(p, '.community');
  assert.match(r.text, /per-group/); assert.equal(r.action, undefined);
  const r2 = await grp(p, '.community');
  assert.equal(r2.action?.type, 'communityList');
  assert.equal(p.db.groups[G].questCommunity, true);
});

test('formatCommunity bounded, no raw JID, corrupt safe', () => {
  const many = Array.from({ length: 200 }, (_, i) => ({
    jid: `120363000000000${100 + i}@g.us`, subject: 'S'.repeat(200),
    linkedParent: 'P@g.us', botAdmin: true,
    invite: 'https://chat.whatsapp.com/' + 'x'.repeat(100) }));
  const out = formatCommunity(many, G, 'P@g.us');
  assert.ok(out.length < 3000, out.length);
  assert.match(out, /and 180 more/);
  assert.doesNotMatch(out, /@g\.us/);
  assert.match(formatCommunity([{ jid: G, linkedParent: 'P@g.us' }], G, 'P@g.us'), /Unnamed group/);
  assert.match(formatCommunity([null, 'junk'], G, 'P@g.us'), /\(0\)/);
  assert.match(formatCommunity('junk', G, 'P@g.us'), /\(0\)/);
  assert.match(formatCommunity([], G, null), /not linked/);
});
