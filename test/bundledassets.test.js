// Bundled per-item card art: every lore entry ships its own card,
// detail/buy/buycar/hire attach it instantly (zero-token, no network),
// photoreal provider door kept, bogus/inherited name no art.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
import { Peace, ITEM_LORE, UNIT_LORE, itemArtOf } from '../src/engine.js';
import { photorealCard } from '../src/cardart.js';
import { inspectArt } from '../src/mediaguard.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });
const IDS = [...Object.keys(ITEM_LORE), ...Object.keys(UNIT_LORE)];

test('every lore entry has a unique inspected bundled card, bounded', () => {
  assert.equal(IDS.length, 33);
  const hashes = new Set(); let total = 0;
  for (const id of IDS) {
    const file = path.join('assets/cards/items', `${id}.jpg`);
    const buf = fs.readFileSync(file);
    assert.ok(buf.length > 10000 && buf.length <= 90000, `${id} ${buf.length}`);
    const info = inspectArt(buf);
    assert.ok(info.ok, id); assert.equal(info.mime, 'image/jpeg', id);
    assert.ok(info.width >= 512 && info.height >= 320, `${id} ${info.width}x${info.height}`);
    hashes.add(crypto.createHash('sha256').update(buf).digest('hex'));
    total += buf.length;
    const served = photorealCard(`items/${id}.jpg`);
    assert.ok(itemArtOf(id).equals(served.length ? served : buf),
      `${id} served bytes = photoreal override or bundled bytes`);
  }
  assert.equal(hashes.size, 33, 'no generic repeated card');
  assert.ok(total <= 2_500_000, `bundle ${total} bytes`);
  assert.equal(itemArtOf('boguszz').length, 0);
  assert.equal(itemArtOf('constructor').length, 0);
  assert.equal(itemArtOf('../weapon').length, 0, 'no path escape');
  assert.equal(itemArtOf('').length, 0);
});

test('detail doors attach own card, buttons + photoreal door kept', async () => {
  const p = mk();
  for (const [cmd, id] of [['.shop pistol', 'pistol'], ['.shop pickaxe', 'pickaxe'],
      ['.cars bugatti', 'bugatti'], ['.hire assassin info', 'assassin']]) {
    const r = await H(p, cmd);
    assert.ok(r.media?.buffer?.equals(itemArtOf(id)), cmd);
    assert.equal(r.media.mimetype, 'image/jpeg', cmd);
    assert.equal(r.media.caption, r.text, cmd);
    assert.ok(r.buttons.some(b => String(b.id).startsWith('.imagine photorealistic')), cmd);
  }
  const bogus = await H(p, '.cars boguszz');
  assert.match(bogus.text, /No car “boguszz”/); assert.equal(bogus.media, undefined);
});

test('buy/buycar/hire receipts attach own card; amounts unchanged', async () => {
  const p = mk();
  const buy = await H(p, '.buy ammo');
  assert.ok(buy.media?.buffer?.equals(itemArtOf('ammo')), 'tools get own card now');
  assert.match(buy.text, /Bought 1× Ammo Pack/);
  const hire = await H(p, '.hire bodyguard');
  assert.ok(hire.media?.buffer?.equals(itemArtOf('bodyguard')));
  assert.match(hire.text, /Hired 1× Bodyguard \(1\/50\)/);
  const p2 = mk(); p2.db.users['2348065574087@s.whatsapp.net'] = undefined;
  const u = p2.user('2348065574087@s.whatsapp.net'); u.wallet = 500_000_000;
  const car = await H(p2, '.buycar bugatti');
  assert.ok(car.media?.buffer?.equals(itemArtOf('bugatti')), 'per-car, not generic dealership');
  assert.match(car.text, /Bugatti Chiron\* is yours/);
  assert.doesNotMatch(car.text + buy.text + hire.text, /NaN/);
});
