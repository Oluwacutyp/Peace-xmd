// Servercap10: group notes are persisted attacker-sized state —
// count per group, key length and text length bounded, corrupt
// persisted notes never throw, list reply bounded.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const notesOf = p => Object.values(p.db.groups || {})[0]?.notes;

test('note key/text bounded, nothing silently kept', async () => {
  const p = make();
  let r = await say(p, '.setnote ' + 'k'.repeat(200) + ' hi');
  assert.match(r.text, /too long|40|max/i);
  assert.equal(Object.keys(notesOf(p) || {}).length, 0);
  r = await say(p, '.setnote big ' + 'x'.repeat(5000));
  assert.match(r.text, /too long|1000|max/i);
  assert.equal(Object.keys(notesOf(p) || {}).length, 0);
  r = await say(p, '.setnote rules be kind');
  assert.match(r.text, /saved/);
  r = await say(p, '.getnote rules');
  assert.match(r.text, /be kind/);
});

test('note count bounded per group, overwrite at cap still works', async () => {
  const p = make();
  let r;
  for (let i = 0; i < 60; i++) r = await say(p, `.setnote k${i} v${i}`);
  assert.match(r.text, /limit|full|max/i);
  assert.ok(Object.keys(notesOf(p)).length <= 50,
    `notes=${Object.keys(notesOf(p)).length}`);
  r = await say(p, '.setnote k0 updated');
  assert.match(r.text, /saved/);
  r = await say(p, '.getnote k0');
  assert.match(r.text, /updated/);
  r = await say(p, '.notes');
  assert.ok(r.text.length <= 2500, `list len=${r.text.length}`);
});

test('corrupt/legacy oversize persisted notes never throw, pruned bounded', async () => {
  const p = make();
  await say(p, '.setnote seed x');
  const g = Object.values(p.db.groups)[0];
  g.notes = 'junk';
  let r = await say(p, '.notes');
  assert.match(r.text, /No notes/);
  r = await say(p, '.setnote fresh ok');
  assert.match(r.text, /saved/);
  g.notes = Object.fromEntries(Array.from({ length: 500 },
    (_, i) => ['k' + i, 'x'.repeat(5000)]));
  g.notes.bad = 42; g.notes['__proto__'] = 'evil';
  r = await say(p, '.notes');
  assert.ok(r.text.length <= 2500, `list len=${r.text.length}`);
  assert.ok(Object.keys(g.notes).length <= 50, `kept=${Object.keys(g.notes).length}`);
  assert.ok(Object.values(g.notes).every(v => typeof v === 'string' && v.length <= 1000));
  r = await say(p, '.getnote k0');
  assert.ok(r.text.length <= 1100, `get len=${r.text.length}`);
  r = await say(p, '.delnote k0');
  assert.match(r.text, /deleted/);
});
