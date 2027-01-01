import test from 'node:test';
import assert from 'node:assert/strict';
import { parseGhostPoll, dueInvent, ghostCloseCard, requeueGhost, store } from '../src/invent.js';

test('ghostpoll parse clamps duration', () => {
  const p = parseGhostPoll('Best? | A | B --for 1s');
  assert.equal(p.forMs, 30000);
  assert.equal(parseGhostPoll('Only? | A').error.includes('Ghost poll'), true);
});
test('closing card only claims deletion when delete succeeded', () => {
  const g = { question: 'Best?', options: ['A', 'B'] };
  assert.match(ghostCloseCard(g, true), /deleted itself as promised/);
  assert.doesNotMatch(ghostCloseCard(g, false), /deleted itself as promised/);
  assert.match(ghostCloseCard(g, false), /couldn't delete|may still be visible/);
});
test('failed delete requeues bounded, then gives up', () => {
  const db = {}; const st = store(db);
  st.ghosts.push({ id: 'g1', chat: 'c@g.us', question: 'Q', options: ['A','B'], at: 0, done: false, msgId: 'M1' });
  assert.equal(dueInvent(db, 1000).length, 1);
  assert.equal(requeueGhost(db, 'g1', 1000), true);
  assert.equal(st.ghosts[0].done, false);
  assert.ok(st.ghosts[0].at > 1000);
  st.ghosts[0].done = true;
  assert.equal(requeueGhost(db, 'g1', 2000), true);
  st.ghosts[0].done = true;
  assert.equal(requeueGhost(db, 'g1', 3000), true);
  st.ghosts[0].done = true;
  assert.equal(requeueGhost(db, 'g1', 4000), false);
});
import { tallyGhostVotes, recordGhostVote } from '../src/invent.js';
test('ghost tally latest-per-voter, retraction, aggregate only', () => {
  const t = tallyGhostVotes(['A','B'], [
    { voter:'1@s', selected:[0], ts:1 }, { voter:'1@s', selected:[1], ts:2 },
    { voter:'2@s', selected:[1], ts:1 }, { voter:'3@s', selected:[], ts:1 },
    { voter:'4@s', selected:[9], ts:1 }]);
  assert.equal(t.voters, 2); assert.deepEqual(t.rows.map(r=>r.count), [0,2]);
  assert.deepEqual(t.winners, ['B']);
  assert.equal(JSON.stringify(t).includes('@s'), false);
  assert.equal(tallyGhostVotes(['A'], null), null);
  assert.equal(tallyGhostVotes([], []).error, 'ghost_tally_no_options');
});
test('recordGhostVote persists by msgId and closing card tallies honestly', () => {
  const db = {}; const st = store(db);
  st.ghosts.push({ id:'g9', chat:'c@g.us', question:'Best?', options:['A','B'], at:0, done:false, msgId:'M9' });
  assert.equal(recordGhostVote(db, 'M9', '1@s', ['A'], 1000), true);
  assert.equal(recordGhostVote(db, 'M9', '2@s', ['A'], 1000), true);
  assert.equal(recordGhostVote(db, 'NOPE', '3@s', ['B'], 1000), false);
  const card = ghostCloseCard(st.ghosts[0], true);
  assert.match(card, /A — 2 \(100%\)/); assert.match(card, /Winner: A/);
  assert.equal(card.includes('@s'), false);
  const bare = ghostCloseCard({ question:'Q', options:['A','B'] }, false);
  assert.match(bare, /tally unavailable/i);
  assert.doesNotMatch(bare, /Winner:/);
});
