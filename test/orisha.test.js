import test from 'node:test';
import assert from 'node:assert/strict';
import { ORISHA, OFO, ODU, castIfa, orishaByName, ORISHA_COMMANDS } from '../src/orisha.js';
import { ALL_COMMANDS, menu } from '../src/registry.js';
import { PACKS, packById } from '../src/stickerpacks.js';

const ctx = (arg = '', extra = {}) => ({
  arg, args: arg.split(/\s+/).filter(Boolean), from: '2348000000000@s.whatsapp.net',
  name: 'Tester', mentions: [], peace: { db: {}, rng: () => 0.42 }, ...extra,
});
const cmd = n => ORISHA_COMMANDS.find(c => c.name === n);

test('pantheon: 12 Orisha, Shango thunder + Ogun iron, every entry complete', () => {
  assert.equal(ORISHA.length, 12);
  assert.match(orishaByName('shango').domain, /thunder/i);
  assert.match(orishaByName('Ògún').domain, /iron/i); // diacritics fold
  assert.equal(orishaByName('sango').id, 'shango'); // spelling variant
  for (const o of ORISHA) {
    for (const k of ['id', 'name', 'domain', 'colours', 'symbol', 'greeting', 'oriki', 'buff'])
      assert.ok(o[k], `${o.id} missing ${k}`);
    assert.ok(o.oriki.length >= 3, `${o.id} oriki too thin`);
  }
});

test('ofo: incantations by purpose, several traditions of asking', () => {
  assert.ok(Object.keys(OFO).length >= 8);
  for (const [purpose, lines] of Object.entries(OFO)) {
    assert.ok(lines.length >= 2, purpose);
    for (const l of lines) assert.ok(l.yoruba && l.meaning, purpose);
  }
});

test('ifa cast: 8 opele halves, one of the 16 principal odu, deterministic rng', () => {
  assert.equal(ODU.length, 16);
  const a = castIfa(() => 0.1), b = castIfa(() => 0.1);
  assert.deepEqual(a, b);
  assert.equal(a.marks.length, 8);
  assert.ok(ODU.some(o => o.name === a.odu.name));
  assert.ok(a.odu.meaning && a.odu.counsel);
});

test('commands: rich replies, meaning buttons, patron persists, no bare usage', async () => {
  const list = await cmd('orisha').handler(ctx());
  assert.match(list.text, /Shango/); assert.match(list.text, /Ogun/);
  assert.ok(list.buttons.length >= 3);
  assert.ok(list.buttons.every(b => b.label && !b.label.startsWith('.')));
  const detail = await cmd('orisha').handler(ctx('shango'));
  assert.match(detail.text, /Káwó Kàbíyèsí/);
  const patron = ctx('patron ogun');
  const set = await cmd('orisha').handler(patron);
  assert.match(set.text, /Ogun/);
  const again = await cmd('orisha').handler({ ...patron, arg: 'patron', args: ['patron'] });
  assert.match(again.text, /Ogun/); // stored, not re-asked
  const junk = await cmd('orisha').handler(ctx('banana'));
  assert.match(junk.text, /Shango/); // teaches the pantheon, never bare
  const ofo = await cmd('ofo').handler(ctx('protection'));
  assert.ok(ofo.text.length > 80);
  const ifa = await cmd('ifa').handler(ctx('will the road open'));
  assert.match(ifa.text, /Odu|Òdú/);
  const ase = await cmd('ase').handler(ctx());
  assert.match(ase.text, /Ase|Àṣẹ/);
  const egun = await cmd('egun').handler(ctx());
  assert.match(egun.text, /ancestor/i);
  const oriki = await cmd('oriki').handler(ctx('oshun'));
  assert.match(oriki.text, /Oshun|Ọ̀ṣun/);
});

test('registry: yoruba category beside islamic, counts pinned, menu door', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['orisha', 'oriki', 'ofo', 'ifa', 'ase', 'egun'])
    assert.ok(names.includes(n), `.${n} missing`);
  assert.equal(new Set(names).size, names.length, 'duplicate primaries');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length, 'duplicate names+aliases');
  assert.equal(ALL_COMMANDS.length, 3666);
  assert.equal(all.length, 10048);
  assert.match(menu('yoruba').text, /YORUBA/);
  assert.match(menu('yoruba').text, /\.orisha/);
});

test('sticker pack: orisha pack registered, own assets only', () => {
  const p = packById('orisha');
  assert.ok(p, 'orisha pack missing');
  assert.ok(p.stickers.length >= 8);
  assert.ok(PACKS.includes(p));
  for (const s of p.stickers) assert.ok(!/^https?:/.test(s.file), s.file);
});
