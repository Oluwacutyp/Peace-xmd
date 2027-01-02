import test from 'node:test'; import assert from 'node:assert';
import { recordEvent, ledgerSummary, cleanEvents } from '../src/smdpack.js';
import { emitEvent, onEvent, eventsFor } from '../src/auditnext.js';
import { scopeAls } from '../src/scopeals.js';

test('dedupe is per-world: same msgId in another realm still records', () => {
  const db = { eventLog: [] };
  db._worldId = 'group:a@g.us';
  assert.equal(recordEvent(db, { type: 'daily.claimed', from: 'u@s', amount: 5, msgId: 'm1' }).recorded, true);
  assert.equal(recordEvent(db, { type: 'daily.claimed', from: 'u@s', amount: 5, msgId: 'm1' }).recorded, false);
  db._worldId = 'group:b@g.us';
  assert.equal(recordEvent(db, { type: 'daily.claimed', from: 'u@s', amount: 7, msgId: 'm1' }).recorded, true);
  assert.equal(ledgerSummary(db, 'u@s', 'group:a@g.us').in, 5);
  assert.equal(ledgerSummary(db, 'u@s', 'group:b@g.us').in, 7);
});

test('async interleave stamps the scope the action ran in, not the last writer', async () => {
  const db = { eventLog: [] };
  const tick = () => new Promise(r => setImmediate(r));
  const run = (scope, amt) => scopeAls.run(scope, async () => {
    db._worldId = scope; await tick(); await tick();
    return recordEvent(db, { type: 'work.done', from: 'u@s', amount: amt });
  });
  await Promise.all([run('group:a@g.us', 10), run('group:b@g.us', 20)]);
  assert.equal(ledgerSummary(db, 'u@s', 'group:a@g.us').in, 10);
  assert.equal(ledgerSummary(db, 'u@s', 'group:b@g.us').in, 20);
  // ledger default world also follows the running scope
  assert.equal(scopeAls.run('group:a@g.us', () => ledgerSummary(db, 'u@s').in), 10);
});

test('typed events land in canonical shape and survive cleanEvents + ledger', () => {
  const db = { eventLog: [] };
  let seen = 0; const off = onEvent('economy.earn', () => { seen++; return 'fx'; });
  const r = emitEvent(db, { type: 'economy.earn', worldId: 'group:a@g.us', actor: 'u@s', group: 'a@g.us', amount: 42, correlationId: 'c1' });
  assert.equal(r.ok, true); assert.equal(seen, 1);
  const dup = emitEvent(db, { type: 'economy.earn', worldId: 'group:a@g.us', actor: 'u@s', amount: 42, correlationId: 'c1' });
  assert.equal(dup.duplicate, true); assert.equal(seen, 1);
  recordEvent(db, { type: 'daily.claimed', from: 'u@s', amount: 1 });
  const rows = cleanEvents(db);
  const ev = rows.find(e => e.type === 'economy.earn');
  assert.equal(ev.from, 'u@s'); assert.equal(ev.actorId, 'u@s');
  assert.equal(ev.characterId, 'u@s'); assert.equal(ev.groupId, 'a@g.us');
  assert.equal(ev.realmId, 'group:a@g.us'); assert.equal(ev.amount, 42);
  assert.equal(ledgerSummary(db, 'u@s', 'group:a@g.us').in, 42);
  assert.equal(eventsFor(db, 'group:a@g.us').length >= 1, true);
  off();
});

test('cleanEvents scrubs junk identity fields, keeps real ones', () => {
  const db = { eventLog: [{ at: Date.now(), type: 'work.done', from: 'u@s', amount: 3,
    worldId: 'group:a@g.us', realmId: { evil: 1 }, actorId: ['x'], characterId: 42,
    groupId: 'a@g.us', correlationId: 'x'.repeat(500) }] };
  const [e] = cleanEvents(db);
  assert.equal(e.realmId, 'group:a@g.us');
  assert.equal(e.actorId, ''); assert.equal(e.characterId, '');
  assert.equal(e.groupId, 'a@g.us'); assert.equal(e.correlationId.length, 128);
});
