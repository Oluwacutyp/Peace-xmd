// Pristine4: gate refusals keep handler-chosen exact doors
// (non-admin .worldpulse on must offer readable status, never
// on/off/quiet); .delete without a quote names it and does
// nothing, with a quote it emits deleteQuoted.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const ids = r => (r.buttons || []).map(b => b.id);
const mk = from => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5 });
  return (text, extra = {}) => p.handle({ from, name: 'Ada',
    chat: 'g@g.us', text, isGroup: true, ...extra });
};

test('gate refusal preserves exact status door, no admin doors', async () => {
  const say = mk('user@s.whatsapp.net');
  const r = await say('.worldpulse on');
  assert.ok(ids(r).includes('.worldpulse status'), ids(r).join());
  assert.ok(!ids(r).some(id => /worldpulse (on|off|quiet)/.test(id)), ids(r).join());
});

test('delete: no quote named nothing, quoted deletes', async () => {
  const say = mk('a@s.whatsapp.net');
  const admin = { isAdmin: true, botAdmin: true };
  let r = await say('.delete', admin);
  assert.match(r.text, /Reply to the message/);
  assert.notEqual(r.action?.type, 'deleteQuoted');
  r = await say('.delete', { ...admin, quotedFrom: 'b@s.whatsapp.net' });
  assert.equal(r.action?.type, 'deleteQuoted');
});
