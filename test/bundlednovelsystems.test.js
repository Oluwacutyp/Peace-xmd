// Bundled novelsystems family cards: 3,049 commands (2,835
// generated + 214 hand-written) carried no image, only the provider
// .imagine door. Per-command JPEGs would add ~190MB, so each maps
// deterministically to its family hall card (18 generated roots +
// 21 hand themes); status/info/receipts attach it instantly,
// zero-token, photoreal door kept, refusals stay clean.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
import { Peace } from '../src/engine.js';
import { NOVEL_COMMANDS, NOVEL_CARD_FAMILIES, novelCardFile }
  from '../src/novelsystems.js';
import { cardArt, photorealCard } from '../src/cardart.js';
import { ensureJ } from '../src/jianghu.js';
import { inspectArt } from '../src/mediaguard.js';
const mk = () => { const p = new Peace({ rng: () => 0.5,
  owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text) => p.handle({ from: 'u@s.whatsapp.net',
  name: 'Peace', chat: 'g@g.us', text, isGroup: true });

test('39 unique inspected family cards, bounded; all 3049 map', () => {
  const hashes = new Set(); let total = 0;
  assert.equal(NOVEL_CARD_FAMILIES.length, 39);
  assert.deepEqual(fs.readdirSync('assets/cards/novelsystems').sort(),
    NOVEL_CARD_FAMILIES.map(f => `${f}.jpg`).sort());
  for (const fam of NOVEL_CARD_FAMILIES) {
    const buf = fs.readFileSync(
      path.join('assets/cards/novelsystems', `${fam}.jpg`));
    assert.ok(buf.length > 10000 && buf.length <= 90000, fam);
    const info = inspectArt(buf);
    assert.ok(info.ok, fam); assert.equal(info.mime, 'image/jpeg');
    assert.ok(info.width >= 512 && info.height >= 320, fam);
    hashes.add(crypto.createHash('sha256').update(buf).digest('hex'));
    total += buf.length;
    // manifest photoreal hall wins where listed (batch26+)
    const photo = photorealCard(`novelsystems/${fam}.jpg`);
    assert.ok(cardArt(`novelsystems/${fam}.jpg`)
      .equals(photo.length ? photo : buf), fam);
  }
  assert.equal(hashes.size, 39, 'no generic repeated card');
  assert.ok(total <= 2_800_000, `bundle ${total} bytes`);
  assert.equal(NOVEL_COMMANDS.length, 3049);
  const used = new Map();
  for (const c of NOVEL_COMMANDS) {
    const f = novelCardFile(`${c.name} ${c.desc}`);
    assert.ok(NOVEL_CARD_FAMILIES.some(x => f === `novelsystems/${x}.jpg`),
      c.name);
    assert.ok(cardArt(f).length > 10000, c.name);
    used.set(f, (used.get(f) || 0) + 1);
  }
  // every family serves real commands; generic fallback stays rare
  assert.equal(used.size, 39, [...used.keys()].join(','));
  assert.ok((used.get('novelsystems/jianghu.jpg') || 0) <= 5,
    `jianghu fallback ${used.get('novelsystems/jianghu.jpg')}`);
  assert.equal(novelCardFile('forgerymark'), 'novelsystems/forgery.jpg');
  assert.equal(novelCardFile('sectexam Sect disciple exam'),
    'novelsystems/sect.jpg');
  assert.equal(novelCardFile('pet Pet: adopt'), 'novelsystems/pet.jpg');
  assert.equal(novelCardFile('../../etc/passwd'),
    'novelsystems/jianghu.jpg');
  assert.equal(cardArt('novelsystems/../items/pistol.jpg').length, 0);
});

test('generated status/info attach photoreal hall or composed card', async () => {
  const p = mk(); const seen = new Set();
  for (const [cmd, fam] of [['.forgerymark', 'forgery'],
      ['.forgerymark info', 'forgery'], ['.buybackmark info', 'buyback'],
      ['.sunsetkeepwall', 'sunset'], ['.dissentcite info', 'dissent']]) {
    const r = await say(p, cmd);
    const photo = photorealCard(`novelsystems/${fam}.jpg`);
    if (photo.length) {
      // manifest photoreal family hall (batch26: forgery/dissent)
      assert.equal(r.media.mimetype, 'image/jpeg', cmd);
      assert.ok(r.media.buffer.equals(photo), cmd);
    } else {
      // own runtime-composed card, not the family-hall JPEG
      assert.equal(r.media.mimetype, 'image/png', cmd);
      assert.ok(!r.media.buffer.equals(
        cardArt(`novelsystems/${fam}.jpg`)), cmd);
      assert.ok(r.media.buffer.length <= 90000, cmd);
    }
    const info = inspectArt(r.media.buffer);
    assert.ok(info.ok && info.width === 1024 && info.height === 640, cmd);
    seen.add(crypto.createHash('sha256').update(r.media.buffer).digest('hex'));
    assert.equal(r.media.caption, r.text, cmd);
    assert.ok(r.buttons.some(b => b.label === '🎨 Photoreal art'), cmd);
  }
  assert.equal(seen.size, 4, 'own/family card per command; status==info');
  const bogus = await say(p, '.forgerymark bogus');
  assert.equal(bogus.media, undefined);
  assert.match(bogus.text, /Unknown/);
});

test('hand status/info/receipt attach; refusals + amounts clean', async () => {
  const p = mk(); const seen = new Set();
  for (const [cmd, fam] of [['.disciple', 'sect'],
      ['.sectexam info', 'sect'], ['.pet info', 'pet'],
      ['.ladders', 'fame'], ['.panelbid info', 'panel']]) {
    const r = await say(p, cmd);
    const photo = photorealCard(`novelsystems/${fam}.jpg`);
    if (photo.length) {
      // manifest photoreal family hall (batch30 fame, batch33 pet/panel, batch34 sect)
      assert.equal(r.media.mimetype, 'image/jpeg', cmd);
      assert.ok(r.media.buffer.equals(photo), cmd);
    } else {
      assert.equal(r.media.mimetype, 'image/png', cmd);
      assert.ok(!r.media.buffer.equals(
        cardArt(`novelsystems/${fam}.jpg`)), cmd);
    }
    assert.ok(inspectArt(r.media.buffer).ok, cmd);
    seen.add(crypto.createHash('sha256').update(r.media.buffer).digest('hex'));
    assert.ok(r.buttons.some(b => b.label === '🎨 Photoreal art'), cmd);
  }
  assert.equal(seen.size, 4, 'own card; disciple+sectexam share sect hall');
  const bogus = await say(p, '.disciple bogus');
  assert.equal(bogus.media, undefined);
  const extra = await say(p, '.sectexam info extra');
  assert.equal(extra.media, undefined);
  // unfunded deed refusal stays clean, funded receipt carries card
  const broke = await say(p, '.pet adopt Shadow');
  assert.equal(broke.media, undefined);
  ensureJ(p.user('u@s.whatsapp.net', 'Peace')).cores = 50;
  const adopt = await say(p, '.pet adopt Shadow');
  assert.match(adopt.text, /🎙️/);
  assert.equal(adopt.media.mimetype, 'image/jpeg'); // pet hall photoreal batch33
  assert.ok(inspectArt(adopt.media.buffer).ok,
    adopt.text.slice(0, 80));
});
