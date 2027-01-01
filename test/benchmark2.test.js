import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net', C = 'c@s.whatsapp.net';
const seq = vals => { let i = 0; return () => vals[Math.min(i++, vals.length - 1)]; };
const mk = rng => new Peace({ owner: 'o@s.whatsapp.net', rng,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, from = A, name = 'Ada', extra = {}) =>
  p.handle({ from, name, chat: '', isGroup: false, text, ...extra });
function arm(p) {
  const a = p.user(A, 'Ada'), b = p.user(B, 'Bola'), c = p.user(C, 'Chidi');
  for (const u of [a, b, c]) { u.created = Date.now() - 72 * 3600e3; u.attackedFirst = true; }
  a.items = { rifle: 1 }; a.units = { militant: 10 }; a.wallet = 1_000_000;
  c.items = { pistol: 1 }; c.units = { militant: 2 }; c.wallet = 500_000;
  b.wallet = 2_000_000; b.bank = 5_000_000;
  return { a, b, c };
}

test('joint: ally Accept button, 2min expiry, split by attack power', async () => {
  const p = mk(seq([0.95, 0.05, 0.5, 0.5, 0.5, 0.5]));
  const { a, b, c } = arm(p);
  const inv = await say(p, '.joint @Chidi @Bola', A, 'Ada', { mentions: [C, B] });
  assert.match(inv.text, /accept/i); assert.match(inv.text, /2 ?min/i);
  assert.ok(JSON.stringify(inv.buttons).includes('.joint accept'));
  assert.equal(b.wallet, 2_000_000, 'no battle before accept');
  const wrong = await say(p, '.joint accept', B, 'Bola');
  assert.match(wrong.text, /not your|only .*ally|no pending/i);
  const aw = a.wallet, cw = c.wallet;
  const r = await say(p, '.joint accept', C, 'Chidi');
  assert.match(r.text, /JOINT CLASH — VICTORY/);
  assert.match(r.text, /split by attack power/i);
  const gainA = a.wallet - aw, gainC = c.wallet - cw;
  assert.ok(gainA > gainC, `stronger attacker takes more: ${gainA} vs ${gainC}`);
  assert.equal(gainA + gainC, 2_000_000 - b.wallet);
});

test('joint: expired invite refused; reply-target form', async () => {
  const p = mk(seq([0.95, 0.05, 0.5, 0.5]));
  arm(p);
  await say(p, '.joint @Chidi @Bola', A, 'Ada', { mentions: [C, B] });
  p.db.jointInvites[C].at = Date.now() - 121_000;
  const late = await say(p, '.joint accept', C, 'Chidi');
  assert.match(late.text, /expired/i);
  // reply to target's message, mention only the ally
  const inv = await say(p, '.joint @Chidi', A, 'Ada', { mentions: [C], quotedFrom: B });
  assert.match(inv.text, /Bola/); assert.match(inv.text, /accept/i);
});

test('rob bank: no-weapon gate with buy next action; street rob unarmed ok', async () => {
  const p = mk(seq([0.95, 0.05, 0.5]));
  const { a } = arm(p); a.items = {};
  const r = await say(p, '.rob @Bola vault', A, 'Ada', { mentions: [B] });
  assert.match(r.text, /weapon/i);
  assert.ok(JSON.stringify(r.buttons).includes('.buy pistol'));
  const s = await say(p, '.rob @Bola', A, 'Ada', { mentions: [B] });
  assert.match(s.text, /VICTORY|REPELLED/);
});

test('ammo: weapon buy receipt price/wallet/total ammo; shoot consumes; out-of-ammo buy action', async () => {
  const p = mk(seq([0.95, 0.05, 0.5, 0.5]));
  const { a, b } = arm(p); a.items = {}; a.ammo = 0;
  const noGun = await say(p, '.shoot @Bola', A, 'Ada', { mentions: [B] });
  assert.match(noGun.text, /weapon|ammo/i);
  assert.ok(JSON.stringify(noGun.buttons).includes('.buy pistol'));
  const buy = await say(p, '.buy pistol');
  assert.match(buy.text, /price|paid/i); assert.match(buy.text, /wallet/i);
  assert.match(buy.text, /ammo/i);
  assert.equal(a.ammo, 12);
  const bw = b.wallet;
  const shot = await say(p, '.shoot @Bola', A, 'Ada', { mentions: [B] });
  assert.match(shot.text, /shot|hit|fired/i);
  assert.equal(a.ammo, 11);
  assert.ok(b.wallet < bw, 'target loses cash when hit');
  a.ammo = 0;
  const dry = await say(p, '.shoot @Bola', A, 'Ada', { mentions: [B] });
  assert.match(dry.text, /out of ammo|no ammo/i);
  assert.ok(JSON.stringify(dry.buttons).includes('.buy ammo'));
  const pack = await say(p, '.buy ammo');
  assert.match(pack.text, /ammo/i); assert.ok(a.ammo > 0);
});

test('heist: consumes ammo, loot split wallet/vault, clan heat, shard chance shown', async () => {
  const p = mk(seq([0, 0.5, 0.5, 0.5]));
  const { a } = arm(p); a.ammo = 5; a.wallet = 100_000; a.bank = 0;
  p.db.gangs = { g1: { id: 'g1', name: 'Crew', leader: A, members: [A], wins: 0, losses: 0, treasury: 0, heat: 10 } };
  const h = await say(p, '.heist lagos');
  assert.match(h.text, /BREACHED/);
  assert.equal(a.ammo, 4, 'heist consumes one charge');
  assert.ok(a.bank > 0, 'vault share banked');
  assert.ok(a.wallet > 100_000, 'wallet share paid');
  assert.match(h.text, /wallet.*vault|vault.*wallet/is);
  assert.match(h.text, /heat \d+\/100/i);
  assert.equal(p.db.gangs.g1.heat, 15);
  assert.match(h.text, /shard/i);
  a.ammo = 0; a.last.heist = 0;
  const dry = await say(p, '.heist lagos');
  assert.match(dry.text, /ammo/i);
  assert.ok(JSON.stringify(dry.buttons).includes('.buy ammo'));
});

test('registry: shoot primary, count honest', () => {
  assert.ok(ALL_COMMANDS.some(c => c.name === 'shoot'));
  assert.equal(ALL_COMMANDS.length, 3347);
});
