// Scene-delta-door cores/stones/form/hunger flat walls: evolve and
// soulforge-bind core walls, systemshop/aura/servant stone (and hire
// wallet) walls, form-locked and transform-hunger — each names exact
// missing, why, and a working refill/earn door that commits, never a
// flat "needs N (have X)." database print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;

test('scenedelta16: core walls name missing + working earn door', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  const j = ensureJ(a);
  j.system = 'vampire'; j.evolution = 0; j.sysLevel = 5; j.sysXp = 0;
  j.cores = 7; j.stones = 40; j.energy = 100; j.region = 'kaifeng';
  let r = await dm(p, '.evolve');
  assert.match(r.text, /wants 25/); assert.match(r.text, /18 more/);
  assert.ok(ids(r).includes('.systemshop evolutionstone'), 'stone-to-cores commits');
  assert.ok(rows(r).includes('.systemshop evolutionstone'), 'quick-menu row');
  assert.ok(ids(r).includes('.explore'), 'hunt door commits');
  assert.doesNotMatch(r.text, /needs system Lv5 \(you/);
  // Soul-bind: no stones for a stone, hunt door only.
  j.weapon = { name: 'Test Blade', power: 50, grade: 'mortal' };
  j.stones = 0;
  r = await dm(p, '.soulforge bind');
  assert.match(r.text, /wants 20/); assert.match(r.text, /13 more/);
  assert.ok(ids(r).includes('.explore'), 'hunt door commits');
  assert.ok(!ids(r).includes('.systemshop evolutionstone'), 'unaffordable stone not offered');
  assert.doesNotMatch(r.text, /Soul-binding needs 20 monster cores \(have/);
  // Evolve level wall: XP distance named, promote/potion door works.
  j.sysLevel = 3; j.sysXp = 40; j.cores = 25; j.stones = 15;
  r = await dm(p, '.evolve');
  assert.match(r.text, /Lv5/); assert.match(r.text, /660/);
  assert.ok(ids(r).includes('.systemshop xppotion'), 'xp potion commits');
});

test('scenedelta16: stone/wallet walls name missing + earn door', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  const j = ensureJ(a);
  j.stones = 6; j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng';
  let r = await dm(p, '.aura');
  assert.match(r.text, /wants 20/); assert.match(r.text, /14 more/);
  assert.ok(ids(r).includes('.sect errand'), 'errand earn door commits');
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
  assert.doesNotMatch(r.text, /costs 20 spirit stones \(have/);
  r = await dm(p, '.systemshop xppotion');
  assert.match(r.text, /wants 15/); assert.match(r.text, /9 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /Need 15 spirit stones \(have/);
  j.servants = [{ name: 'Mei', power: 50, level: 1 }]; j.stones = 4;
  r = await dm(p, '.servant train');
  assert.match(r.text, /wants 10/); assert.match(r.text, /6 more/);
  assert.ok(ids(r).includes('.sect errand'));
  assert.doesNotMatch(r.text, /^Training costs 10 spirit stones\.$/m);
  a.wallet = 100000;
  r = await dm(p, '.servant hire');
  assert.match(r.text, /200,000/);
  assert.ok(ids(r).includes('.contracts'), 'contract earn door commits');
  assert.doesNotMatch(r.text, /^Servant contract ₦300,000\. Wallet/);
});

test('scenedelta16: form-locked + hunger name distance + door', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  const j = ensureJ(a);
  j.realm = 1; j.evolution = 0; j.system = 'vampire'; j.blood = 50;
  let r = await dm(p, '.form golden');
  assert.match(r.text, /Golden Core/); assert.match(r.text, /evolution 0\/2|0\/2/);
  assert.ok(ids(r).includes('.cultivate'), 'climb door commits');
  assert.ok(rows(r).includes('.cultivate'), 'quick-menu row');
  assert.doesNotMatch(r.text, /locked\. True Alpha:/);
  r = await dm(p, '.form alpha');
  assert.match(r.text, /werewolf/i);
  assert.ok(ids(r).length >= 1, 'alpha lock has a door');
  // Hunger: meat in hand — eat door lands exact hunger.
  const n = ensureNovel(a);
  n.hunger = 12; n.meat = 2; j.blood = 50;
  r = await dm(p, '.transform');
  assert.match(r.text, /wants 20/); assert.match(r.text, /8 more/);
  assert.match(r.text, /47/);
  assert.ok(ids(r).includes('.hunger eat'), 'eat door commits');
  assert.ok(rows(r).includes('.hunger eat'), 'quick-menu row');
  assert.doesNotMatch(r.text, /Too hungry to transform \(hunger/);
  // No meat: buy door priced, wallet checked.
  n.meat = 0; a.wallet = 60000;
  r = await dm(p, '.transform');
  assert.ok(ids(r).includes('.hunger buy 1'), 'buy door commits');
  assert.match(r.text, /30,000/);
});

test('scenedelta16: no flat cores/stones/form/hunger wall remains', () => {
  const jh = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(jh, /Soul-binding needs 20 monster cores \(have/);
  assert.doesNotMatch(jh, /Sword aura training costs 20 spirit stones \(have/);
  assert.doesNotMatch(jh, /Need \$\{cost\} spirit stones \(have/);
  assert.doesNotMatch(jh, /Training costs 10 spirit stones\.'/);
  assert.doesNotMatch(jh, /Too hungry to transform \(hunger/);
  assert.doesNotMatch(jh, /locked\. True Alpha:/);
});
