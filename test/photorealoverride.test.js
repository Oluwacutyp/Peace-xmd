// Photoreal override: manifest-listed, inspected, hash-verified
// model assets replace procedural flagship cards; everything else
// keeps its procedural/composed card, photoreal door kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
import { Peace, itemArtOf } from '../src/engine.js';
import { cardArt, photorealCard } from '../src/cardart.js';
import { inspectArt } from '../src/mediaguard.js';
import { breakthroughArt } from '../src/momentcard.js';
const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });
const FLAGSHIPS = ['items/pistol.jpg', 'items/bugatti.jpg',
  'items/assassin.jpg', 'lore/store-goldenpill.jpg',
  'items/rifle.jpg', 'items/banana.jpg', 'items/mechpilot.jpg',
  'lore/path-vampire.jpg', 'lore/region-bamboo.jpg',
  'lore/prof-alchemist.jpg', 'lore/sect-shadow.jpg',
  'lore/path-dragon.jpg', 'lore/prof-blacksmith.jpg',
  'lore/region-kaifeng.jpg', 'lore/sect-azure.jpg',
  'lore/path-cultivator.jpg', 'lore/prof-healer.jpg',
  'lore/region-qinghe.jpg', 'lore/sect-lotus.jpg',
  'lore/path-swordsman.jpg', 'lore/prof-scholar.jpg',
  'lore/region-desert.jpg', 'lore/sect-iron.jpg',
  'lore/path-werewolf.jpg', 'lore/prof-merchant.jpg',
  'lore/region-ghost.jpg', 'lore/sect-thunder.jpg',
  'lore/path-warlock.jpg', 'lore/prof-assassin.jpg',
  'lore/region-abyss.jpg', 'lore/sect-flying.jpg',
  'lore/path-healer.jpg', 'lore/prof-arraymaster.jpg',
  'lore/store-spiritblade.jpg', 'lore/sect-blood.jpg',
  'lore/path-merchant.jpg', 'lore/prof-beastmaster.jpg',
  'lore/store-jadeslip.jpg', 'lore/sect-wanderer.jpg',
  'lore/path-assassin.jpg', 'lore/prof-talisman.jpg',
  'items/odm.jpg', 'lore/path-beastmaster.jpg',
  'lore/prof-chef.jpg', 'items/nichirin.jpg',
  'items/bodyguard.jpg', 'lore/prof-miner.jpg',
  'lore/prof-herbalist.jpg', 'items/shadow.jpg',
  'items/militant.jpg', 'items/vibranium.jpg',
  'items/plasma.jpg', 'items/pmc.jpg',
  'items/safecracker.jpg', 'items/sarmat.jpg',
  'items/tsar.jpg', 'items/vest.jpg',
  'items/bunker.jpg', 'items/insurance.jpg',
  'items/nukeshield.jpg', 'items/drill.jpg',
  'items/pickaxe.jpg', 'items/rod.jpg', 'items/ammo.jpg',
  'items/yaba.jpg', 'items/ikeja.jpg', 'items/vi.jpg',
  'items/camry.jpg', 'items/benz.jpg', 'items/range.jpg',
  'items/g63.jpg', 'items/rolls.jpg',
  'lore/novel-secttourney.jpg', 'lore/novel-doppelganger.jpg',
  'lore/novel-manaki.jpg', 'lore/novel-pointstore.jpg',
  'lore/novel-alphavow.jpg', 'lore/novel-apocalypsestage.jpg',
  'lore/novel-technique9.jpg', 'lore/novel-forcedbond.jpg',
  'lore/novel-scenttrack.jpg', 'lore/novel-poolalloc.jpg',
  'lore/novel-manasteel.jpg', 'lore/novel-resist20.jpg',
  'lore/novel-soulpurity.jpg', 'lore/novel-loyalfollower.jpg',
  'lore/novel-blueprintpact.jpg', 'lore/novel-evoltier.jpg',
  'lore/novel-energyshare.jpg', 'lore/novel-nestcrystal.jpg',
  'lore/novel-celestialmark.jpg', 'lore/novel-sectbuyback.jpg',
  'lore/novel-contributionexchange.jpg',
  'lore/novel-crystaloverfill.jpg',
  'lore/novel-gluttonraise.jpg', 'cars-dealership.jpg',
  'land-market.jpg', 'breakthrough-lotus.jpg', 'weapon.jpg',
  'novelsystems/forgery.jpg', 'novelsystems/dissent.jpg',
  'novelsystems/lock.jpg', 'novelsystems/forfeit.jpg',
  'novelsystems/reprieve.jpg', 'novelsystems/royalty.jpg',
  'novelsystems/reunion.jpg', 'novelsystems/resonance.jpg',
  'novelsystems/sunset.jpg', 'novelsystems/claim.jpg',
  'novelsystems/ultimate.jpg', 'novelsystems/endowment.jpg',
  'novelsystems/release.jpg', 'novelsystems/graduation.jpg',
  'novelsystems/dividend.jpg', 'novelsystems/yield.jpg',
  'novelsystems/blood.jpg', 'novelsystems/buyback.jpg',
  'novelsystems/enlighten.jpg', 'novelsystems/fame.jpg',
  'novelsystems/guild.jpg', 'novelsystems/heir.jpg',
  'novelsystems/hunger.jpg', 'novelsystems/hunter.jpg',
  'novelsystems/jianghu.jpg', 'novelsystems/mission.jpg',
  'novelsystems/moon.jpg', 'novelsystems/pack.jpg',
  'novelsystems/panel.jpg', 'novelsystems/patent.jpg',
  'novelsystems/pet.jpg', 'novelsystems/pill.jpg',
  'novelsystems/qi.jpg', 'novelsystems/regalia.jpg',
  'novelsystems/regent.jpg', 'novelsystems/sect.jpg',
  'novelsystems/stable.jpg', 'novelsystems/treaty.jpg',
  'novelsystems/vault.jpg'];

