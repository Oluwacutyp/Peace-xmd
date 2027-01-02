// Stephanie residual: jianghu sect/path narration + photoreal art doors.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { SECTS, PATHS, SECT_LORE, PATH_LORE, sectLoreOf, sectArtDoorOf, pathLoreOf, pathArtDoorOf } from '../src/jianghu.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });

test('every sect/path has own lore + bounded photoreal art door', () => {
  const stories = new Set();
  for (const [ids, lore, art] of [[Object.keys(SECTS), sectLoreOf, sectArtDoorOf],
                                  [Object.keys(PATHS), pathLoreOf, pathArtDoorOf]])
    for (const id of ids) {
      const l = lore(id); assert.ok(l, id);
      assert.ok(l[0].length > 30 && l[0].length <= 140, id);
      assert.match(l[1], /^photorealistic /);
      assert.ok(art(id).length <= 200, id);
      stories.add(l[0]);
    }
  assert.equal(Object.keys(SECT_LORE).length, 8);
  assert.equal(Object.keys(PATH_LORE).length, 10);
  assert.equal(stories.size, 18, 'no generic repeated story');
  assert.equal(sectLoreOf('constructor'), null);
  assert.equal(pathArtDoorOf('__proto__'), null);
});

test('.sect list narrates + list-menu; info door; bogus/inherited named, nothing joined', async () => {
  const p = mk();
  const list = await H(p, '.sect');
  assert.match(list.text, /🎙️ Dawn drills on a cliff/);
  assert.match(list.text, /🎙️ One staff, one gourd/);
  const rows = list.list.sections.flatMap(s => s.rows);
  assert.equal(rows.length, 8);
  // scenedelta33: rows select-and-apply the join (quick-menu),
  // info stays in the text; description carries the bonus.
  assert.ok(rows.every(x => x.id.startsWith('.sect join ') && x.description.length > 10));
  const info = await H(p, '.sect shadow info');
  assert.match(info.text, /🎙️ No gate, no banner/);
  assert.match(info.text, /crit \+12%/);
  assert.ok(info.buttons.some(b => b.id === '.sect join shadow'));
  assert.ok(info.buttons.some(b => b.id.startsWith('.imagine photorealistic shadow assassin')));
  const snap=()=>JSON.stringify(p.db.users).replace(/"energyAt":\d+/,'"energyAt":0'); const before=snap();
  assert.match((await H(p, '.sect boguszz info')).text, /Unknown “boguszz” — nothing done/);
  assert.match((await H(p, '.sect constructor info')).text, /Unknown “constructor” — nothing done/);
  assert.match((await H(p, '.sect azure boguszz')).text, /nothing done\. Usage: \.sect azure info/);
  assert.equal(snap(), before, 'bogus joins nothing');
  const joined = await H(p, '.sect join azure');
  assert.match(joined.text, /🎙️ Dawn drills on a cliff/);
});

test('.path list narrates + list-menu; info door; bogus named; choose receipt narrates', async () => {
  const p = mk();
  const list = await H(p, '.path');
  assert.match(list.text, /🎙️ Old blood, older manners/);
  const rows = list.list.sections.flatMap(s => s.rows);
  assert.equal(rows.length, 10);
  // scenedelta34: rows choose (commit), not info-only; bonus named.
  assert.ok(rows.every(x => x.id.startsWith('.path choose ') && x.description.length > 30));
  const info = await H(p, '.path vampire info');
  assert.match(info.text, /🎙️ Old blood, older manners/);
  assert.ok(info.buttons.some(b => b.id === '.path choose vampire'));
  assert.ok(info.buttons.some(b => b.id.startsWith('.imagine photorealistic elegant vampire')));
  const snap=()=>JSON.stringify(p.db.users).replace(/"energyAt":\d+/,'"energyAt":0'); const before=snap();
  assert.match((await H(p, '.path boguszz info')).text, /Unknown “boguszz” — nothing done/);
  assert.match((await H(p, '.path vampire info extra')).text, /Extra “extra” — nothing done/);
  assert.equal(snap(), before, 'bogus chooses nothing, no stones spent');
  const chosen = await H(p, '.path vampire');
  assert.match(chosen.text, /Path chosen: \*🧛 Vampire/);
  assert.match(chosen.text, /🎙️ Old blood, older manners/);
});
