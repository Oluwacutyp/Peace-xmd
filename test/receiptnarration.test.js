import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';

// Compound/royalty receipt narration: the shared deed helpers
// returned bare receipts (no 🎙️, no art door) across the generated
// family, while bare status/info already narrated.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text, from = 'u@s.whatsapp.net', name = 'Peace') =>
  p.handle({ from, name, chat: 'g@g.us', text, isGroup: true });
const artBtn = r => (r.buttons || []).find(b => b && b.label === '🎨 Photoreal art');
const narrated = (r, t) => {
  assert.match(r.text, /\n🎙️ .{10,180}$/, t);
  const art = artBtn(r); assert.ok(art, t);
  assert.match(art.id, /^\.imagine photorealistic /, t);
  assert.ok(art.id.length <= 200, t);
  assert.ok((r.buttons || []).length <= 3, t);
};

test('compound / cite / royalty receipts narrate + art, doors kept', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  ensureJ(u).stones = 100000; ensureNovel(u);
  await say(p, '.forgerymark');
  const w = p.db.novelWorld;
  w.forgeryAuctionRoyaltyPools = [{ holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 400 }];
  w.buybackCompoundPrecedents = [{ holder: 'x@s.whatsapp.net', holderName: 'Rival', royaltyPool: 50 }];
  let r = await say(p, '.forgerymark compound');
  assert.match(r.text, /COMPOUNDING/); narrated(r, 'compound');
  assert.ok(r.buttons.some(b => b.id === '.forgerymark royalty'));
  r = await say(p, '.forgerymark precedent cite');
  assert.match(r.text, /PRECEDENT CITED/); narrated(r, 'cite');
  r = await say(p, '.forgerymark royalty');
  assert.match(r.text, /collects 460 stones/); narrated(r, 'royalty');
  assert.ok(r.buttons.some(b => b.id === '.forgerymark compound'));
});

test('auction open / bid / close receipts narrate + art', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  ensureJ(u).stones = 100000; ensureNovel(u);
  await say(p, '.buybackmark');
  p.db.novelWorld.buybackCompoundPrecedents =
    [{ holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 300 }];
  let r = await say(p, '.buybackmark auction open');
  assert.match(r.text, /AUCTION OPEN/); narrated(r, 'open');
  const v = p.user('v@s.whatsapp.net', 'Bidder');
  ensureJ(v).stones = 100000; ensureNovel(v);
  r = await say(p, '.buybackmark auction bid 500', 'v@s.whatsapp.net', 'Bidder');
  assert.match(r.text, /BID — Bidder bids 500/); narrated(r, 'bid');
  r = await say(p, '.buybackmark auction close');
  assert.match(r.text, /AUCTION CLOSED/); narrated(r, 'close');
});

test('refusals/empty stay clean; narration per-label, amounts unchanged', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 100000; ensureNovel(u);
  await say(p, '.forgerymark'); await say(p, '.lockmark');
  for (const t of ['.forgerymark compound', '.forgerymark royalty',
    '.forgerymark bogus', '.forgerymark compound extra']) {
    const r = await say(p, t);
    assert.ok(!r.text.includes('🎙️'), t);
    assert.ok(!artBtn(r), t);
  }
  const w = p.db.novelWorld;
  w.forgeryAuctionRoyaltyPools = [{ holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 200 }];
  w.lockAuctionRoyaltyPools = [{ holder: 'u@s.whatsapp.net', holderName: 'Peace', royaltyPool: 200 }];
  const a = await say(p, '.forgerymark royalty');
  const b = await say(p, '.lockmark royalty');
  assert.match(a.text, /forgery-auction/); assert.match(b.text, /lock-auction/);
  assert.notEqual(a.text.split('🎙️')[1], b.text.split('🎙️')[1]);
  assert.equal(j.stones, 100400);
});
