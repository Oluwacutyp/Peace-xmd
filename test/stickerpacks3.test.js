// Sticker pack scale/UX: list numbers must match remove numbers,
// corrupt entries must not deadlock a pack as "full", legacy
// oversize must prune on touch (not rescan/persist forever),
// duplicates collapse (add door already refuses them), and a
// reserved sender key must never reach Object.prototype.
import test from 'node:test';
import assert from 'node:assert/strict';
import { userPackAdd, userPackRemove, userPackFiles,
  userPackListCard, packUser } from '../src/stickerpacks.js';
const wb = n => { const b = Buffer.alloc(30); b.write('RIFF', 0);
  b.write('WEBP', 8); b[20] = n & 255; b[21] = n >> 8;
  return b.toString('base64'); };

test('list numbers match remove; corrupt-full pack can add again', () => {
  const u = { stickerPack: ['garbage!!', wb(1), wb(2)] };
  assert.match(userPackListCard(u), /1\. sticker 1/);
  assert.equal(userPackRemove(u, 1).ok, true); // removes sticker 1, not garbage
  assert.equal(userPackFiles(u).files.length, 1);
  assert.deepEqual(u.stickerPack, [wb(2)]);
  const full = { stickerPack: Array(30).fill('garbage!!') };
  assert.equal(userPackFiles(full).files.length, 0);
  assert.deepEqual(userPackAdd(full, wb(9)), { ok: true, count: 1 });
  const dup = { stickerPack: [wb(1), wb(1), wb(1)] };
  assert.equal(userPackFiles(dup).files.length, 1);
  assert.equal(userPackFiles(dup).dropped, 0); // pruned on first touch
  assert.deepEqual(dup.stickerPack, [wb(1)]);
});

test('legacy oversize prunes on touch, dropped named once', () => {
  const u = { stickerPack: [...Array(10000)].map((_, i) => wb(i)) };
  const r = userPackFiles(u);
  assert.equal(r.files.length, 30);
  assert.ok(r.dropped >= 9970, r.dropped);
  assert.ok(u.stickerPack.length <= 30, u.stickerPack.length);
  assert.equal(userPackFiles(u).dropped, 0);
  // Corrupt prefix beyond the scan bound cannot stall the read.
  const buried = { stickerPack: [...Array(5000).fill('garbage!!'), wb(7)] };
  const r2 = userPackFiles(buried);
  assert.ok(r2.dropped >= 5000);
  assert.ok(buried.stickerPack.length <= 30);
});

test('packUser reserved/corrupt shapes never pollute or throw', () => {
  const db = {};
  const pu = packUser(db, '__proto__');
  assert.notEqual(pu, Object.prototype);
  assert.equal(userPackAdd(pu, wb(3)).ok, true);
  assert.equal(Object.prototype.stickerPack, undefined);
  assert.equal(packUser(db, '__proto__'), pu); // persisted as own record
  assert.equal(userPackAdd(packUser(db, 'constructor'), wb(4)).ok, true);
  assert.equal(typeof Object.prototype.constructor, 'function');
  const corrupt = { scopes: { arena: { users: { 'a@s.whatsapp.net': 42 } } } };
  assert.equal(userPackAdd(packUser(corrupt, 'a@s.whatsapp.net'), wb(5)).ok, true);
  assert.equal(userPackAdd(packUser({ scopes: 'junk' }, 'b@s.whatsapp.net'), wb(6)).ok, true);
  assert.equal(userPackAdd(packUser(null, 'b@s.whatsapp.net'), wb(6)).ok, false);
});
