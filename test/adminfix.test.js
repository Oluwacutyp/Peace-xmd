// Live 2026-12-31: bot IS group creator/sole admin, yet gcsettings
// antilink tap replied "Make Peace-xmd an admin first" and typed
// ".antilink on" got silence. Root family: WhatsApp LID addressing —
// participant rows carry LID id + phoneNumber (or phone id + lid),
// while adapter compared exact phone JID only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { participantAdmin, participantIds, samePerson } from '../src/identity.js';

const BOT_PHONE = '2348083508163@s.whatsapp.net';
const BOT_LID = '98765432109876@lid';
const OWNER_PHONE = '2348065574087@s.whatsapp.net';
const OWNER_LID = '12345678901234@lid';

test('bot admin recognised when participant row is LID-addressed', () => {
  // Real Baileys LID-group shape: id = LID, phoneNumber = phone JID.
  const parts = [
    { id: BOT_LID, phoneNumber: BOT_PHONE, admin: 'superadmin' },
    { id: OWNER_PHONE, lid: OWNER_LID },
  ];
  assert.equal(participantAdmin(parts, [BOT_PHONE, BOT_LID]), true);
  assert.equal(participantAdmin(parts, [BOT_PHONE]), true, 'phone alone must match phoneNumber field');
  assert.equal(participantAdmin(parts, [BOT_LID]), true);
  assert.equal(participantAdmin(parts, [OWNER_PHONE, OWNER_LID]), false);
});

test('sender admin recognised phone<->LID both directions, device suffixes stripped', () => {
  const parts = [
    { id: OWNER_LID, phoneNumber: OWNER_PHONE, admin: 'admin' },
    { id: BOT_PHONE, lid: BOT_LID, admin: 'superadmin' },
  ];
  assert.equal(participantAdmin(parts, [OWNER_PHONE]), true);
  assert.equal(participantAdmin(parts, [OWNER_LID]), true);
  assert.equal(participantAdmin(parts, ['2348065574087:12@s.whatsapp.net']), true);
  assert.equal(participantAdmin(parts, [BOT_LID]), true);
  assert.equal(participantAdmin(parts, ['999@s.whatsapp.net']), false);
  assert.equal(participantAdmin([], [BOT_PHONE]), false);
  assert.equal(participantAdmin(null, [BOT_PHONE]), false);
});

test('participantIds / samePerson cover id+lid+phoneNumber variants', () => {
  const p = { id: BOT_LID, phoneNumber: BOT_PHONE, lid: BOT_LID };
  const ids = participantIds(p);
  assert.ok(ids.includes(BOT_LID) && ids.includes(BOT_PHONE));
  assert.equal(samePerson(p, BOT_PHONE), true);
  assert.equal(samePerson(p, '2348083508163:2@s.whatsapp.net'), true);
  assert.equal(samePerson(p, OWNER_PHONE), false);
});

const make = () => new Peace({ owner: OWNER_PHONE, rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: OWNER_PHONE, name: 'Peace',
  chat: '120363430641940620@g.us', text, isGroup: true, isAdmin: false,
  botAdmin: true, ...extra });

test('.antilink on replies (legacy on = warn), never silent', async () => {
  const p = make();
  const r = await say(p, '.antilink on');
  assert.ok(r?.text, 'reply must exist');
  assert.match(r.text, /warn/i);
  const off = await say(p, '.antilink off');
  assert.match(off.text, /off/i);
});

test('gcsettings antilink button: action label + real command payload, all toggles executable', async () => {
  const p = make();
  for (const page of [1, 2, 3]) {
    const r = await say(p, `.gcsettings ${page}`);
    assert.ok(r.buttons?.length, `page ${page} buttons`);
    for (const b of r.buttons) {
      const id = typeof b === 'string' ? b : b.id;
      assert.match(id, /^\.\w+( \S+)?$/, `button payload not a command: ${JSON.stringify(b)}`);
    }
    if (page === 1) {
      const al = r.buttons.find(b => (b.id || b) === '.antilink' || /antilink/.test(b.label || ''));
      assert.ok(al, 'antilink button present page 1');
      assert.doesNotMatch(al.label, /antilink: off/i, 'label must show action, not bare state');
      assert.match(al.label, /antilink/i);
    }
  }
});

test('handler throw on a dot command replies gracefully, never silence', async () => {
  const p = make();
  // Force a throw inside handle via a poisoned db getter path: banned
  // list that throws on includes() is adapter-unrealistic; instead
  // stub user() to throw — any internal throw must still answer.
  p.user = () => { throw new Error('boom-internal'); };
  const r = await say(p, '.wallet');
  assert.ok(r?.text, 'error reply must exist');
  assert.doesNotMatch(r.text, /boom-internal/, 'no internal error leaked');
});
