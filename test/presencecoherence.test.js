import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';

const ids = r => (r.buttons || []).map(b => b.id);
const mk = (from = 'owner@s.whatsapp.net') => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5 });
  const say = (text, chat = 'g@g.us', group = true) =>
    p.handle({ from, name: 'Ada', chat, text, isGroup: group });
  return { p, say };
};

test('mode/anticall: status door real, no bogus on/off, extra words change nothing', async () => {
  const { p, say } = mk();
  let r = await say('.mode');
  assert.match(r.text, /public/); assert.ok(!ids(r).includes('.mode on'));
  assert.ok(!ids(r).includes('.mode off')); assert.ok(!ids(r).includes('.mode status'));
  r = await say('.mode self');
  assert.equal(p.db.settings.mode, 'self');
  assert.ok(ids(r).includes('.mode public')); assert.ok(!ids(r).includes('.mode self'));
  r = await say('.mode public extra');
  assert.equal(p.db.settings.mode, 'self', 'extra words must not switch mode');
  assert.match(r.text, /nothing changed/);
  r = await say('.anticall status');
  assert.match(r.text, /off/); assert.ok(!ids(r).includes('.anticall status'));
  r = await say('.anticall on');
  assert.equal(p.db.settings.anticall, true);
  assert.ok(ids(r).includes('.anticall off')); assert.ok(!ids(r).includes('.anticall on'));
  r = await say('.anticall off extra');
  assert.equal(p.db.settings.anticall, true, 'extra words must not switch anticall');
});

test('presence: persisted last-set state, status door, all four states offered', async () => {
  const { p, say } = mk();
  let r = await say('.presence');
  assert.match(r.text, /not been set/); assert.ok(!r.action);
  for (const s of ['online', 'typing', 'recording', 'unavailable'])
    assert.ok(ids(r).includes(`.presence ${s}`), s);
  r = await say('.presence typing');
  assert.deepEqual(r.action, { type: 'presence', value: 'typing', prev: null });
  assert.equal(p.db.settings.presence.value, 'typing');
  assert.ok(!ids(r).includes('.presence typing'));
  r = await say('.presence status');
  assert.match(r.text, /typing/); assert.ok(!r.action, 'status sends nothing');
  assert.ok(!ids(r).includes('.presence status'));
  r = await say('.presence online extra');
  assert.ok(!r.action); assert.equal(p.db.settings.presence.value, 'typing');
  r = await say('.presence bogus');
  assert.ok(!r.action); assert.match(r.text, /nothing changed/);
});

test('pills: only owner names the owner card', async () => {
  const owner = mk();
  let r = await owner.say('.pills Ada Lovelace');
  assert.equal(r.action.name, 'Ada Lovelace');
  const user = mk('user@s.whatsapp.net');
  r = await user.say('.pills Bank Support');
  assert.equal(r.action.type, 'bizcard');
  assert.equal(r.action.name, undefined, 'member must not name owner number card');
  assert.match(r.text, /owner-only/);
  r = await user.say('.pills');
  assert.equal(r.action.name, undefined); assert.doesNotMatch(r.text, /owner-only/);
});

test('worldpulse: state doors, quiet validation/clear, non-admin buttons refuse nothing', async () => {
  const { p, say } = mk();
  let r = await say('.worldpulse');
  assert.ok(ids(r).includes('.worldpulse on'));
  assert.ok(!ids(r).includes('.worldpulse off'), 'OFF must not offer off');
  assert.ok(!ids(r).includes('.worldpulse status'), 'bare is status');
  r = await say('.worldpulse quiet 99-99');
  assert.equal(p.db.groups['g@g.us'].pulseQuiet, undefined, '99 must not wrap to 3');
  r = await say('.worldpulse quiet 3-3');
  assert.equal(p.db.groups['g@g.us'].pulseQuiet, undefined, 'equal hours never quiet');
  r = await say('.worldpulse on extra');
  assert.ok(!p.db.groups['g@g.us'].worldPulse, 'extra words must not switch pulse');
  await say('.worldpulse on');
  r = await say('.worldpulse quiet 23-6');
  assert.deepEqual(p.db.groups['g@g.us'].pulseQuiet, [23, 6]);
  assert.ok(ids(r).includes('.worldpulse quiet off'));
  assert.ok(!ids(r).includes('.worldpulse on'));
  r = await say('.worldpulse quiet off');
  assert.equal(p.db.groups['g@g.us'].pulseQuiet, undefined);
  r = await say('.worldpulse bogus');
  assert.ok(!ids(r).some(id => /federation|fban/.test(id)), ids(r).join());
  assert.ok(ids(r).every(id => id.startsWith('.worldpulse')), ids(r).join());

  const user = mk('user@s.whatsapp.net');
  r = await user.say('.worldpulse');
  assert.ok(!ids(r).some(id => /worldpulse (on|off|quiet)/.test(id)),
    'non-admin status must not offer admin doors: ' + ids(r));
  r = await user.say('.worldpulse on');
  assert.ok(ids(r).includes('.worldpulse status'));
  assert.ok(!ids(r).some(id => /worldpulse (on|off|quiet)/.test(id)), ids(r).join());
});

test('nextactions: no static both-toggle filler for these doors', () => {
  const na = fs.readFileSync(new URL('../src/nextactions.js', import.meta.url), 'utf8');
  assert.ok(!na.includes("worldpulse:['.worldpulse on'"), 'static worldpulse moves gone');
  assert.ok(!/\|worldpulse\|mode\|anticall/.test(na), 'toggle filler excludes state doors');
  assert.ok(na.includes('anti(?!call$)'), 'anticall excluded from anti* toggle filler');
});
