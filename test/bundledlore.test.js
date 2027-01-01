// Bundled lore card art: every sect/path/prof/region/novel/store
// lore entry ships its own card; detail + choose/store receipts
// attach it instantly (zero-token, no network), photoreal door
// kept, bogus/inherited/path-escape name no art.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
import { Peace } from '../src/engine.js';
import { SECT_LORE, PATH_LORE, PROF_LORE, REGION_LORE, loreArtOf, ensureJ } from '../src/jianghu.js';
import { NOVEL_LORE, STORE_LORE } from '../src/novelgaps.js';
import { NOVEL2_LORE } from '../src/novelgaps2.js';
import { cardArt, photorealCard } from '../src/cardart.js';
import { inspectArt } from '../src/mediaguard.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });
const SETS = [['sect', SECT_LORE], ['path', PATH_LORE], ['prof', PROF_LORE],
  ['region', REGION_LORE], ['novel', NOVEL_LORE], ['store', STORE_LORE],
  ['novel', NOVEL2_LORE]];

test('every lore entry has a unique inspected bundled card, bounded', () => {
  const hashes = new Set(); let total = 0, n = 0;
  for (const [kind, lore] of SETS) for (const id of Object.keys(lore)) {
    const buf = fs.readFileSync(path.join('assets/cards/lore', `${kind}-${id}.jpg`));
    assert.ok(buf.length > 10000 && buf.length <= 90000, `${kind}-${id} ${buf.length}`);
    const info = inspectArt(buf);
    assert.ok(info.ok, `${kind}-${id}`); assert.equal(info.mime, 'image/jpeg');
    assert.ok(info.width >= 512 && info.height >= 320, `${kind}-${id}`);
    hashes.add(crypto.createHash('sha256').update(buf).digest('hex'));
    total += buf.length; n++;
    const served = photorealCard(`lore/${kind}-${id}.jpg`);
    assert.ok(cardArt(`lore/${kind}-${id}.jpg`).equals(
      served.length ? served : buf),
      `${kind}-${id} served = photoreal override or bundled`);
  }
  assert.equal(n, 62); assert.equal(hashes.size, 62, 'no generic repeated card');
  assert.ok(total <= 4_500_000, `bundle ${total} bytes`);
  assert.equal(loreArtOf('sect', 'boguszz').length, 0);
  assert.equal(loreArtOf('sect', 'constructor').length, 0);
  assert.equal(loreArtOf('bogus', 'azure').length, 0);
  assert.equal(cardArt('lore/../items/pistol.jpg').length, 0, 'no path escape');
  assert.equal(cardArt('/etc/passwd').length, 0);
});

test('detail doors attach own card, buttons + photoreal door kept', async () => {
  const p = mk();
  for (const [cmd, kind, id] of [['.sect azure info', 'sect', 'azure'],
      ['.path vampire info', 'path', 'vampire'],
      ['.profession healer info', 'prof', 'healer'],
      ['.travel bamboo info', 'region', 'bamboo'],
      ['.pointstore goldenpill info', 'store', 'goldenpill'],
      ['.secttourney info', 'novel', 'secttourney']]) {
    const r = await H(p, cmd);
    assert.ok(r.media?.buffer?.equals(cardArt(`lore/${kind}-${id}.jpg`)), cmd);
    assert.equal(r.media.mimetype, 'image/jpeg', cmd);
    assert.equal(r.media.caption, r.text, cmd);
    assert.ok(r.buttons.some(b => String(b.id).startsWith('.imagine photorealistic')), cmd);
  }
  const bogus = await H(p, '.sect boguszz info');
  assert.equal(bogus.media, undefined);
});

test('choose/store receipts attach own card; amounts unchanged', async () => {
  const p = mk();
  const prof = await H(p, '.profession healer');
  assert.ok(prof.media?.buffer?.equals(cardArt('lore/prof-healer.jpg')));
  assert.match(prof.text, /Profession: \*healer\*/);
  const pathR = await H(p, '.path choose vampire');
  assert.ok(pathR.media?.buffer?.equals(cardArt('lore/path-vampire.jpg')));
  assert.match(pathR.text, /Path chosen/);
  const travel = await H(p, '.travel bamboo');
  assert.ok(travel.media?.buffer?.equals(cardArt('lore/region-bamboo.jpg')));
  assert.match(travel.text, /Windstride to \*Bamboo Sea\*/);
  ensureJ(p.user('2348065574087@s.whatsapp.net')).stones = 1000;
  const buy = await H(p, '.pointstore buy jadeslip');
  assert.ok(buy.media?.buffer?.equals(cardArt('lore/store-jadeslip.jpg')));
  assert.match(buy.text, /Bought \*Jade Slip\* for 60 stones/);
});
