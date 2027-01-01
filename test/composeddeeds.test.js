// Composed deed cards: economy/fun/jianghu deed receipts carried
// 🎙️ narration + 🎨 door but no image. Same runtime pipeline as
// novelsystems: own named card, zero bundled bytes, not photoreal.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { inspectArt } from '../src/mediaguard.js';
const mk = () => { const p = new Peace({ rng: () => 0.5,
  owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const H = (p, text, mentions = []) => p.handle({
  from: 'u@s.whatsapp.net', name: 'Peace', chat: 'g@g.us',
  text, isGroup: true, mentions });
const fresh = () => { const p = mk();
  const u = p.user('u@s.whatsapp.net', 'Peace');
  u.wallet = 5000000; u.bank = 2000000;
  const v = p.user('v@s.whatsapp.net', 'Vic'); v.wallet = 100000;
  return { p, u, v }; };
const card = (r, t) => {
  assert.ok(r.media?.buffer?.length, t);
  assert.equal(r.media.mimetype, 'image/png', t);
  assert.equal(r.nativeCard, true, t);
  assert.equal(r.media.caption, r.text, t);
  const info = inspectArt(r.media.buffer, 'image/png');
  assert.ok(info.ok, `${t} ${JSON.stringify(info)}`);
  assert.equal(info.width, 1024, t); assert.equal(info.height, 640, t);
  assert.ok(r.media.buffer.length < 200000, t);
  assert.match(r.text, /🎙️ /, t);
  assert.ok((r.buttons || []).some(b => b.label === '🎨 Photoreal art'), t);
};

test('economy/fun deed receipts carry own composed card', async () => {
  const hashes = new Set();
  for (const t of ['.deposit 1000', '.withdraw 500', '.daily',
      '.work', '.dice', '.coinflip']) {
    const { p } = fresh();
    const r = await H(p, t); card(r, t);
    hashes.add(r.media.buffer.toString('base64').slice(0, 64)
      + r.media.buffer.length);
  }
  assert.equal(hashes.size, 6, 'each deed its own card');
  // Same deed, same card (deterministic + cached).
  const a = await H(fresh().p, '.deposit 1000');
  const b = await H(fresh().p, '.dep 2000');
  assert.ok(a.media.buffer.equals(b.media.buffer));
  assert.equal(a.cardTitle, '✨ deposit');
});

test('jianghu deed receipts carry own composed card', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.energy = 100; j.sect = 'azure';
  j.stones = 100000;
  const seen = new Set();
  for (const t of ['.cultivate', '.explore', '.rest']) {
    const r = await H(p, t); card(r, t);
    seen.add(r.media.buffer.length + r.cardTitle);
  }
  assert.equal(seen.size, 3);
});

test('refusals/views clean; slots + buy media never displaced', async () => {
  for (const t of ['.deposit bogus', '.daily extra', '.wallet',
      '.shop', '.loan', '.armoury']) {
    const { p } = fresh();
    const r = await H(p, t);
    assert.ok(!/✨/.test(r.cardTitle || ''), t);
  }
  const { p } = fresh();
  const slots = await H(p, '.slots 100');
  assert.equal(slots.media.mimetype, 'image/svg+xml');
  const buy = await H(p, '.buy pistol');
  assert.ok(buy.media, 'buy keeps its bundled card');
  assert.notEqual(buy.cardTitle, '✨ buy');
  const p2 = mk(); const u2 = p2.user('u@s.whatsapp.net', 'Peace');
  ensureJ(u2).energy = 0;
  const refused = await H(p2, '.cultivate');
  assert.ok(!refused.media, 'jianghu refusal clean');
});
