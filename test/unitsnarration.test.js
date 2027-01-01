// Stephanie residual: units (hire) narration + photoreal art doors.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace, UNITS, UNIT_LORE, unitLoreOf, unitArtDoorOf } from '../src/engine.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });

test('every unit has own lore + bounded photoreal art door', () => {
  const ids = Object.keys(UNITS); assert.equal(ids.length, 6);
  const stories = new Set();
  for (const id of ids) {
    const l = unitLoreOf(id); assert.ok(l, id);
    assert.ok(l[0].length > 30 && l[0].length <= 140, id);
    assert.match(l[1], /^photorealistic /);
    assert.ok(unitArtDoorOf(id).length <= 200, id);
    stories.add(l[0]);
  }
  assert.equal(stories.size, 6, 'no generic repeated story');
  assert.equal(Object.keys(UNIT_LORE).length, 6);
  assert.equal(unitLoreOf('boguszz'), null);
  assert.equal(unitArtDoorOf('constructor'), null);
});

test('.hire list narrates + list-menu; info door; bogus/inherited named, nothing hired', async () => {
  const p = mk();
  const list = await H(p, '.hire');
  assert.match(list.text, /🎙️ A wall in a suit/);
  assert.match(list.text, /🎙️ You will not see the shadow/);
  const rows = list.list.sections.flatMap(s => s.rows);
  assert.equal(rows.length, 6);
  assert.ok(rows.every(x => x.id.endsWith(' info') && /🎙️|· .{30,}/.test(x.description)));
  const info = await H(p, '.hire assassin info');
  assert.match(info.text, /🎙️ You will not see the shadow/);
  assert.match(info.text, /ATK 520\/DEF 200/);
  assert.ok(info.buttons.some(b => b.id === '.hire assassin'));
  assert.ok(info.buttons.some(b => b.id.startsWith('.imagine photorealistic ninja assassin')));
  const before = JSON.stringify(p.db.users);
  assert.match((await H(p, '.hire boguszz')).text, /No unit “boguszz” — nothing hired/);
  assert.match((await H(p, '.hire constructor')).text, /No unit “constructor” — nothing hired/);
  assert.match((await H(p, '.hire __proto__')).text, /No unit “__proto__” — nothing hired/);
  assert.equal(JSON.stringify(p.db.users), before, 'bogus hires nothing, wallet intact');
});

test('hire receipt narrates the unit; clean hire kept', async () => {
  const p = mk();
  const r = await H(p, '.hire bodyguard');
  assert.match(r.text, /Hired 1× Bodyguard \(1\/50\)/);
  assert.match(r.text, /🎙️ A wall in a suit/);
  assert.doesNotMatch(r.text, /NaN/);
  assert.match((await H(p, '.hire bodyguard boguszz')).text, /not a count — nothing hired/);
});
