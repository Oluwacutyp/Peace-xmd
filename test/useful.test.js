// Useful-systems: federation/fedban, gang war join, admin dashboard,
// deploy onboarding, useful-first help/menu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { findCommand } from '../src/commands.js';
import { menu } from '../src/registry.js';

const OWNER = 'owner@s.whatsapp.net';
const make = () => new Peace({ owner: OWNER, rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g1@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });

test('federation: create, link second group by code, fedban enforced across groups', async () => {
  const p = make();
  const c = await say(p, '.federation create Peace Guard');
  assert.match(c.text, /Peace Guard/);
  const code = c.text.match(/code[:\s]+([A-Z0-9]{6})/i)[1];
  const j = await say(p, `.federation join ${code}`, { chat: 'g2@g.us' });
  assert.match(j.text, /linked|joined/i);
  const b = await say(p, '.fban @bad spammer', { mentions: ['bad@s.whatsapp.net'] });
  assert.match(b.text, /fban/i);
  // Enforcement: banned user speaking in the OTHER linked group is removed.
  const hit = await p.handle({ from: 'bad@s.whatsapp.net', name: 'Bad', chat: 'g2@g.us',
    text: 'hello everyone', isGroup: true, isAdmin: false, botAdmin: true });
  assert.ok(hit, 'fedbanned user got silence, not enforcement');
  assert.match(JSON.stringify(hit.actions || hit.action), /remove/);
  assert.match(hit.text, /fban/i);
  const list = await say(p, '.fbanlist');
  assert.match(list.text, /bad/);
  const un = await say(p, '.unfban @bad', { mentions: ['bad@s.whatsapp.net'] });
  assert.match(un.text, /lifted|removed/i);
  const free = await p.handle({ from: 'bad@s.whatsapp.net', name: 'Bad', chat: 'g2@g.us',
    text: '.ping', isGroup: true, isAdmin: false, botAdmin: true });
  assert.ok(free && !/fban/i.test(free.text));
});

test('federation: non-admin cannot fedban, unknown code refused', async () => {
  const p = make();
  await say(p, '.federation create Guard');
  const no = await say(p, '.fban @x spam', { from: 'u@s.whatsapp.net', isAdmin: false,
    mentions: ['x@s.whatsapp.net'] });
  assert.match(no.text, /admin/i);
  const bad = await say(p, '.federation join ZZZZZZ', { chat: 'g9@g.us' });
  assert.match(bad.text, /no federation|unknown|invalid/i);
});

test('gang war: create, join discoverable, war challenge/accept resolves', async () => {
  const p = make();
  assert.match((await say(p, '.gang')).text, /create|join/i);
  assert.match((await say(p, '.gang create Night Owls')).text, /Night Owls/);
  const j = await say(p, '.gang join night-owls', { from: 'b@s.whatsapp.net', name: 'Bola' });
  assert.match(j.text, /joined/i);
  await say(p, '.gang create Day Hawks', { from: 'c@s.whatsapp.net', name: 'Chidi' });
  const war = await say(p, '.gangwar day-hawks');
  assert.match(war.text, /challenge|accept/i);
  const acc = await say(p, '.gangwar accept', { from: 'c@s.whatsapp.net', name: 'Chidi' });
  assert.match(acc.text, /wins|victory|defeat|draw/i);
  assert.match((await say(p, '.gang list')).text, /Night Owls/);
});

test('adminpanel is a rich dashboard, deploy onboards personal bot', async () => {
  const p = make();
  const panel = await say(p, '.adminpanel');
  assert.match(panel.text, /antilink/i);
  assert.match(panel.text, /federation/i);
  assert.ok((panel.buttons || []).length >= 3, 'panel needs buttons');
  const dep = await say(p, '.deploy');
  assert.match(dep.text, /pair/i);
  assert.match(dep.text, /host|deploy/i);
  assert.ok(findCommand('deploy') && findCommand('federation') && findCommand('gangwar'));
});

test('help and menu lead with useful systems, not games', async () => {
  const p = make();
  const help = (await say(p, '.help')).text;
  assert.ok(help.indexOf('adminpanel') < help.indexOf('slots') || !help.includes('slots'),
    'help must surface group management before games');
  assert.match(help, /federation|gcsettings/);
  const m = menu().text;
  assert.ok(m.indexOf('GROUP') < m.indexOf('GAMES'), 'menu category order useful-first');
  const { menuCaption } = await import('../src/menucard.js');
  const cap = menuCaption({});
  assert.ok(cap.indexOf('👥') < cap.indexOf('🎮'), 'menu caption useful-first');
});
