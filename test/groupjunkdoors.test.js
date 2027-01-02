// Next47 probe (next46 residual: group-toggle direct doors vs
// stored junk): migrateSettings cleaned only owner keys, so a
// legacy group store { bangroup:'off', onlyadmin:'banana',
// antilinkkick:'off' } read ON everywhere truthiness was used —
// the board showed bangroup/onlyadmin/antispam ON, antilink
// derived KICK, resolveSetting returned the raw junk string,
// and a non-owner member's .menu/.ping were silently dropped
// (null) by a group that was never banned.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { migrateSettings, resolveSetting } from '../src/settings.js';

const G = '120363000000000000@g.us';
const mk = () => {
  const p = new Peace({ owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
  p.db.groups[G] = { bangroup: 'off', onlyadmin: 'banana',
    antispam: 'off', antibot: 'off', welcome: 'off',
    autosticker: 'off', assistantMemory: 'off',
    warnLimit: 'banana', worldMode: 'banana',
    antilink: 'off', antilinkkick: 'off', deletelinks: 'off' };
  return p;
};
const member = (p, text) => p.handle({
  from: '2348000000001@s.whatsapp.net', name: 'Mem',
  chat: G, text, isGroup: true });
const admin = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: G, text, isGroup: true, isAdmin: true, botAdmin: true });

test('groupjunkdoors: junk group toggles never silence the group', async () => {
  const p = mk(); // no migrate: readers themselves must be safe
  const ping = await member(p, '.ping');
  assert.ok(ping && ping.text, 'member .ping silenced by junk');
  assert.equal(resolveSetting(p.db, 'bangroup', { chat: G }).value, false);
  assert.equal(resolveSetting(p.db, 'warnLimit', { chat: G }).value, 3);
  assert.equal(resolveSetting(p.db, 'worldMode', { chat: G }).value, 'blend');
  assert.equal(resolveSetting(p.db, 'antilink', { chat: G }).value, 'off');
  const board = (await admin(p, '.gcsettings')).text;
  assert.match(board, /⚪ bangroup — OFF/);
  assert.match(board, /⚪ onlyadmin — OFF/);
  assert.match(board, /⚪ antispam — OFF/);
  assert.match(board, /⚪ antilink — OFF/);
});

test('groupjunkdoors: migrate drops group junk, keeps real values', async () => {
  const p = mk();
  p.db.groups['120363000000000001@g.us'] =
    { bangroup: true, warnLimit: 5, worldMode: 'real', welcome: true };
  migrateSettings(p.db); // as at load/restart
  const g = p.db.groups[G];
  for (const k of ['bangroup', 'onlyadmin', 'antispam', 'welcome',
    'warnLimit', 'worldMode', 'antilink', 'antilinkkick'])
    assert.equal(g[k], undefined, `${k} junk kept: ${g[k]}`);
  const kept = p.db.groups['120363000000000001@g.us'];
  assert.equal(kept.bangroup, true);
  assert.equal(kept.warnLimit, 5);
  assert.equal(kept.worldMode, 'real');
  assert.ok((await member(p, '.ping'))?.text);
});

test('groupjunkdoors: real bangroup still silences, door reopens', async () => {
  const p = mk(); migrateSettings(p.db);
  await admin(p, '.bangroup on');
  assert.equal(p.db.groups[G].bangroup, true);
  assert.equal(await member(p, '.ping'), null);
  const board = (await admin(p, '.gcsettings')).text;
  assert.match(board, /🟢 bangroup — ON/);
  await admin(p, '.bangroup off');
  assert.ok((await member(p, '.ping'))?.text);
});
