import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace, SHOP } from '../src/engine.js';
import { pulseTick } from '../src/pulse.js';
import { ALL_COMMANDS } from '../src/registry.js';

const CHAT = 'g1@g.us';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.9,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: CHAT, text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const users = p => p.withChatScope(CHAT, true, () => p.db.users);
const btns = r => (r.buttons || []).map(b => typeof b === 'string' ? { label: b, id: b } : b);
async function seed(p, id, name, wallet) {
  await say(p, '.wallet', { from: id, name });
  const u = users(p)[id]; u.wallet = wallet; u.bank = 0; return u;
}

test('nuke launch: countdown announce, survival protocol, meaning buttons', async () => {
  const p = make();
  const ada = await seed(p, 'a@s.whatsapp.net', 'Ada', 100_000_000);
  ada.items.sarmat = 1;
  const r = await say(p, '.nuke');
  assert.match(r.text, /TACTICAL NUCLEAR STRIKE INCOMING/);
  assert.match(r.text, /DETONATION COUNTDOWN: 2 MINUTES \(120 SECONDS\)/);
  assert.match(r.text, /\.nuke shelter/);
  assert.match(r.text, /\.buy bunker/);
  assert.match(r.text, /\.nukeshield/);
  assert.match(r.text, /\.buy insurance/);
  assert.match(r.text, /50% OF WALLET/);
  assert.match(r.text, /ICU/);
  assert.equal(ada.items.sarmat, 0, 'warhead consumed');
  const labels = btns(r).map(b => b.label);
  assert.ok(labels.some(l => /bunker/i.test(l)), 'bunker button labelled by meaning');
  assert.ok(labels.every(l => !/^\./.test(l)), 'no raw command button labels');
  // second launch while live is refused with remaining time, never a bare usage
  const r2 = await say(p, '.nuke', { from: 'b@s.whatsapp.net', name: 'Bola' });
  assert.match(r2.text, /already inbound|countdown/i);
});

test('nuke gate: no warhead no launch; owner authorizes free; abort refunds nothing but stops blast', async () => {
  const p = make();
  await seed(p, 'a@s.whatsapp.net', 'Ada', 1000);
  let r = await say(p, '.nuke');
  assert.match(r.text, /Sarmat|Tsar/);
  assert.ok(btns(r).length > 0);
  r = await say(p, '.nuke', { from: 'owner@s.whatsapp.net', name: 'Peace' });
  assert.match(r.text, /STRIKE INCOMING/);
  r = await say(p, '.nuke abort', { from: 'owner@s.whatsapp.net', name: 'Peace' });
  assert.match(r.text, /abort|stood down/i);
  assert.equal(p.db.nukes?.[CHAT]?.state ?? 'gone', 'gone');
});

test('detonation: dome/bunker/insurance/exposed math, ICU, fallout pool, blast charge', async () => {
  const p = make();
  const ada = await seed(p, 'a@s.whatsapp.net', 'Ada', 10_000_000); ada.items.sarmat = 1;
  const dome = await seed(p, 'dome@s.whatsapp.net', 'Dome', 10_000_000);
  dome.nukeshieldUntil = Date.now() + 864e5;
  const bunk = await seed(p, 'bunk@s.whatsapp.net', 'Bunk', 10_000_000);
  bunk.items.bunker = 1;
  const ins = await seed(p, 'ins@s.whatsapp.net', 'Ins', 10_000_000); ins.insured = true;
  const exp = await seed(p, 'exp@s.whatsapp.net', 'Exp', 10_000_000);
  const guest = await seed(p, 'guest@s.whatsapp.net', 'Guest', 10_000_000);
  // allied-bunker guest shape from the bunker lane: gang.bunker.guests
  p.db.gangs.hostgang = { id: 'hostgang', name: 'Host', leader: 'host@s.whatsapp.net',
    members: ['host@s.whatsapp.net'], treasury: 0, ranks: {},
    bunker: { guests: [{ jid: 'guest@s.whatsapp.net', until: Date.now() + 3600e3 }], blast: 3 } };
  await say(p, '.nuke');
  let r = await say(p, '.nuke shelter', { from: 'bunk@s.whatsapp.net', name: 'Bunk' });
  assert.match(r.text, /bunker|blast doors/i);
  r = await say(p, '.nuke shelter', { from: 'exp@s.whatsapp.net', name: 'Exp' });
  assert.match(r.text, /no bunker|buy bunker|insurance|deposit/i);
  p.db.nukes[CHAT].detonateAt = Date.now() - 1000;
  r = await say(p, '.nuke status');
  assert.match(r.text, /DETONATION|DETONATED/);
  assert.equal(dome.wallet, 10_000_000, 'dome 100% immune');
  assert.equal(bunk.wallet, 10_000_000, 'sheltered bunker owner immune');
  assert.equal(guest.wallet, 10_000_000, 'allied guest immune');
  assert.equal(p.db.gangs.hostgang.bunker.blast, 2, 'one blast charge consumed per host');
  assert.equal(ins.wallet, 9_000_000, 'insurance: 80% protection on 50% loss = 10%');
  assert.equal(ins.insured, false, 'insurance consumed');
  assert.ok(!ins.icuUntil || ins.icuUntil < Date.now(), 'insured triage, no ICU stay');
  assert.equal(exp.wallet, 5_000_000, 'exposed loses 50% wallet');
  assert.ok(exp.icuUntil > Date.now(), 'exposed sent to ICU');
  assert.equal(ada.wallet, 10_000_000, 'launcher in command bunker');
  const pool = p.db.nukes[CHAT].falloutPool;
  assert.equal(pool, Math.round((1_000_000 + 5_000_000) * 0.25), '25% of losses to fallout pool');
  // salvage claims from the pool
  const before = dome.wallet;
  r = await say(p, '.nuke salvage', { from: 'dome@s.whatsapp.net', name: 'Dome' });
  assert.ok(dome.wallet > before, 'salvage pays');
  assert.ok(p.db.nukes[CHAT].falloutPool < pool);
});

