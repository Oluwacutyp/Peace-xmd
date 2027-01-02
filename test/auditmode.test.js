import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { modeDenies, capabilityOf } from '../src/worldcontract.js';

test('mode capability: jianghu raid is Galaxy content, clan raid is crime', async () => {
  // .raid is the jianghu boss raid: open in Galaxy, locked in Real.
  assert.equal(capabilityOf('raid', 'jianghu'), 'cultivation');
  assert.equal(modeDenies('cultivation', 'raid', 'jianghu'), null);
  assert.equal(modeDenies('real', 'raid', 'jianghu'), 'cultivation');
  assert.equal(modeDenies('blend', 'raid', 'jianghu'), null);
  // Street crime stays locked in Galaxy, incl. the .clan raid door;
  // other clan doors stay open there.
  assert.equal(modeDenies('cultivation', 'clan', 'group', 'raid'), 'crime');
  assert.equal(modeDenies('cultivation', 'clan', 'group', 'RAID'), 'crime');
  assert.equal(modeDenies('cultivation', 'clan', 'group', 'vault'), null);
  assert.equal(modeDenies('cultivation', 'rob', 'economy'), 'crime');
  assert.equal(modeDenies('real', 'rob', 'economy'), null);
  assert.equal(modeDenies('cultivation', 'gangwar', 'group'), 'crime');
  assert.equal(modeDenies('real', 'cultivate', 'jianghu'), 'cultivation');

  const mk = mode => { const p = new Peace({ rng: () => 0.1, owner: 'o@s.whatsapp.net' });
    p.db.groups['g@g.us'] = { worldMode: mode }; return p; };
  const say = (p, t) => p.handle({ from: 'u@s.whatsapp.net', name: 'P',
    chat: 'g@g.us', text: t, isGroup: true, isAdmin: true, botAdmin: true });
  assert.doesNotMatch((await say(mk('cultivation'), '.raid')).text, /capability locked/);
  assert.match((await say(mk('real'), '.raid')).text, /cultivation capability locked/);
  assert.match((await say(mk('cultivation'), '.clan raid')).text, /crime capability locked/);
  assert.doesNotMatch((await say(mk('cultivation'), '.clan vault')).text, /capability locked/);
  assert.match((await say(mk('cultivation'), '.rob')).text, /crime capability locked/);
});
