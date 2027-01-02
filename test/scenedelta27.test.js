// Scene-delta-door auction/vrmmo/sysstats walls: exact missing,
// why, working earn/login/quest door that commits, never flat print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A = 'a@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text) => p.handle({ from: A, name: 'Ada', chat: '', text,
  isGroup: false, isAdmin: true, botAdmin: true, mentions: [] });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3;
const setup = () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng'; j.realm = 0;
  return { p, a, j }; };

test('scenedelta27: auction walls exact, no dead bid', async () => {
  const { p, a, j } = setup(); a.wallet = 100000;
  let r = await dm(p, '.auction');
  assert.match(r.text, /\+300 qi|300 qi/);
  assert.match(r.text, /700,000 more|₦700,000/);
  assert.ok(ids(r).includes('.mercenary escort') || ids(r).includes('.explore')
    || ids(r).includes('.contracts'), 'earn door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.ok(!ids(r).some(x => x.startsWith('.auction bid')), 'no dead bid door when short');
  a.wallet = 600000;
  r = await dm(p, '.auction bid manual 500000');
  assert.match(r.text, /800,000/); assert.match(r.text, /200,000 more/);
  assert.ok(!ids(r).some(x => x.startsWith('.auction bid')), 'no dead opening bid');
  a.wallet = 900000;
  r = await dm(p, '.auction bid manual 800000');
  assert.match(r.text, /880,000|masked elder/i);
  assert.match(r.text, /80,001 more|bid ₦880,001/);
  assert.ok(ids(r).includes('.auction bid manual 880001'), 'exact outbid door commits');
  assert.equal(a.wallet, 900000); assert.equal(j.qi >= 0, true);
});

test('scenedelta27: vrmmo status/login exact doors', async () => {
  const { p, j } = setup(); j.world = 'real'; j.energy = 90;
  let r = await dm(p, '.vrmmo');
  assert.match(r.text, /real world/i);
  assert.match(r.text, /\+10 energy|lands 100|10 of the \+30/);
  assert.ok(ids(r).includes('.vrmmo login'), 'login door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  r = await dm(p, '.vrmmo login');
  assert.equal(j.world, 'vr'); assert.equal(j.energy, 100);
  assert.match(r.text, /90.*100|\+10 energy/);
  assert.ok(ids(r).includes('.auction') || ids(r).includes('.galaxy'));
  r = await dm(p, '.vrmmo');
  assert.match(r.text, /VR cultivation world/i);
  assert.ok(ids(r).includes('.vrmmo logout'), 'logout door commits');
  assert.ok(!ids(r).includes('.vrmmo login'), 'no dead login door in VR');
});

test('scenedelta27: sysstats/dailyquest walls exact', async () => {
  const { p, j } = setup();
  j.system = 'vampire'; j.statPoints = 0; j.cores = 0; j.daily = {}; j.quests = {};
  j.dailyDay = new Date().toISOString().slice(0, 10);
  let r = await dm(p, '.sysstats add str');
  assert.match(r.text, /0 stat points|No stat points/);
  assert.match(r.text, /XP|level/i);
  assert.ok(ids(r).includes('.cultivate') || ids(r).includes('.explore')
    || ids(r).includes('.dailyquest'), 'XP door commits');
  assert.ok(rows(r).length > 0, 'quick-menu rows');
  assert.doesNotMatch(r.text, /^No stat points\. Level up:/m);
  r = await dm(p, '.dailyquest claim');
  assert.match(r.text, /Cultivate once|30 XP/);
  assert.ok(ids(r).includes('.cultivate') || ids(r).includes('.explore'), 'quest door commits');
  assert.ok(!ids(r).includes('.dailyquest claim'), 'no dead claim door');
  assert.doesNotMatch(r.text, /^No completed daily quests to claim\./m);
  j.mats.herbs = 2; await dm(p, '.cook');
  r = await dm(p, '.dailyquest'); assert.match(r.text, /🎁 ready Cook or brew/);
  assert.ok(ids(r).includes('.dailyquest claim'), 'claim door commits once cook credited');
  j.statPoints = 2;
  r = await dm(p, '.sysstats');
  assert.match(r.text, /2/);
  assert.ok(ids(r).some(x => x.startsWith('.sysstats add')), 'add door commits when points held');
});

test('scenedelta27: no flat auction/vrmmo/sysstats shape remains', () => {
  const src = readFileSync(new URL('../src/jianghu.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Opening bid is \$\{fmt\(item\.base\)\}\.`\)/);
  assert.doesNotMatch(src, /cannot cover \$\{fmt\(bid\)\}\.`\)/);
  assert.doesNotMatch(src, /Outbid! A masked elder bids \$\{fmt\(rival\)\}\.`\)/);
  assert.doesNotMatch(src, /'No stat points\. Level up: \.dailyquest \.cores absorb'/);
  assert.doesNotMatch(src, /'No completed daily quests to claim\. Do:/);
  assert.doesNotMatch(src, /VIP room dormant/);
});
