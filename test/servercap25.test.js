// servercap25: benefit tails outside servercap24 read raw
// shield/calm/peace/insurance/strike rows. Corrupt tails
// (Infinity, far-future, string) granted permanent clan shield /
// calm / peace / vehicle insurance, blocked re-buy with Infinity
// displays. Live law: finite, future, <=31d, no coercion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { calmLeft, regroupLeft } from '../src/regroup.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const B = '2348000000003@s.whatsapp.net';
const G = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.9 });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: G, text, isGroup: true, isAdmin: false,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const usr = (p, id = A) => p.withChatScope(G, true, () => p.db.users[id]);
const CORRUPT = () => [Infinity, Date.now() + 1e15,
  String(Date.now() + 3600e3)];

test('servercap25: corrupt insurance/shield tails grant nothing, re-buy works', async () => {
  for (const v of CORRUPT()) {
    const p = mk(); await say(p, A, '.wallet');
    const u = usr(p); u.wallet = 10_000_000; u.bank = 0;
    u.cars = { camry: 1 };
    u.vehicle = { fuel: 60, condition: 80, insuredUntil: v, lastBusinessAt: 0 };
    const ins = await say(p, A, '.vehicle insurance');
    assert.match(ins.text, /insurance active 7 days/, `ins ${String(v)}: ${ins.text}`);
    assert.ok(Number.isFinite(u.vehicle.insuredUntil)
      && u.vehicle.insuredUntil <= Date.now() + 8 * 864e5);
    assert.doesNotMatch((await say(p, A, '.vehicle')).text, /Infinity/);

    const p2 = mk();
    await say(p2, A, '.gang create Night Owls');
    const g = p2.db.gangs['night-owls'];
    g.treasury = 5_000_000; g.shieldUntil = v;
    const sh = await say(p2, A, '.clan shield');
    assert.match(sh.text, /12h Vault Shield ACTIVE/, `shield ${String(v)}: ${sh.text}`);
    assert.ok(Number.isFinite(g.shieldUntil)
      && g.shieldUntil <= Date.now() + 13 * 3600e3);
    assert.doesNotMatch((await say(p2, A, '.clan')).text, /Infinity/);
  }
  // Live tails still hold.
  const p = mk(); await say(p, A, '.wallet');
  const u = usr(p); u.wallet = 10_000_000; u.cars = { camry: 1 };
  u.vehicle = { fuel: 60, condition: 80,
    insuredUntil: Date.now() + 3 * 864e5, lastBusinessAt: 0 };
  assert.match((await say(p, A, '.vehicle insurance')).text, /ACTIVE — 3d left/);
  assert.equal(u.wallet, 10_000_000);
});

test('servercap25: corrupt calm/shield/peace tails never bounce a raid/ambush', async () => {
  for (const v of CORRUPT()) {
    const p = mk();
    await say(p, A, '.gang create Night Owls');
    await say(p, B, '.gang create Day Hawks');
    const mine = p.db.gangs['night-owls'], foe = p.db.gangs['day-hawks'];
    mine.treasury = 5_000_000; foe.treasury = 5_000_000;
    foe.calmUntil = v; foe.shieldUntil = v;
    foe.peaceUntil = v; mine.peaceUntil = v;
    const raid = await say(p, A, '.clan raid day-hawks');
    assert.doesNotMatch(raid.text, /is in a calm window|vault shield is ACTIVE|Infinity/,
      `raid ${String(v)}: ${raid.text}`);
    // ambush on a fresh corrupt foe (raid set a real calm on foe)
    const p2 = mk();
    await say(p2, A, '.gang create Night Owls');
    await say(p2, B, '.gang create Day Hawks');
    const m2 = p2.db.gangs['night-owls'], f2 = p2.db.gangs['day-hawks'];
    m2.treasury = 5_000_000; f2.treasury = 5_000_000;
    f2.calmUntil = v; f2.shieldUntil = v;
    f2.peaceUntil = v; m2.peaceUntil = v;
    const amb = await say(p2, A, '.gangwar ambush day-hawks');
    assert.doesNotMatch(amb.text, /Peace window with|is in a calm window|shield ACTIVE|Infinity/,
      `ambush ${String(v)}: ${amb.text}`);
  }
  // Live calm still protects.
  const p = mk();
  await say(p, A, '.gang create Night Owls');
  await say(p, B, '.gang create Day Hawks');
  p.db.gangs['day-hawks'].calmUntil = Date.now() + 10 * 60000;
  assert.match((await say(p, A, '.clan raid day-hawks')).text, /calm window.*10m left/);
});

test('servercap25: regroup/calm clocks ignore corrupt tails', () => {
  for (const v of [...CORRUPT(), NaN, {}, -5]) {
    assert.equal(calmLeft({ calm: { until: v } }), 0, `calm ${String(v)}`);
    assert.equal(regroupLeft({ regroup: { readyAt: v } }), 0, `regroup ${String(v)}`);
  }
  assert.ok(calmLeft({ calm: { until: Date.now() + 60000 } }) > 0);
  assert.ok(regroupLeft({ regroup: { readyAt: Date.now() + 60000 } }) > 0);
});
