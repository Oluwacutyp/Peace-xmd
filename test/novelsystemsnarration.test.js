import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';

// Generated novelsystems narration: ~2,835 delegating commands had
// bare-counter status, no art door, and `.<cmd> info` Unknown-refused.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text) => p.handle({ from: 'u@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true });
const artBtn = r => (r.buttons || []).find(b => b && b.label === '🎨 Photoreal art');

test('bare status narrates + art door (both delegating families, late wave)', async () => {
  const p = mk();
  for (const t of ['.forgerymark', '.buybackmark', '.sunsetkeepwall']) {
    const r = await say(p, t);
    assert.match(r.text, /🎙️ /, t);
    const art = artBtn(r); assert.ok(art, t);
    assert.match(art.id, /^\.imagine photorealistic /, t);
    assert.ok(art.id.length <= 200, t);
  }
});

test('info door narrates, binds/spends nothing; bogus/extra still refused', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 5000; const n = ensureNovel(u);
  await say(p, '.forgerymark'); await say(p, '.buybackmark');
  const before = JSON.stringify([j.stones, n.fame,
    p.db.novelWorld.forgeryAuctionRoyaltyPools,
    p.db.novelWorld.buybackCompoundPrecedents]);
  for (const t of ['.forgerymark info', '.buybackmark info', '.sunsetkeepwall info']) {
    const r = await say(p, t);
    assert.match(r.text, /🎙️ \*/, t);
    assert.ok(artBtn(r), t);
    assert.ok((r.buttons || []).some(b => b.id === t.split(' ')[0]), t);
  }
  assert.equal(JSON.stringify([j.stones, n.fame,
    p.db.novelWorld.forgeryAuctionRoyaltyPools,
    p.db.novelWorld.buybackCompoundPrecedents]), before);
  assert.match((await say(p, '.forgerymark info extra')).text, /Extra/);
  assert.match((await say(p, '.buybackmark bogus')).text, /Unknown “bogus”/);
});

test('narration is per-command (titles differ) and clean doors unchanged', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  ensureJ(u).stones = 100000; ensureNovel(u);
  const a = await say(p, '.forgerymark info');
  const b = await say(p, '.buybackmark info');
  assert.notEqual(a.text, b.text);
  assert.match(a.text, /FORGERY-AUCTION/); assert.match(b.text, /BUYBACK/);
  assert.match((await say(p, '.forgerymark compound')).text, /COMPOUNDING|skim pool/);
  assert.match((await say(p, '.buybackmark auction open')).text, /AUCTION OPEN|No .*pool|empty/i);
});
