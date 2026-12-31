import test from 'node:test';
import assert from 'node:assert/strict';
import { jidOf, tagOf, normalizeParticipants, installProcessGuards } from '../src/identity.js';

// Live crash 2026-12-31: group-participants.update from offline queue
// delivered participant OBJECTS {id/lid/phoneNumber}, handler did
// p.split('@') -> TypeError -> process died, bot down.
test('object-shaped participants normalize to canonical JID strings', () => {
  const parts = normalizeParticipants([
    { id: '123456@lid', phoneNumber: '2348012345678@s.whatsapp.net', admin: 'admin' },
    { id: '2348098765432:4@s.whatsapp.net', lid: '999@lid' },
    '2348055555555@s.whatsapp.net',
    null, undefined, {}, 42,
  ]);
  assert.deepEqual(parts, [
    '2348012345678@s.whatsapp.net',
    '2348098765432@s.whatsapp.net',
    '2348055555555@s.whatsapp.net',
  ]);
  for (const p of parts) assert.equal(typeof p.split('@')[0], 'string');
});

test('jidOf/tagOf never throw on objects or junk', () => {
  assert.equal(jidOf({ id: '1@lid', phoneNumber: '234801@s.whatsapp.net' }), '234801@s.whatsapp.net');
  assert.equal(jidOf('234802:3@s.whatsapp.net'), '234802@s.whatsapp.net');
  assert.equal(jidOf(null), '');
  assert.equal(jidOf({}), '');
  assert.equal(tagOf({ phoneNumber: '234801@s.whatsapp.net' }), '@234801');
  assert.equal(tagOf(undefined), '@unknown');
});

test('process guards log and continue, installed once', () => {
  const handlers = {};
  const fake = { on: (ev, fn) => { (handlers[ev] ||= []).push(fn); } };
  const logs = [];
  assert.equal(installProcessGuards(fake, m => logs.push(m)), true);
  assert.equal(installProcessGuards(fake, m => logs.push(m)), false);
  handlers.unhandledRejection[0](new TypeError("p.split is not a function"));
  handlers.uncaughtException[0](new Error('boom'));
  assert.equal(logs.length, 2);
  assert.match(logs[0], /unhandledRejection/);
  assert.match(logs[1], /uncaughtException/);
});