test('manifest assets are inspected, hash-true, bounded, unique', () => {
  const manifest = JSON.parse(fs.readFileSync(
    'assets/cards/photoreal/manifest.json', 'utf8'));
  assert.deepEqual(Object.keys(manifest.assets).sort(), [...FLAGSHIPS].sort());
  const hashes = new Set(); let total = 0;
  for (const file of FLAGSHIPS) {
    const e = manifest.assets[file];
    assert.equal(e.inspected, true, file);
    assert.match(e.prompt, /^photorealistic /, file);
    const buf = fs.readFileSync(path.join('assets/cards/photoreal', file));
    assert.equal(buf.length, e.bytes, file);
    assert.ok(buf.length <= 262144, `${file} ${buf.length}`);
    assert.equal(crypto.createHash('sha256').update(buf).digest('hex'),
      e.sha256, file);
    const info = inspectArt(buf);
    assert.ok(info.ok, file); assert.equal(info.mime, 'image/jpeg', file);
    assert.equal(info.width, 1024, file); assert.equal(info.height, 640, file);
    hashes.add(e.sha256); total += buf.length;
    assert.ok(photorealCard(file).equals(buf), file);
    assert.ok(cardArt(file).equals(buf), `${file} served photoreal`);
    const proc = fs.readFileSync(path.join('assets/cards', file));
    assert.ok(!buf.equals(proc), `${file} not procedural bytes`);
  }
  assert.equal(hashes.size, FLAGSHIPS.length);
  // Bundle bound 16MiB (re-argued batch34, 99.0% at batch35
  // with all 138 bundled cards photoreal): runtime safety
  // is per-asset <=256KB + manifest <=64KB + LRU-12 cache,
  // and assets/ already ships ~9.5MB on the 256MB host, so
  // the bound guards repo growth, not RAM. No recompression
  // degradation of inspected cards to fit an arbitrary cap.
  assert.ok(total <= 16777216, `photoreal bundle ${total} bytes`);
});

