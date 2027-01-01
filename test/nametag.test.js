import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { resolveByName, fixLidMentions } from '../src/nametag.js';

const say = (p, text, extra = {}) => p.handle({
  from: '2348000000001@s.whatsapp.net', name: 'Ada',
  chat: '2348000000001@s.whatsapp.net', isGroup: false, text, ...extra });

test('nametag: resolveByName exact, prefix, ambiguous, numeric', () => {
  const users = {
    '1@s.whatsapp.net': { name: 'Stephanie Devon' },
    '2@s.whatsapp.net': { name: 'Mary Jane' },
    '3@s.whatsapp.net': { name: 'Mary Ann' },
  };
  assert.equal(resolveByName(users, 'Stephanie 500').jid, '1@s.whatsapp.net');
  assert.equal(resolveByName(users, 'steph').jid, '1@s.whatsapp.net');
  assert.equal(resolveByName(users, 'Mary Jane 500').jid, '2@s.whatsapp.net');
  assert.ok(resolveByName(users, 'Mary').ambiguous.length >= 2);
  assert.equal(resolveByName(users, '500'), null);
  assert.equal(resolveByName(users, 'Nobody'), null);
});

test('nametag: .give and .profile resolve by name, no JID pasted', () => {
  const p = new Peace({ rng: () => 0.5 });
  say(p, '.wallet');
  p.user('2348000000002@s.whatsapp.net', 'Stephanie');
  const before = p.db.users['2348000000002@s.whatsapp.net'].wallet;
  const r = say(p, '.give Stephanie 5000');
  assert.match(r.text, /Stephanie/);
  assert.equal(p.db.users['2348000000002@s.whatsapp.net'].wallet, before + 5000);
  const prof = say(p, '.profile Stephanie');
  assert.match(prof.text, /Stephanie/);
  assert.doesNotMatch(prof.text, /Unknown target/);
});

test('nametag: ambiguous name fires no action, answers with names', () => {
  const p = new Peace({ rng: () => 0.5 });
  say(p, '.wallet');
  p.user('2348000000003@s.whatsapp.net', 'Mary Jane');
  p.user('2348000000004@s.whatsapp.net', 'Mary Ann');
  const w = p.db.users['2348000000001@s.whatsapp.net'].wallet;
  const r = say(p, '.give Mary 5000');
  assert.match(r.text, /more than one person/);
  assert.match(r.text, /Mary Jane/);
  assert.doesNotMatch(r.text, /@\d{7,}/);
  assert.equal(p.db.users['2348000000001@s.whatsapp.net'].wallet, w);
});

test('nametag: non-target commands keep free-text args untouched', () => {
  const p = new Peace({ rng: () => 0.5 });
  say(p, '.wallet');
  p.user('2348000000002@s.whatsapp.net', 'Stephanie');
  const r = say(p, '.deposit 5000');
  assert.match(r.text, /Bank:/);
});

test('nametag: LID tag corrected, phone tag kept', () => {
  const users = { '12345678901234@lid': { name: 'Lid Person' },
    '2348000000009@s.whatsapp.net': { name: 'Phone Person' } };
  const r = fixLidMentions({ mentions: [
    '12345678901234@s.whatsapp.net', '2348000000009@s.whatsapp.net'] }, users);
  assert.deepEqual(r.mentions,
    ['12345678901234@lid', '2348000000009@s.whatsapp.net']);
});
