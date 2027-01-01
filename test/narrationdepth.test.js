// Stephanie residual: narration depth + per-item photoreal art.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace, SHOP, CARS, ITEM_LORE, loreOf, artDoorOf } from '../src/engine.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });

test('every shop item + car has own lore + bounded photoreal art door', () => {
  const ids = [...Object.values(SHOP).flat().map(i => i.id), ...CARS.map(c => c.id)];
  assert.equal(ids.length, 27);
  const stories = new Set();
  for (const id of ids) {
    const l = loreOf(id); assert.ok(l, id);
    assert.ok(l[0].length > 30 && l[0].length <= 140, id);
    assert.match(l[1], /^photorealistic /);
    assert.ok(artDoorOf(id).length <= 200, id);
    stories.add(l[0]);
  }
  assert.equal(stories.size, 27, 'no generic repeated story');
  assert.equal(Object.keys(ITEM_LORE).length, 27);
  assert.equal(loreOf('boguszz'), null); assert.equal(artDoorOf('constructor'), null);
});

test('.shop <item> / .cars <car> detail doors; bogus named, clean kept', async () => {
  const p = mk();
  const r = await H(p, '.shop pistol');
  assert.match(r.text, /🎙️ Cold steel/); assert.match(r.text, /ATK 18\/DEF 4/);
  assert.ok(r.buttons.some(b => b.id === '.buy pistol'));
  assert.ok(r.buttons.some(b => b.id.startsWith('.imagine photorealistic')));
  const car = await H(p, '.cars bugatti');
  assert.match(car.text, /🎙️ A hypercar/); assert.match(car.text, /clout \+3000/);
  assert.ok(car.buttons.some(b => b.id === '.buycar bugatti'));
  assert.match((await H(p, '.cars boguszz')).text, /No car “boguszz” — nothing shown/);
  assert.match((await H(p, '.shop boguszz')).text, /No shop category “boguszz”/);
  assert.match((await H(p, '.shop weapons')).text, /SHOP · WEAPONS/);
  assert.match((await H(p, '.cars')).text, /LUXURY CARS/);
  assert.match((await H(p, '.garage x')).text, /takes no argument/);
});

test('buy receipt narrates the item; shop list rows carry purpose', async () => {
  const p = mk();
  const r = await H(p, '.buy ammo');
  assert.match(r.text, /🎙️ Thirty small thunderclaps/);
  const shop = await H(p, '.shop weapons');
  const rows = shop.list.sections.flatMap(s => s.rows);
  assert.ok(rows.every(x => /· .+/.test(x.description)), 'purpose in rows');
  assert.ok(rows.some(x => /sidearm/.test(x.description)));
});
