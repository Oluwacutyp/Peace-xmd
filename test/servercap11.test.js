import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const admin = { from: '2@s.whatsapp.net', name: 'A', chat: 'g@g.us',
  isGroup: true, isAdmin: true, botAdmin: true, mentions: [] };

test('servercap11: keyword filters bounded count/keyword, reserved named', async () => {
  const p = new Peace({ owner: '1@s.whatsapp.net' });
  for (let i = 0; i < 60; i++)
    await p.handle({ ...admin, text: `.cfilter kw${i} => reply${i}` });
  let map = p.db.filters.chat['g@g.us'];
  assert.ok(Object.keys(map).length <= 50, `filters=${Object.keys(map).length}`);
  // Overwrite at cap still works.
  const over = await p.handle({ ...admin, text: '.cfilter kw0 => updated' });
  assert.match(over.text, /Filter set/);
  map = p.db.filters.chat['g@g.us'];
  assert.equal(map.kw0, 'updated');
  const long = await p.handle({ ...admin, text: `.cfilter ${'k'.repeat(5000)} => x` });
  assert.match(long.text, /too long|60/i);
  assert.ok(Math.max(...Object.keys(map).map(k => k.length)) <= 60);
  const proto = await p.handle({ ...admin, text: '.cfilter __proto__ => x' });
  assert.doesNotMatch(proto.text, /Filter set/);
  assert.equal(Object.hasOwn(map, '__proto__'), false);
  const list = await p.handle({ ...admin, text: '.listfilters' });
  assert.ok(list.text.length < 4000, `list=${list.text.length}`);
  // DM autoreply (any user) bounded too.
  const dm = { from: '3@s.whatsapp.net', name: 'B', chat: '3@s.whatsapp.net',
    isGroup: false, isAdmin: false, mentions: [] };
  for (let i = 0; i < 60; i++)
    await p.handle({ ...dm, text: `.autoreply dk${i} => r${i}` });
  assert.ok(Object.keys(p.db.filters.chat['3@s.whatsapp.net']).length <= 50);
});

test('servercap11: corrupt persisted filters prune, never internal-fail', async () => {
  const p = new Peace({ owner: '1@s.whatsapp.net' });
  p.db.filters = { chat: { 'g@g.us': { hi: 123, big: 'x'.repeat(5000),
    ['k'.repeat(5000)]: 'y', ok: 'fine' } }, group: 'junk', dm: null };
  const list = await p.handle({ ...admin, text: '.listfilters' });
  assert.doesNotMatch(list.text, /failed \(internal\)/);
  assert.match(list.text, /ok/);
  const hit = await p.handle({ ...admin, text: 'say ok please' });
  assert.equal(typeof hit.text, 'string');
  assert.ok(hit.text.length <= 500);
  const auto = await p.handle({ ...admin, text: '.autoreply list' });
  assert.doesNotMatch(auto.text, /failed \(internal\)/);
});

test('servercap11: lastCmd LRU-capped and user names bounded', async () => {
  const p = new Peace({ owner: '1@s.whatsapp.net' });
  for (let i = 0; i < 1100; i++)
    await p.handle({ from: `${1000 + i}@s.whatsapp.net`,
      name: 'x'.repeat(5000), chat: 'g@g.us', isGroup: true,
      isAdmin: false, mentions: [], text: '.ping' });
  assert.ok(Object.keys(p.db.lastCmd).length <= 1000,
    `lastCmd=${Object.keys(p.db.lastCmd).length}`);
  const users = Object.values(p.db.scopes)
    .flatMap(s => Object.values(s.users || {}));
  assert.ok(users.every(u => typeof u.name !== 'string' || u.name.length <= 64));
  assert.ok(JSON.stringify(p.db).length < 2 * 1024 * 1024);
});
