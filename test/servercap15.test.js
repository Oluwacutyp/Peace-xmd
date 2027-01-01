import test from 'node:test';
import assert from 'node:assert/strict';
import { journalBegin, journalComplete, journalInterrupted,
  journalDigest, journalIsDone, JOURNAL_PENDING_MAX,
  JOURNAL_DONE_MAX } from '../src/journal.js';
import { pulseConsequences, pulseTick } from '../src/pulse.js';

// Server-capacity15: persisted journal/pulse state is untrusted.
// A corrupt container/row must never crash restart recovery or
// the 15s heartbeat, and pre-existing oversized rings must be
// trimmed on touch (lowmem), legit rows kept.

test('journal: corrupt containers/rows sanitized, rings bounded', () => {
  const db = { journal: 'junk' };
  assert.equal(journalBegin(db, { key: 'k1', chat: 'c@g.us',
    from: 'u@s.whatsapp.net', text: '.wallet', kind: 'economy' })
    .duplicate, false);
  journalComplete(db, 'k1');
  assert.equal(journalIsDone(db, 'k1'), true);
  assert.equal(journalBegin(db, { key: 'k1', text: '.wallet' })
    .duplicate, true, 'done key still dedupes');

  const db2 = { journal: {
    pending: [null, 'x', { key: 123 }, { key: 'keep', text: 42,
      chat: {}, from: [], kind: 'weird', at: 'x' },
      { key: 'keep2', text: '.menu', kind: 'safe', at: 5 }],
    done: [null, { key: 'd1' }, { nope: 1 }] } };
  const interrupted = journalInterrupted(db2);
  assert.deepEqual(interrupted.map(e => e.key), ['keep', 'keep2']);
  assert.equal(typeof interrupted[0].text, 'string');
  assert.equal(interrupted[0].kind, 'safe', 'unknown kind -> safe');
  assert.match(journalDigest(interrupted, [interrupted[1]]),
    /back online/);
  assert.equal(journalIsDone(db2, 'd1'), true);

  // Oversized pre-existing rings trim on touch, newest kept.
  const big = { journal: {
    pending: Array.from({ length: 5000 }, (_, i) =>
      ({ key: 'p' + i, text: '.ping', kind: 'safe', at: i })),
    done: Array.from({ length: 5000 }, (_, i) =>
      ({ key: 'd' + i, at: i })) } };
  journalBegin(big, { key: 'new', text: '.ping' });
  assert.ok(big.journal.pending.length <= JOURNAL_PENDING_MAX);
  assert.equal(big.journal.pending.at(-1).key, 'new');
  journalComplete(big, 'new', 'economy');
  assert.ok(big.journal.done.length <= JOURNAL_DONE_MAX);
  assert.equal(big.journal.done.at(-1).key, 'new');

  // Junk entry / unbounded identity strings never persist raw.
  const db3 = {};
  journalBegin(db3, null);
  journalBegin(db3, { key: 'k', chat: 'x'.repeat(100000),
    from: 'y'.repeat(100000), text: '.ping' });
  const row = db3.journal.pending.find(p => p.key === 'k');
  assert.ok(row.chat.length <= 128 && row.from.length <= 128);
  assert.equal(journalDigest(null), null);
  assert.match(journalDigest([{ kind: 'economy' }]), /NOT replayed/);
});

test('pulse: corrupt fx/pulse/games state never kills heartbeat', async () => {
  const db = { pulseFx: 'junk', gangs: { a: null, b: 'x',
      c: { turrets: 'lots', heat: 'hot' } },
    roadClosures: 'junk', settings: {} };
  const fx = pulseConsequences(db, 'arena', Date.now());
  assert.ok(Array.isArray(fx.queue) && Array.isArray(fx.applied));

  const db2 = { pulseFx: { queue: [null, { id: 'q' }],
      applied: [null, 'x', { id: 'a' }] }, settings: {} };
  const fx2 = pulseConsequences(db2, 'arena', Date.now());
  assert.ok(fx2.applied.every(e => e && typeof e.id === 'string'));

  const sent = [];
  const peace = { db: {
      pulse: 'junk', groups: {}, games: {
        'g1@g.us': { trivia: { at: 1, a: 0 } },
        'g2@g.us': { scramble: { at: 1, durationMs: 1 } },
        'g3@g.us': 'junk',
        'g4@g.us': { hotpotato: { state: 'live', expiresAt: 1 } } },
      math: { 'g1@g.us': 'junk', 'g2@g.us': { at: 1 } },
      settings: {} },
    withScope: async (scope, fn) => fn() };
  const p = await pulseTick(peace, async (c, t) => sent.push(t),
    Date.now());
  assert.equal(p.ticks, 1);
  assert.ok(Array.isArray(p.rssTrend) && p.rssTrend.length <= 48);

  const peace2 = { db: { pulse: { ticks: 'x', rssTrend: [null],
      realms: 'junk' }, groups: {}, games: {}, math: {},
      settings: {} },
    withScope: async (scope, fn) => fn() };
  const p2 = await pulseTick(peace2, async () => {}, Date.now());
  assert.equal(p2.ticks, 1);
  assert.ok(p2.rssTrend.every(r => r && Number.isFinite(r.at)));
});
