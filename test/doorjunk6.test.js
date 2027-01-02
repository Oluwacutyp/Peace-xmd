// Next65 probe: biz/favs/recent junk internal'd, rendered
// banana/NaN/phantom, or drained the wallet.
// u.biz as ['banana',123,null] internal'd .biz forever
// ("Cannot read properties of null (reading 'type')"); junk
// biz fields rendered Lvbanana · stock banana/500 · staff
// banana/3; junk collect rendered Sales NaN / stock left NaN
// and zeroed a ₦5,000,000 wallet; over-cap level/stock/staff
// (999 / 1e9 / 999) rendered past every cap and collect
// demand scaled with them. Junk favs rendered a phantom
// ".banana-cmd — " favourite door and junk recent rendered
// phantom recent doors in the personal menu. One reader in
// sanitizeUserState plus door guards: junk resets/drops,
// real records kept, caps honoured.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk6-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text, from = OWN, chat) => p.handle({
  from, name: 'Peace', chat: chat || from, text, mentions: [],
  isGroup: !!chat, isAdmin: true });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);

test('doorjunk6: biz junk records never internal or banana', async () => {
  let p = boot(seedU({ biz: ['banana', 123, null] }));
  let r = await H(p, '.biz'); noInternal(r);
  assert.match(r.text, /No business yet/);
  p = boot(seedU({ biz: 'banana' }));
  r = await H(p, '.biz'); noInternal(r);
  assert.match(r.text, /No business yet/);
  // Junk fields inside a real record.
  p = boot(seedU({ biz: [{ type: 'stall', level: 'banana',
    stock: 'banana', staff: 'banana', till: 'banana',
    node: 'banana', lastCollectAt: 'banana' }] }));
  r = await H(p, '.biz'); noInternal(r);
  assert.doesNotMatch(r.text, /banana|NaN|undefined/);
  assert.match(r.text, /Lv1 .* stock 0\/500 · staff 0\/3 · till ₦0/);
});

test('doorjunk6: biz junk collect never NaN or wallet-drain, caps honoured', async () => {
  let p = boot(seedU({ biz: [{ type: 'banana', till: -9999 }] }));
  let r = await H(p, '.biz collect'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN|banana/);
  assert.match(r.text, /wallet ₦5,000,000/);
  // Over-cap fields clamp to the type caps.
  p = boot(seedU({ biz: [{ type: 'stall', level: 999,
    stock: 1000000000, staff: 999, till: 0,
    lastCollectAt: Date.now() }] }));
  r = await H(p, '.biz'); noInternal(r);
  assert.doesNotMatch(r.text, /Lv999|1000000000|999\/3/);
  assert.match(r.text, /staff 3\/3/);
  r = await H(p, '.biz collect'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN/);
  // Real business kept.
  p = boot(seedU({ biz: [{ id: 'BZREAL', type: 'stall', level: 2,
    stock: 100, staff: 2, till: 5000, node: 'yaba',
    stockCost: 800, equip: 1200000, equipAt: Date.now(),
    openedAt: Date.now(), lastCollectAt: Date.now() }] }));
  r = await H(p, '.biz'); noInternal(r);
  assert.match(r.text, /Lv2 .* stock 100\/500 · staff 2\/3 · till ₦5,000/);
});

test('doorjunk6: favs/recent junk never phantom doors', async () => {
  const p = boot(seedU({
    favs: [123, null, {}, 'wallet', 'banana-cmd'],
    recent: [123, null, {}, 'banana-cmd', 'wallet'] }));
  let r = await H(p, '.fav list'); noInternal(r);
  assert.match(r.text, /\.wallet — Wallet/);
  assert.doesNotMatch(r.text, /banana-cmd/);
  r = await H(p, '.menu me'); noInternal(r);
  assert.match(r.text, /Recent: \.wallet/);
  assert.doesNotMatch(r.text, /banana-cmd|\.123|\.null|\.\[object/);
  assert.match(r.text, /Favourites: \.wallet/);
});
