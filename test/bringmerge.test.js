import test from 'node:test';
import assert from 'node:assert';
import { Peace } from '../src/engine.js';

const OWNER = '2348065574087@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const say = (p, text, over = {}) => p.handle({ from: OWNER, chat: GROUP,
  text, isGroup: true, isOwner: true, isAdmin: true, botAdmin: true, ...over });

async function richCode(p) {
  await p.handle({ from: OWNER, chat: OWNER, text: '.daily',
    isGroup: false, isOwner: true });
  const arena = p.db.scopes.arena.users[OWNER];
  arena.wallet = 100000000; arena.bank = 50000000; arena.safe = 0;
  arena.level = 50;
  arena.items = { pistol: 100000 }; arena.cars = { camry: 5000 };
  arena.shards = { void: 5000 }; arena.units = { bodyguard: 5000 };
  arena.land = { yaba: 5000 }; arena.galaxyPass = true;
  const exp = await p.handle({ from: OWNER, chat: OWNER,
    text: '.charsave export', isGroup: false, isOwner: true });
  const code = exp.text.match(/PEACE1\.\S+/)?.[0];
  assert.ok(code, exp.text);
  return code;
}

test('charsave cap is total-power: asset whale trimmed, pass stripped, nonExportable set', async () => {
  const p = new Peace();
  await say(p, '.daily');
  const code = await richCode(p);
  p.db.importPolicy = { [GROUP]: { mode: 'cap', transfer: 'copy',
    cap: 100000, cooldownDays: 0 } };
  const here = p.db.scopes['group:' + GROUP].users[OWNER];
  here.wallet = 0; here.bank = 0; here.safe = 0;
  here.items = {}; here.cars = {}; here.shards = {};
  here.units = {}; here.land = {}; here.galaxyPass = false;
  const imp = await say(p, `.charsave import ${code}`);
  const after = p.db.scopes['group:' + GROUP].users[OWNER];
  const assetQty = ['items', 'cars', 'shards', 'units', 'land']
    .reduce((a, k) => a + Object.values(after[k] || {})
      .reduce((x, q) => x + (Number(q) || 0), 0), 0);
  // 5000/unit valuation: total assets must fit the 100k cap budget.
  assert.ok(assetQty * 5000 <= 100000 + 5000,
    `assetQty ${assetQty} ${imp.text}`);
  assert.ok(after.wallet + after.bank + after.safe <= 100000,
    `cash ${after.wallet}+${after.bank}+${after.safe}`);
  assert.ok(after.level <= 10, `level ${after.level}`);
  assert.notEqual(after.galaxyPass, true, 'galaxyPass bypassed cap');
  assert.ok((after.nonExportable || 0) >= after.wallet,
    'capped charsave wallet re-exportable');
});

test('charsave junk import policy reads fresh, never uncapped', async () => {
  const p = new Peace();
  await say(p, '.daily');
  const code = await richCode(p);
  p.db.realmLinks = { [GROUP]: 'arena' };
  p.db.importPolicy = { [GROUP]: { mode: 'banana', transfer: 'copy',
    cap: 0, cooldownDays: 0 } };
  const here = p.db.scopes['group:' + GROUP].users[OWNER];
  here.wallet = 0;
  const imp = await say(p, `.charsave import ${code}`,
    { isOwner: false });
  const after = p.db.scopes['group:' + GROUP].users[OWNER];
  assert.ok(after.wallet < 100000000,
    `junk policy imported whale wallet ${after.wallet} ${imp.text}`);
});

test('charsave allowed policy still lands whole character', async () => {
  const p = new Peace();
  await say(p, '.daily');
  const code = await richCode(p);
  p.db.importPolicy = { [GROUP]: { mode: 'allowed', transfer: 'copy',
    cap: 0, cooldownDays: 0 } };
  const imp = await say(p, `.charsave import ${code}`);
  const after = p.db.scopes['group:' + GROUP].users[OWNER];
  assert.equal(after.items.pistol, 100000, imp.text);
  assert.equal(after.galaxyPass, true, imp.text);
});

test('importaccount cap asset whale trimmed to budget', async () => {
  const p = new Peace();
  await say(p, '.daily');
  p.db.importPolicy = { [GROUP]: { mode: 'cap', transfer: 'copy',
    cap: 100000, cooldownDays: 0 } };
  const here = p.db.scopes['group:' + GROUP].users[OWNER];
  here.wallet = 0; here.bank = 0; here.items = {};
  p.db.scopes.arena = { users: { [OWNER]: { wallet: 0, bank: 0,
    safe: 0, level: 3, items: { pistol: 100000 } } } };
  const r = await say(p, '.bring 1 confirm');
  const after = p.db.scopes['group:' + GROUP].users[OWNER];
  assert.ok((after.items.pistol || 0) * 5000 <= 100000 + 5000,
    `pistols ${after.items.pistol} ${r.text}`);
});

test('charsave capped cash lands scaled and nonExportable', async () => {
  const p = new Peace();
  await say(p, '.daily');
  await p.handle({ from: OWNER, chat: OWNER, text: '.daily',
    isGroup: false, isOwner: true });
  const arena = p.db.scopes.arena.users[OWNER];
  arena.wallet = 500000; arena.bank = 0; arena.safe = 0;
  arena.items = { pistol: 10 };
  const exp = await p.handle({ from: OWNER, chat: OWNER,
    text: '.charsave export', isGroup: false, isOwner: true });
  const code = exp.text.match(/PEACE1\.\S+/)?.[0];
  assert.ok(code, exp.text);
  p.db.importPolicy = { [GROUP]: { mode: 'cap', transfer: 'copy',
    cap: 100000, cooldownDays: 0 } };
  const here = p.db.scopes['group:' + GROUP].users[OWNER];
  here.wallet = 0; here.bank = 0; here.items = {};
  await say(p, `.charsave import ${code}`);
  const after = p.db.scopes['group:' + GROUP].users[OWNER];
  assert.ok(after.wallet > 0 && after.wallet <= 100000,
    `wallet ${after.wallet}`);
  assert.ok((after.nonExportable || 0) >= after.wallet,
    `nonExportable ${after.nonExportable} wallet ${after.wallet}`);
});
