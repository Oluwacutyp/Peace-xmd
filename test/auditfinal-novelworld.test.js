import { test } from 'node:test';
import assert from 'node:assert/strict';
import { novelWorldClean, HALL_UPGRADES } from '../src/novelworld.js';
import { Peace } from '../src/engine.js';

test('novel world cleaner stamps scope, drops junk escrow', () => {
  const w = novelWorldClean({ missions: [
    { id: 1, title: 'Deliver', poster: '123@s.whatsapp.net', pay: 50000 },
    { id: 2, title: 'Junk', poster: 'banana', pay: 1e12 },
    null], lots: [], bounties: [], seq: 1 }, 'group:a@g.us');
  assert.equal(w.missions.length, 1);
  assert.equal(w.missions[0].worldId, 'group:a@g.us');
  assert.equal(w.missions[0].characterId, '123@s.whatsapp.net');
  assert.equal(HALL_UPGRADES.infirmary[0], 1000);
});
test('novel commands still run after split', async () => {
  const p = new Peace({ rng: () => 0.1, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena';
  const r = await p.handle({ from: 'u@s.whatsapp.net', name: 'Peace',
    chat: 'g@g.us', text: '.missionhall', isGroup: true });
  assert.ok(r && typeof r.text === 'string' && r.text.length > 0);
});
