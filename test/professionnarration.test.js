// Stephanie residual: profession/region narration + photoreal art doors.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { PROFS, REGIONS, PROF_LORE, REGION_LORE, profLoreOf, profArtDoorOf, regionLoreOf, regionArtDoorOf } from '../src/jianghu.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });

test('every profession/region has own lore + bounded photoreal art door', () => {
  const stories = new Set();
  for (const [ids, lore, art] of [[Object.keys(PROFS), profLoreOf, profArtDoorOf],
                                  [Object.keys(REGIONS), regionLoreOf, regionArtDoorOf]])
    for (const id of ids) {
      const l = lore(id); assert.ok(l, id);
      assert.ok(l[0].length > 30 && l[0].length <= 140, id);
      assert.match(l[1], /^photorealistic /);
      assert.ok(art(id).length <= 200, id);
      stories.add(l[0]);
    }
  assert.equal(Object.keys(PROF_LORE).length, 12);
  assert.equal(Object.keys(REGION_LORE).length, 6);
  assert.equal(stories.size, 18, 'no generic repeated story');
  assert.equal(profLoreOf('constructor'), null);
  assert.equal(regionArtDoorOf('__proto__'), null);
});

test('.profession list narrates + list-menu; info door; bogus named, nothing bound', async () => {
  const p = mk();
  const list = await H(p, '.profession');
  assert.match(list.text, /🎙️ Steady hands, silver needles/);
  assert.match(list.text, /🎙️ She knows which leaf heals/);
  const rows = list.list.sections.flatMap(s => s.rows);
  assert.equal(rows.length, 10, 'list-menu cap named in text');
  assert.match(list.text, /list-menu shows first 10/);
  assert.ok(rows.every(x => !x.id.endsWith(' info') && x.description.length > 30), 'scenedelta35: rows choose/work, not info');
  const info = await H(p, '.profession herbalist info');
  assert.match(info.text, /🎙️ She knows which leaf heals/);
  assert.ok(info.buttons.some(b => b.id === '.profession herbalist'));
  assert.ok(info.buttons.some(b => b.id.startsWith('.imagine photorealistic herbalist')));
  const snap=()=>JSON.stringify(p.db.users).replace(/"energyAt":\d+/,'"energyAt":0'); const before=snap();
  assert.match((await H(p, '.profession boguszz info')).text, /Unknown “boguszz” — nothing done/);
  assert.match((await H(p, '.profession constructor info')).text, /Unknown “constructor” — nothing done/);
  assert.match((await H(p, '.profession healer info extra')).text, /Extra “extra” — nothing done/);
  assert.equal(snap(), before, 'bogus binds nothing');
  const chosen = await H(p, '.profession healer');
  assert.match(chosen.text, /🎙️ Steady hands, silver needles/);
});

test('.travel list narrates + list-menu; info door stays put; receipt narrates', async () => {
  const p = mk();
  const list = await H(p, '.travel');
  assert.match(list.text, /🎙️ River mist, woodsmoke/);
  assert.match(list.text, /🎙️ A drowned dynasty sleeps below/);
  const rows = list.list.sections.flatMap(s => s.rows);
  assert.equal(rows.length, 6);
  assert.ok(rows.every(x => !x.id.endsWith(' info') && x.description.length > 30), 'scenedelta35: rows travel/explore, not info');
  const info = await H(p, '.travel bamboo info');
  assert.match(info.text, /🎙️ Ten thousand green spears/);
  assert.ok(info.buttons.some(b => b.id === '.travel bamboo'));
  assert.ok(info.buttons.some(b => b.id.startsWith('.imagine photorealistic endless bamboo')));
  const snap=()=>JSON.stringify(p.db.users).replace(/"energyAt":\d+/,'"energyAt":0'); const before=snap();
  assert.match((await H(p, '.travel boguszz info')).text, /Unknown region “boguszz” — you stayed put/);
  assert.match((await H(p, '.travel constructor info')).text, /Unknown region “constructor” — you stayed put/);
  assert.match((await H(p, '.travel bamboo info extra')).text, /Extra “extra” — you stayed put/);
  assert.equal(snap(), before, 'info/bogus moves nothing, spends nothing');
  const moved = await H(p, '.travel bamboo');
  assert.match(moved.text, /Windstride to \*Bamboo Sea\*/);
  assert.match(moved.text, /🎙️ Ten thousand green spears/);
});
