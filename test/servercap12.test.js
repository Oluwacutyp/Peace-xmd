import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { dueInvent } from '../src/invent.js';

const dm = { from: '3@s.whatsapp.net', name: 'B', chat: '3@s.whatsapp.net',
  isGroup: false, isAdmin: false, mentions: [] };
const g = { from: '2@s.whatsapp.net', name: 'A', chat: 'g@g.us',
  isGroup: true, isAdmin: true, botAdmin: true, mentions: [] };

test('servercap12: announces bounded count/text, list bounded', async () => {
  const p = new Peace({ owner: '1@s.whatsapp.net' });
  for (let i = 0; i < 60; i++)
    await p.handle({ ...dm, text: `.announceat 30d note ${i}` });
  const pending = p.db.invent.announces.filter(a => !a.done);
  assert.ok(pending.length <= 10, `announces=${pending.length}`);
  const long = await p.handle({ ...dm,
    text: `.announceat 30d ${'x'.repeat(5000)}` });
  assert.doesNotMatch(long.text, /Scheduled in/);
  assert.match(long.text, /too long|500/i);
  assert.ok(p.db.invent.announces.every(a => a.text.length <= 500));
  const list = await p.handle({ ...dm, text: '.announceat list' });
  assert.ok(list.text.length < 4000, `list=${list.text.length}`);
  // Valid door still works in a fresh chat.
  const ok = await p.handle({ ...g, text: '.announceat 10m Game night' });
  assert.match(ok.text, /Scheduled in/);
});

test('servercap12: rsvp/rollcall bounded count/votes, card bounded', async () => {
  const p = new Peace({ owner: '1@s.whatsapp.net' });
  for (let i = 0; i < 60; i++)
    await p.handle({ ...g, text: `.rsvp Event ${i}` });
  for (let i = 0; i < 60; i++)
    await p.handle({ ...g, text: `.rollcall Roll ${i}` });
  assert.ok(Object.keys(p.db.invent.rsvps).length <= 10,
    `rsvps=${Object.keys(p.db.invent.rsvps).length}`);
  assert.ok(Object.keys(p.db.invent.rollcalls).length <= 10,
    `rollcalls=${Object.keys(p.db.invent.rollcalls).length}`);
  const evId = Object.keys(p.db.invent.rsvps)[0];
  for (let i = 0; i < 1100; i++)
    await p.handle({ ...g, from: `${5000 + i}@s.whatsapp.net`,
      text: `.rsvp vote ${evId} going` });
  assert.ok(Object.keys(p.db.invent.rsvps[evId].votes).length <= 1000);
  // Changing an existing vote at cap still works.
  const change = await p.handle({ ...g, from: '5000@s.whatsapp.net',
    text: `.rsvp vote ${evId} no` });
  assert.match(change.text, /No 1/);
  const show = await p.handle({ ...g, text: `.rsvp show ${evId}` });
  assert.ok(show.text.length < 4000, `card=${show.text.length}`);
  assert.ok((show.mentions || []).length <= 100,
    `mentions=${show.mentions?.length}`);
});

test('servercap12: corrupt invent store prunes, never internal-fails', async () => {
  const p = new Peace({ owner: '1@s.whatsapp.net' });
  p.db.invent = { announces: 'junk', ghosts: [null, { done: false, at: 0 }],
    rsvps: null, rollcalls: 'x', countdowns: { 'g@g.us': 'junk' } };
  assert.doesNotThrow(() => dueInvent(p.db));
  for (const t of ['.announceat list', '.rsvp Party', '.rollcall Hi',
    '.countdown list', '.ghostpoll Q? | A | B']) {
    const r = await p.handle({ ...g, text: t });
    assert.doesNotMatch(r.text, /failed \(internal\)/, t);
  }
  // Legacy oversize announces prune on touch, pending kept bounded.
  const p2 = new Peace({ owner: '1@s.whatsapp.net' });
  p2.db.invent = { announces: Array.from({ length: 5000 }, (_, i) => ({
      id: 'a' + i, chat: 'g@g.us', text: 'x'.repeat(5000),
      at: Date.now() + 864e5, done: false, buttons: [] })),
    ghosts: [], rsvps: {}, rollcalls: {}, countdowns: {} };
  const list = await p2.handle({ ...g, text: '.announceat list' });
  assert.doesNotMatch(list.text, /failed \(internal\)/);
  assert.ok(p2.db.invent.announces.length <= 100,
    `legacy=${p2.db.invent.announces.length}`);
  assert.ok(JSON.stringify(p2.db.invent).length < 200 * 1024);
});
