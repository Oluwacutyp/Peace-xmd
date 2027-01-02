import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { layeredAssetSvg, layerCacheStats } from '../src/auditrest.js';
import { sendLivePhoto } from '../src/livephoto.js';

const mk = () => { const p = new Peace({ rng: () => 0.1,
  owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text) => p.handle({ from: 'u@s.whatsapp.net',
  name: 'Peace', chat: 'g@g.us', text, isGroup: true });

test('galaxy wallet delta lands in ledger + event log', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net');
  const before = (p.db.ledger || []).length;
  await say(p, '.profession merchant');
  await say(p, '.profession work');
  const entries = (p.db.ledger || []).slice(before);
  // profession work may or may not pay at lv1; cultivate is free of
  // wallet delta — use a guaranteed spend: skills training cost.
  const r = await say(p, '.skills train breath');
  const all = (p.db.ledger || []).filter(e =>
    e.kind === 'galaxy-earn' || e.kind === 'galaxy-spend');
  assert.ok(all.length >= 1, JSON.stringify(entries));
  for (const e of all) {
    assert.equal(e.legs.reduce((a, l) => a + l.delta, 0), 0);
  }
  assert.ok((p.db.eventLog || []).some(e =>
    e.type.startsWith('galaxy.') && e.worldId === 'arena'));
});
test('layered asset SVG deterministic + cache bounded', () => {
  const u = { name: 'Peace', title: 'Boss',
    carInstances: [{ catalogId: 'g-wagon', condition: 80,
      visualSeed: 42, instanceId: 'car-1' }] };
  const a = layeredAssetSvg(u, 'arena');
  assert.match(a, /<svg/); assert.match(a, /g-wagon/);
  assert.equal(a, layeredAssetSvg(u, 'arena'));
  assert.notEqual(a, layeredAssetSvg({ ...u, title: 'Other' }, 'arena'));
  assert.ok(layerCacheStats().size <= layerCacheStats().cap);
});
test('helper sends ride injected outbox callback', async () => {
  const sent = [];
  await sendLivePhoto({ sock: { sendMessage: async () => {
      throw new Error('direct sock must not be used'); } },
    send: async (chat, msg) => { sent.push([chat, Object.keys(msg)]); },
    chat: 'g@g.us', stillBuf: Buffer.from('x'), clipBuf: Buffer.from('y') });
  assert.equal(sent.length, 2);
});
