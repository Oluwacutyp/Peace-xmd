import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER = '2348000000000@s.whatsapp.net';
const SELF = '2348111111111@s.whatsapp.net';
const BOT = '2348222222222@s.whatsapp.net';
const OTHER = '2348333333333@s.whatsapp.net';
const mk = () => new Peace({ rng: () => 0.5, owner: OWNER });
const say = (p, text, extra = {}) => p.handle({
  from: SELF, name: 'Bob', chat: 'g@g.us', text, mentions: [],
  isGroup: true, isAdmin: true, botAdmin: true, botJid: BOT, ...extra });
const door = async (p, text, mentions = [OTHER]) => {
  const r = await say(p, text, { mentions });
  assert.doesNotMatch(r.text, /Extra/, `${text} documented form must reach its handler`);
  return r;
};

test('escrow doors: vendettaboard post / mountrace challenge / reprievepool pool documented forms live', async () => {
  const p = mk(); await say(p, '.wallet');
  await say(p, '.wallet', { from: OTHER, name: 'Ola' });
  const v = await door(p, '.vendettaboard post @o 100');
  assert.match(v.text, /escrow|stones|bounty/i);
  const m = await door(p, '.mountrace challenge @o 100');
  assert.match(m.text, /mount|stake|challenge/i);
  const r = await door(p, '.reprievepool pool @o 100');
  assert.match(r.text, /pool|stones|reprieve/i);
});

test('appeal/trial doors: forgeryappeal appeal+vote / provenancetrial trial documented forms live', async () => {
  const p = mk(); await say(p, '.wallet');
  await say(p, '.wallet', { from: OTHER, name: 'Ola' });
  const a = await door(p, '.forgeryappeal appeal crown', []);
  assert.match(a.text, /appeal|forgery|piece|verdict/i);
  const v = await door(p, '.forgeryappeal vote @o crown restore');
  assert.match(v.text, /appeal|vote|restore|holder/i);
  const t = await door(p, '.provenancetrial trial @o crown');
  assert.match(t.text, /trial|provenance|bond|piece/i);
});

test('royaltyappeal teach documented form live; trailing junk still refused unnamed-action', async () => {
  const p = mk(); await say(p, '.wallet');
  await say(p, '.wallet', { from: OTHER, name: 'Ola' });
  const t = await door(p, '.royaltyappeal teach @o venom');
  assert.match(t.text, /teach|student|strain|master/i);
  for (const text of ['.vendettaboard post @o 100 extra',
    '.forgeryappeal appeal crown extra',
    '.forgeryappeal vote @o crown restore extra',
    '.mountrace challenge @o 100 extra',
    '.provenancetrial trial @o crown extra',
    '.reprievepool pool @o 100 extra',
    '.royaltyappeal teach @o venom extra']) {
    const r = await say(p, text, { mentions: [OTHER] });
    assert.match(r.text, /Extra|Unknown/, `${text} trailing junk named, nothing done`);
  }
});
