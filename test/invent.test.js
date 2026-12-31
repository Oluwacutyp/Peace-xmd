import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration, parseGhostPoll, parseAnnounceAt, dueInvent,
  rsvpCard, rollcallCard, countdownCard, INVENT_COMMANDS } from '../src/invent.js';
import { ALL_COMMANDS } from '../src/registry.js';

const ctx = (arg, over = {}) => ({ arg, args: arg.split(/\s+/).filter(Boolean),
  chat: '1@g.us', from: '2@s.whatsapp.net', isGroup: true, isAdmin: true,
  isOwner: false, mentions: [], peace: { db: { groups: {}, users: {} } }, ...over });
const run = (name, c) => INVENT_COMMANDS.find(x => x.name === name).run(c);

test('parse: durations, ghostpoll, announceat with buttons', () => {
  assert.equal(parseDuration('10m'), 600000);
  assert.equal(parseDuration('2h'), 7200000);
  assert.equal(parseDuration('junk'), null);
  const g = parseGhostPoll('Best? | Jollof | Suya --for 10m');
  assert.equal(g.question, 'Best?'); assert.deepEqual(g.options, ['Jollof', 'Suya']);
  assert.equal(g.forMs, 600000);
  assert.ok(parseGhostPoll('Only? | One').error);
  const a = parseAnnounceAt('10m Game night | Join game:.season | Menu:.menu');
  assert.equal(a.text, 'Game night'); assert.equal(a.forMs, 600000);
  assert.deepEqual(a.buttons, [{ label: 'Join game', id: '.season' },
    { label: 'Menu', id: '.menu' }]);
  assert.ok(parseAnnounceAt('soon hi').error);
});

test('rsvp + rollcall state machines: vote, change mind, tally, close', () => {
  const c = ctx('Game night Friday');
  const card = run('rsvp', c);
  assert.match(card.text, /Game night Friday/);
  assert.ok(card.buttons.some(b => /Going/.test(b.text || b.label || '')));
  const id = card.text.match(/rsvp vote (\w+)/)[1];
  run('rsvp', ctx(`vote ${id} going`, { peace: c.peace }));
  run('rsvp', ctx(`vote ${id} maybe`, { peace: c.peace, from: '3@s.whatsapp.net' }));
  const changed = run('rsvp', ctx(`vote ${id} no`, { peace: c.peace }));
  assert.match(changed.text, /Going 0.*Maybe 1.*No 1/);
  const closed = run('rsvp', ctx(`close ${id}`, { peace: c.peace }));
  assert.match(closed.text, /closed/i);
  assert.match(run('rsvp', ctx(`vote ${id} going`, { peace: c.peace })).text, /closed/i);

  const rc = run('rollcall', ctx('Morning check', { peace: c.peace }));
  const rid = rc.text.match(/rollcall here (\w+)/)[1];
  run('rollcall', ctx(`here ${rid}`, { peace: c.peace }));
  const again = run('rollcall', ctx(`here ${rid}`, { peace: c.peace }));
  assert.match(again.text, /already/i);
  assert.match(rollcallCard({ id: rid, title: 'x', here: { a: 1 }, closed: false }), /1 checked in/);
  assert.match(rsvpCard({ id: 'x', title: 't', votes: {}, closed: false }), /Going 0/);
});

test('countdown card exact remaining + saved list; dueInvent fires once', () => {
  const now = Date.parse('2026-12-31T00:00:00Z');
  const card = countdownCard({ title: 'New Year', at: now + 90061000 }, now);
  assert.match(card, /1d 1h 1m/);
  const c = ctx('2027-01-01 New Year');
  assert.match(run('countdown', c).text, /New Year/);
  assert.match(run('countdown', ctx('list', { peace: c.peace })).text, /New Year/);

  const db = { invent: { announces: [{ id: 'a1', chat: '1@g.us', text: 'hi',
      buttons: [], at: now - 1, done: false }],
    ghosts: [{ id: 'g1', chat: '1@g.us', question: 'Q?', options: ['A', 'B'],
      msgId: 'M1', at: now - 1, done: false }] } };
  const due = dueInvent(db, now);
  assert.equal(due.length, 2);
  assert.equal(dueInvent(db, now).length, 0); // fired once, never twice
});

test('registry: 5 new primaries, no collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['ghostpoll', 'announceat', 'rsvp', 'countdown', 'rollcall'])
    assert.ok(names.includes(n), n);
  assert.equal(new Set(names).size, names.length);
<<<<<<< Updated upstream
  assert.equal(names.length, 3019);
=======
  assert.equal(names.length, 3022);
>>>>>>> Stashed changes
});
