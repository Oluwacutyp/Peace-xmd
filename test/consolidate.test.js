// Command-inflation consolidation: one control surface per mechanism,
// variants as modes, aliases work but are not counted/listed as commands.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { COMMANDS, findCommand } from '../src/commands.js';
import { ALL_COMMANDS, menu } from '../src/registry.js';

const OWNER = 'owner@s.whatsapp.net';
const make = () => new Peace({ owner: OWNER, rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }),
  downloader: async (t, k) => ({ title: `DL ${k}`, url: 'https://cdn.example/x', duration: '0:42' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const names = () => ALL_COMMANDS.map(c => c.name);

test('merged duplicates are aliases, not primary commands', () => {
  for (const n of ['deletelinks', 'antilinkkick', 'antivv', 'antionce', 'antibad',
    'warncount', 'simage', 'img', 'checkupdate', 'alldl', 'resetlink',
    'groupunmute', 'links', 'getpair'])
    assert.ok(!names().includes(n), `${n} still a primary command`);
  // …but every old invocation still resolves.
  for (const n of ['deletelinks', 'antilinkkick', 'antivv', 'antionce', 'antibad',
    'warncount', 'simage', 'img', 'checkupdate', 'alldl', 'resetlink',
    'groupunmute', 'links', 'getpair', 'antilink', 'antiviewonce', 'antibadword',
    'warnings', 'toimg', 'imagesearch', 'update', 'download', 'revoke', 'unmute',
    'channel', 'pair'])
    assert.ok(findCommand(n), `${n} no longer resolves`);
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length, 'name/alias collision');
});

test('menu lists primaries only, count = primaries', () => {
  const m = menu('group').text + menu().text;
  for (const n of ['deletelinks', 'antilinkkick', 'antivv', 'antionce', 'antibad'])
    assert.ok(!new RegExp(`\\.${n}\\b`).test(m), `menu lists alias .${n}`);
  assert.match(menu().text, new RegExp(`${ALL_COMMANDS.length} commands`));
});

test('antilink is one control with modes off|warn|delete|kick', async () => {
  const p = make();
  const g = () => p.db.groups['g@g.us'];
  let r = await say(p, '.antilink');
  assert.match(r.text, /mode: \*?off/i);
  assert.ok(r.buttons.some(b => (b.id || b) === '.antilink kick'));
  r = await say(p, '.antilink warn');
  assert.match(r.text, /warn/i); assert.equal(g().antilinkMode, 'warn');
  const warned = await say(p, 'see https://example.com', { isAdmin: false });
  assert.match(warned.text, /links are not allowed/);
  assert.equal(warned.action.type, 'deleteCurrent');
  await say(p, '.antilink delete');
  assert.equal(g().antilinkMode, 'delete');
  const silent = await say(p, 'see https://example.com', { isAdmin: false });
  assert.equal(silent.text, ''); assert.equal(silent.action.type, 'deleteCurrent');
  await say(p, '.antilink kick');
  assert.equal(g().antilinkMode, 'kick');
  await say(p, 'https://spam.example', { isAdmin: false });
  await say(p, 'https://spam.example', { isAdmin: false });
  const w3 = await say(p, 'https://spam.example', { isAdmin: false });
  assert.match(w3.text, /kicked at 3 warnings/);
  await say(p, '.antilink off');
  assert.equal(g().antilinkMode, 'off');
  assert.equal(await say(p, 'https://ok.example', { isAdmin: false }), null);
  // Legacy on = warn mode (old .antilink on semantics).
  await say(p, '.antilink on');
  assert.equal(g().antilinkMode, 'warn');
});

test('legacy antilink aliases keep exact old semantics', async () => {
  const p = make(); const g = () => p.db.groups['g@g.us'];
  assert.match((await say(p, '.deletelinks on')).text, /Delete-links on/);
  assert.equal(g().antilink, true); assert.equal(g().antilinkMode, 'delete');
  const silent = await say(p, 'see https://example.com', { isAdmin: false });
  assert.equal(silent.text, '');
  await say(p, '.deletelinks off'); // old: warning mode stays armed
  assert.equal(g().antilinkMode, 'warn');
  assert.match((await say(p, 'see https://example.com', { isAdmin: false })).text,
    /links are not allowed/);
  await say(p, '.antilinkkick on');
  assert.equal(g().antilinkMode, 'kick');
  assert.match((await say(p, 'https://spam.example', { isAdmin: false })).text, /Warning 1\/3/);
  await say(p, '.antilinkkick off');
  assert.equal(g().antilinkMode, 'warn'); // antilink was armed underneath
});

test('legacy stored booleans migrate to a mode on read', async () => {
  const p = make();
  p.db.groups['g@g.us'] = { deletelinks: true, antilink: true };
  const silent = await say(p, 'see https://example.com', { isAdmin: false });
  assert.equal(silent.text, ''); assert.equal(silent.action.type, 'deleteCurrent');
  assert.equal(p.db.groups['g@g.us'].antilinkMode, 'delete');
  const p2 = make();
  p2.db.groups['g@g.us'] = { antilinkkick: true };
  assert.match((await say(p2, 'https://spam.example', { isAdmin: false })).text, /Warning 1\/3/);
  assert.equal(p2.db.groups['g@g.us'].antilinkMode, 'kick');
});

test('gcsettings shows one antilink row with its mode', async () => {
  const p = make();
  await say(p, '.antilink delete');
  const r = await say(p, '.gcsettings');
  assert.match(r.text, /antilink — DELETE/);
  assert.ok(!/deletelinks|antilinkkick/.test(r.text), r.text);
  const ids = r.buttons.map(b => b.id || b);
  assert.ok(ids.includes('.antilink'), ids.join());
});

test('other merged families still work via old names', async () => {
  const p = make(); const g = () => p.db.groups['g@g.us'];
  assert.match((await say(p, '.antivv on')).text, /Anti view-once.* on\./);
  assert.equal(g().antiviewonce, true);
  assert.match((await say(p, '.antionce off')).text, /Anti view-once.* off\./);
  assert.equal(g().antiviewonce, false);
  assert.match((await say(p, '.antibad on')).text, /Anti-badword on/);
  assert.equal(g().antibadword, true);
  assert.match((await say(p, '.warncount')).text, /0\/3 warnings/);
  assert.equal((await say(p, '.simage')).action.type, 'toimg');
  assert.equal((await say(p, '.resetlink')).action.type, 'groupRevoke');
  assert.equal((await say(p, '.groupunmute')).action.setting, 'not_announcement');
  assert.match((await say(p, '.links')).text, /t\.me|Telegram/i);
  assert.match((await say(p, '.checkupdate')).text, /Owner only/);
  assert.match((await say(p, '.getpair')).text, /Owner only/);
  const dl = await say(p, '.alldl https://example.com/v');
  assert.equal(dl.media.type, 'video');
});
