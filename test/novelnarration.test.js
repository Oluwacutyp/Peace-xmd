// Stephanie residual: novel narration depth + photoreal art doors.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { NOVEL_LORE, STORE_LORE, novelLoreOf, novelArtDoorOf } from '../src/novelgaps.js';
import { NOVEL2_LORE, novel2LoreOf, novel2ArtDoorOf } from '../src/novelgaps2.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });

test('every hand-written novel command + store item has own lore + bounded art door', () => {
  const stories = new Set();
  for (const [lore, art] of [[novelLoreOf, novelArtDoorOf], [novel2LoreOf, novel2ArtDoorOf]])
    for (const id of Object.keys(lore === novelLoreOf ? NOVEL_LORE : NOVEL2_LORE)) {
      const l = lore(id); assert.ok(l, id);
      assert.ok(l[0].length > 30 && l[0].length <= 140, id);
      assert.match(l[1], /^photorealistic /);
      assert.ok(art(id).length <= 200, id);
      stories.add(l[0]);
    }
  for (const l of Object.values(STORE_LORE)) {
    assert.ok(l[0].length > 30 && l[0].length <= 140);
    assert.match(l[1], /^photorealistic /);
    stories.add(l[0]);
  }
  assert.equal(Object.keys(NOVEL_LORE).length, 13);
  assert.equal(Object.keys(NOVEL2_LORE).length, 10);
  assert.equal(stories.size, 26, 'no generic repeated story');
  assert.equal(novelLoreOf('constructor'), null);
  assert.equal(novel2ArtDoorOf('__proto__'), null);
});

test('bare novel status narrates + art button; info door opens nothing', async () => {
  const p = mk();
  const bare = await H(p, '.secttourney');
  assert.match(bare.text, /🎙️ Eight thousand juniors/);
  assert.ok(bare.buttons.some(b => b.id.startsWith('.imagine photorealistic vast sect tournament')));
  const bare2 = await H(p, '.doppelganger');
  assert.match(bare2.text, /🎙️ Your exact copy/);
  assert.ok(bare2.buttons.some(b => b.id.startsWith('.imagine photorealistic doppelganger')));
  const u=Object.values(p.db.users)[0]; const before=[u.wallet,u.jianghu.stones,u.jianghu.novel?.deep?.pool2?.path];
  const info = await H(p, '.manaki info');
  assert.match(info.text, /Mana outside, ki inside/);
  assert.ok(info.buttons.some(b => b.id === '.manaki'));
  assert.ok(info.buttons.some(b => b.id.startsWith('.imagine photorealistic cultivator holding')));
  assert.deepEqual([u.wallet,u.jianghu.stones,u.jianghu.novel?.deep?.pool2?.path], before, 'info binds/spends nothing');
});

test('.pointstore list-menu + item info; inherited buy named, nothing bought', async () => {
  const p = mk();
  const list = await H(p, '.pointstore');
  assert.match(list.text, /🎙️ One golden pill/);
  const rows = list.list.sections.flatMap(s => s.rows);
  assert.equal(rows.length, 3);
  assert.ok(rows.every(x => x.id.endsWith(' info') && x.description.length > 30));
  const info = await H(p, '.pointstore goldenpill info');
  assert.match(info.text, /🎙️ One golden pill/);
  assert.ok(info.buttons.some(b => b.id === '.pointstore buy goldenpill'));
  assert.ok(info.buttons.some(b => b.id.startsWith('.imagine photorealistic golden spirit pill')));
  const snap=()=>JSON.stringify(p.db.users).replace(/"(energyAt|hungerAt|created)":\d+/g,'"$1":0'); const before=snap();
  assert.match((await H(p, '.pointstore buy constructor')).text, /Unknown item “constructor” — nothing bought/);
  assert.match((await H(p, '.pointstore goldenpill bogus')).text, /nothing bought/);
  assert.equal(snap(), before, 'bogus/inherited buys nothing');
});
