import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recordEvent } from '../src/smdpack.js';
import { emitEvent, onEvent } from '../src/auditnext.js';
import { wireEventConsequences } from '../src/auditrest.js';

// Audit emit coverage: typed recordEvent sites (favor grant/
// revoke) recorded types the central mapping skipped while
// subscribers never fired; breakthrough/quest/clan.war/migration/
// automation had no emit sites at all.
test('typed recordEvent fires subscribers once, counters once', () => {
  wireEventConsequences();
  const db = { scopes: { arena: { users: {}, world: {} } }, eventLog: [] };
  const r = recordEvent(db, { type: 'favor.grant', from: 'a@s.whatsapp.net',
    detail: 'insight', worldId: 'arena' });
  assert.equal(r.recorded, true);
  assert.ok(r.consequences.length >= 1);
  assert.equal(db.eventStats.arena['favor.grant'], 1);
  assert.equal(db.highlights.filter(h => h.type === 'favor.grant').length, 1);
});

test('emitEvent does not double-fire subscribers', () => {
  wireEventConsequences();
  const db = { scopes: { arena: { users: {}, world: {} } }, eventLog: [] };
  const r = emitEvent(db, { type: 'quest.complete', worldId: 'arena',
    actor: 'a@s.whatsapp.net', detail: 'gm' });
  assert.equal(r.ok, true);
  assert.equal(db.eventStats.arena['quest.complete'], 1);
  assert.equal(db.scopes.arena.world.fx.factionTrust, 1);
});

test('untyped recordEvent still central-maps, no subscriber fire', () => {
  const db = { scopes: { arena: { users: {}, world: {} } }, eventLog: [] };
  const r = recordEvent(db, { type: 'shop.buy', from: 'a', amount: -500,
    worldId: 'arena' });
  assert.equal(r.consequences, undefined);
  assert.equal(db.eventStats.arena['market.trade'], 1);
});

test('subscriber failure contained + recorded', () => {
  const off = onEvent('clan.war', () => { throw new Error('boom'); });
  const db = { scopes: { arena: { users: {}, world: {} } }, eventLog: [] };
  const r = recordEvent(db, { type: 'clan.war', from: 'a', worldId: 'arena' });
  assert.equal(r.recorded, true);
  assert.equal(db.subscriberFailures.at(-1).error, 'boom');
  off();
});