test('pulse: T-60 warning once, detonation announced without worldpulse opt-in', async () => {
  const p = make();
  const ada = await seed(p, 'a@s.whatsapp.net', 'Ada', 10_000_000); ada.items.sarmat = 1;
  await say(p, '.nuke');
  const sent = [];
  const send = async (chat, text) => sent.push([chat, text]);
  p.db.nukes[CHAT].detonateAt = Date.now() + 55_000;
  await pulseTick(p, send, Date.now());
  await pulseTick(p, send, Date.now());
  assert.equal(sent.filter(([, t]) => /60 SECONDS|1 MINUTE/.test(t)).length, 1, 'warning deduped');
  p.db.nukes[CHAT].detonateAt = Date.now() - 1;
  await pulseTick(p, send, Date.now());
  assert.ok(sent.some(([, t]) => /DETONAT/.test(t)), 'detonation announced by pulse');
  assert.equal(p.db.nukes[CHAT].state, 'detonated');
});

test('icu: blocks work, discharge pays, ally visit pays', async () => {
  const p = make();
  const exp = await seed(p, 'exp@s.whatsapp.net', 'Exp', 10_000_000);
  exp.icuUntil = Date.now() + 3600e3;
  let r = await say(p, '.work', { from: 'exp@s.whatsapp.net', name: 'Exp' });
  assert.match(r.text, /ICU/);
  r = await say(p, '.icu', { from: 'exp@s.whatsapp.net', name: 'Exp' });
  assert.match(r.text, /ICU/);
  assert.ok(btns(r).some(b => /discharge/i.test(b.label)));
  const ally = await seed(p, 'ally@s.whatsapp.net', 'Ally', 10_000_000);
  r = await say(p, '.icu visit @exp', { from: 'ally@s.whatsapp.net', name: 'Ally',
    mentions: ['exp@s.whatsapp.net'] });
  assert.ok(!exp.icuUntil || exp.icuUntil < Date.now(), 'ally visit discharges');
  assert.ok(ally.wallet < 10_000_000, 'ally paid the bill');
});

test('nukeshield: shop item + command agree, 7-day dome', async () => {
  const p = make();
  const u = await seed(p, 'a@s.whatsapp.net', 'Ada', 500_000_000);
  const item = SHOP.defence.find(i => i.id === 'nukeshield');
  assert.ok(item, 'nukeshield in defence shop');
  let r = await say(p, '.nukeshield');
  assert.match(r.text, /dome|shield/i);
  r = await say(p, '.buy nukeshield');
  assert.ok(u.nukeshieldUntil > Date.now() + 6 * 864e5, 'dome active ~7 days');
  r = await say(p, '.nukeshield status');
  assert.match(r.text, /ACTIVE|left/i);
});

test('registry: nuke primaries present once', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['nuke', 'nukeshield', 'icu'])
    assert.equal(names.filter(x => x === n).length, 1, n);
});
