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