test('unlisted/junk/escape names get no photoreal override', () => {
  assert.equal(photorealCard('novelsystems/boguszz.jpg').length, 0);
  assert.equal(photorealCard('items/boguszz.jpg').length, 0);
  assert.equal(photorealCard('constructor').length, 0);
  assert.equal(photorealCard('../items/pistol.jpg').length, 0);
  assert.equal(photorealCard('photoreal/items/pistol.jpg').length, 0);
  assert.equal(photorealCard('').length, 0);
  // Every bundled card is photoreal now (batch35 closed the
  // last three families); unlisted names serve nothing.
  assert.equal(cardArt('novelsystems/boguszz.jpg').length, 0);
  assert.ok(itemArtOf('pistol').equals(photorealCard('items/pistol.jpg')));
});

test('flagship doors serve photoreal, door + amounts kept', async () => {
  for (const [cmd, file] of [['.shop pistol', 'items/pistol.jpg'],
      ['.cars bugatti', 'items/bugatti.jpg'],
      ['.hire assassin info', 'items/assassin.jpg'],
      ['.pointstore goldenpill info', 'lore/store-goldenpill.jpg'],
      ['.shop rifle', 'items/rifle.jpg'],
      ['.shop banana', 'items/banana.jpg'],
      ['.hire mechpilot info', 'items/mechpilot.jpg'],
      ['.path vampire info', 'lore/path-vampire.jpg'],
      ['.travel bamboo info', 'lore/region-bamboo.jpg'],
      ['.profession alchemist info', 'lore/prof-alchemist.jpg'],
      ['.sect shadow info', 'lore/sect-shadow.jpg'],
      ['.path dragon info', 'lore/path-dragon.jpg'],
      ['.profession blacksmith info', 'lore/prof-blacksmith.jpg'],
      ['.travel kaifeng info', 'lore/region-kaifeng.jpg'],
      ['.sect azure info', 'lore/sect-azure.jpg'],
      ['.path cultivator info', 'lore/path-cultivator.jpg'],
      ['.profession healer info', 'lore/prof-healer.jpg'],
      ['.travel qinghe info', 'lore/region-qinghe.jpg'],
      ['.sect lotus info', 'lore/sect-lotus.jpg'],
      ['.path swordsman info', 'lore/path-swordsman.jpg'],
      ['.profession scholar info', 'lore/prof-scholar.jpg'],
      ['.travel desert info', 'lore/region-desert.jpg'],
      ['.sect iron info', 'lore/sect-iron.jpg'],
      ['.path werewolf info', 'lore/path-werewolf.jpg'],
      ['.profession merchant info', 'lore/prof-merchant.jpg'],
      ['.travel ghost info', 'lore/region-ghost.jpg'],
      ['.sect thunder info', 'lore/sect-thunder.jpg'],
      ['.path warlock info', 'lore/path-warlock.jpg'],
      ['.profession assassin info', 'lore/prof-assassin.jpg'],
      ['.travel abyss info', 'lore/region-abyss.jpg'],
      ['.sect flying info', 'lore/sect-flying.jpg'],
      ['.path healer info', 'lore/path-healer.jpg'],
      ['.profession arraymaster info', 'lore/prof-arraymaster.jpg'],
      ['.pointstore spiritblade info', 'lore/store-spiritblade.jpg'],
      ['.sect blood info', 'lore/sect-blood.jpg'],
      ['.path merchant info', 'lore/path-merchant.jpg'],
      ['.profession beastmaster info', 'lore/prof-beastmaster.jpg'],
      ['.pointstore jadeslip info', 'lore/store-jadeslip.jpg'],
      ['.sect wanderer info', 'lore/sect-wanderer.jpg'],
      ['.path assassin info', 'lore/path-assassin.jpg'],
      ['.profession talisman info', 'lore/prof-talisman.jpg'],
      ['.shop odm', 'items/odm.jpg'],
      ['.path beastmaster info', 'lore/path-beastmaster.jpg'],
      ['.profession chef info', 'lore/prof-chef.jpg'],
      ['.shop nichirin', 'items/nichirin.jpg'],
      ['.hire bodyguard info', 'items/bodyguard.jpg'],
      ['.profession miner info', 'lore/prof-miner.jpg'],
      ['.profession herbalist info', 'lore/prof-herbalist.jpg'],
      ['.shop shadow', 'items/shadow.jpg'],
      ['.hire militant info', 'items/militant.jpg'],
      ['.shop vibranium', 'items/vibranium.jpg'],
      ['.shop plasma', 'items/plasma.jpg'],
      ['.hire pmc info', 'items/pmc.jpg'],
      ['.hire safecracker info', 'items/safecracker.jpg'],
      ['.shop sarmat', 'items/sarmat.jpg'],
      ['.shop tsar', 'items/tsar.jpg'],
      ['.shop vest', 'items/vest.jpg'],
      ['.shop bunker', 'items/bunker.jpg'],
      ['.shop insurance', 'items/insurance.jpg'],
      ['.shop nukeshield', 'items/nukeshield.jpg'],
      ['.shop drill', 'items/drill.jpg'],
      ['.shop pickaxe', 'items/pickaxe.jpg'],
      ['.shop rod', 'items/rod.jpg'],
      ['.shop ammo', 'items/ammo.jpg'],
      ['.shop yaba', 'items/yaba.jpg'],
      ['.shop ikeja', 'items/ikeja.jpg'],
      ['.shop vi', 'items/vi.jpg'],
      ['.cars camry', 'items/camry.jpg'],
      ['.cars benz', 'items/benz.jpg'],
      ['.cars range', 'items/range.jpg'],
      ['.cars g63', 'items/g63.jpg'],
      ['.cars rolls', 'items/rolls.jpg'],
      ['.secttourney', 'lore/novel-secttourney.jpg'],
      ['.doppelganger', 'lore/novel-doppelganger.jpg'],
      ['.manaki', 'lore/novel-manaki.jpg'],
      ['.pointstore info', 'lore/novel-pointstore.jpg'],
      ['.alphavow', 'lore/novel-alphavow.jpg'],
      ['.apocalypsestage', 'lore/novel-apocalypsestage.jpg'],
      ['.technique9', 'lore/novel-technique9.jpg'],
      ['.forcedbond', 'lore/novel-forcedbond.jpg'],
      ['.scenttrack', 'lore/novel-scenttrack.jpg'],
      ['.poolalloc', 'lore/novel-poolalloc.jpg'],
      ['.manasteel', 'lore/novel-manasteel.jpg'],
      ['.resist20', 'lore/novel-resist20.jpg'],
      ['.soulpurity', 'lore/novel-soulpurity.jpg'],
      ['.loyalfollower', 'lore/novel-loyalfollower.jpg'],
      ['.blueprintpact', 'lore/novel-blueprintpact.jpg'],
      ['.evoltier', 'lore/novel-evoltier.jpg'],
      ['.energyshare', 'lore/novel-energyshare.jpg'],
      ['.nestcrystal', 'lore/novel-nestcrystal.jpg'],
      ['.celestialmark', 'lore/novel-celestialmark.jpg'],
      ['.sectbuyback', 'lore/novel-sectbuyback.jpg'],
      ['.contributionexchange', 'lore/novel-contributionexchange.jpg'],
      ['.crystaloverfill', 'lore/novel-crystaloverfill.jpg'],
      ['.gluttonraise', 'lore/novel-gluttonraise.jpg'],
      ['.forgeryappeal', 'novelsystems/forgery.jpg'],
      ['.dissentappeal', 'novelsystems/dissent.jpg'],
      ['.lockbreak', 'novelsystems/lock.jpg'],
      ['.forfeitappeal', 'novelsystems/forfeit.jpg'],
      ['.reprieveclaim', 'novelsystems/reprieve.jpg'],
      ['.royaltyappeal', 'novelsystems/royalty.jpg'],
      ['.reunioncompound', 'novelsystems/reunion.jpg'],
      ['.resonanceclaim', 'novelsystems/resonance.jpg'],
      ['.sunsetappeal', 'novelsystems/sunset.jpg'],
      ['.claimcastellum', 'novelsystems/claim.jpg'],
      ['.ultimatecastellum', 'novelsystems/ultimate.jpg'],
      ['.endowmentcastellum', 'novelsystems/endowment.jpg'],
      ['.releasecastellum', 'novelsystems/release.jpg'],
      ['.graduationcastellum', 'novelsystems/graduation.jpg'],
      ['.dividendcastellum', 'novelsystems/dividend.jpg'],
      ['.yieldcastellum', 'novelsystems/yield.jpg'],
      ['.trait', 'novelsystems/blood.jpg'],
      ['.buybackcompound', 'novelsystems/buyback.jpg'],
      ['.enlighten', 'novelsystems/enlighten.jpg'],
      ['.fame', 'novelsystems/fame.jpg'],
      ['.guildrank', 'novelsystems/guild.jpg'],
      ['.heirpact', 'novelsystems/heir.jpg'],
      ['.hunger', 'novelsystems/hunger.jpg'],
      ['.hunterhall', 'novelsystems/hunter.jpg'],
      ['.huntlaw', 'novelsystems/jianghu.jpg'],
      ['.missionhall', 'novelsystems/mission.jpg'],
      ['.moon', 'novelsystems/moon.jpg'],
      ['.packrules', 'novelsystems/pack.jpg'],
      ['.panellaw', 'novelsystems/panel.jpg'],
      ['.patentsuit', 'novelsystems/patent.jpg'],
      ['.petbreed', 'novelsystems/pet.jpg'],
      ['.pillforge', 'novelsystems/pill.jpg'],
      ['.qistage', 'novelsystems/qi.jpg'],
      ['.regalia', 'novelsystems/regalia.jpg'],
      ['.regentterm', 'novelsystems/regent.jpg'],
      ['.immortalsect', 'novelsystems/sect.jpg'],
      ['.mountstable', 'novelsystems/stable.jpg'],
      ['.renewaltreaty', 'novelsystems/treaty.jpg'],
      ['.vault', 'novelsystems/vault.jpg']]) {
    const r = await H(mk(), cmd);
    assert.ok(r.media?.buffer?.equals(photorealCard(file)), cmd);
    assert.equal(r.media.mimetype, 'image/jpeg', cmd);
    assert.equal(r.media.caption, r.text, cmd);
    assert.ok(r.buttons.some(b =>
      String(b.id).startsWith('.imagine photorealistic')), cmd);
  }
  // Root-card doors: exact-button native cards, no imagine door.
  for (const [cmd, file] of [['.cars', 'cars-dealership.jpg'],
      ['.garage', 'cars-dealership.jpg'],
      ['.land', 'land-market.jpg'],
      ['.season', 'land-market.jpg']]) {
    const r = await H(mk(), cmd);
    assert.ok(r.media?.buffer?.equals(photorealCard(file)), cmd);
    assert.equal(r.media.mimetype, 'image/jpeg', cmd);
    assert.equal(r.media.caption, r.text, cmd);
    assert.equal(r.nativeCard, true, cmd);
  }
  // House-art doors routed via cardArt (batch25): moment-card
  // base art is the photoreal lotus, weapon fallback photoreal.
  assert.equal(breakthroughArt(),
    photorealCard('breakthrough-lotus.jpg').toString('base64'));
  assert.ok(cardArt('weapon.jpg').equals(photorealCard('weapon.jpg')));
  const bogus = await H(mk(), '.shop boguszz');
  assert.equal(bogus.media, undefined);
});
