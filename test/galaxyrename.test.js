import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS, menu } from '../src/registry.js';
import { menuReply } from '../src/menucard.js';

const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' }); p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = async (p, text, extra = {}) =>
  p.handle({ from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

test('galaxy: primary .galaxy, .jianghu alias, hub header Galaxy', async () => {
  const p = mk();
  const hub = ALL_COMMANDS.find(c => c.name === 'galaxy');
  assert.ok(hub, '.galaxy is primary');
  assert.ok((hub.aliases || []).includes('jianghu'), '.jianghu alias kept');
  assert.ok(!ALL_COMMANDS.some(c => c.name === 'jianghu'), 'jianghu not primary');
  assert.match((await say(p, '.galaxy')).text, /GALAXY/);
  assert.match((await say(p, '.jianghu')).text, /GALAXY/);
  assert.doesNotMatch((await say(p, '.galaxy')).text, /Jianghu|JIANGHU/);
});

test('galaxy: menu category display + .menu galaxy resolves', () => {
  const m = menu('galaxy');
  assert.match(m.text, /GALAXY/);
  assert.doesNotMatch(m.text, /JIANGHU/);
  const all = menu('');
  assert.match(all.text, /GALAXY/);
  const card = menuReply({ name: 'Peace', uptimeSec: 60, mode: 'public' });
  assert.ok(card.buttons.some(b => b.id === '.menu galaxy' && b.label.includes('Galaxy')));
});

test('galaxy: worldmode label + galaxy mode alias', async () => {
  const p = mk();
  const r = await say(p, '.worldmode', { isAdmin: true, botAdmin: true });
  assert.match(r.text, /Galaxy/);
  assert.doesNotMatch(r.text, /Jianghu|Cultivation World/);
  const set = await say(p, '.worldmode galaxy', { isAdmin: true, botAdmin: true });
  assert.match(set.text, /Galaxy/);
});
