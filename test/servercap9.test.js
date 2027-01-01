// Servercap9: persisted reminder/schedule queues are bounded on the
// 96MB heap — count per sender + global, text length, schedule
// horizon, and corrupt persisted queues never throw in the due tick.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });

test('remind queue bounded per sender, text bounded, nothing silently kept', async () => {
  const p = make();
  let r = await say(p, '.remind 10m ' + 'x'.repeat(5000));
  assert.match(r.text, /too long|500/i);
  assert.equal((p.db.reminders || []).length, 0);
  for (let i = 0; i < 25; i++) r = await say(p, `.remind 10m hi${i}`);
  assert.match(r.text, /limit|full|max/i);
  assert.ok(p.db.reminders.length <= 20, `reminders=${p.db.reminders.length}`);
  // another sender still has their own door
  r = await say(p, '.remind 10m mine', { from: 'b@s.whatsapp.net', name: 'Bo' });
  assert.match(r.text, /Reminder in 10m/);
});

test('setschedule horizon + queue bounded', async () => {
  const p = make();
  let r = await say(p, '.setschedule 999999h later');
  assert.match(r.text, /Usage: \.setschedule|30 days|720h/i);
  assert.equal((p.db.schedules || []).length, 0);
  for (let i = 0; i < 25; i++) r = await say(p, `.setschedule 30m hi${i}`);
  assert.match(r.text, /limit|full|max/i);
  assert.ok(p.db.schedules.length <= 20, `schedules=${p.db.schedules.length}`);
  r = await say(p, '.setschedule 2h ok', { from: 'b@s.whatsapp.net', name: 'Bo' });
  assert.match(r.text, /Scheduled in 2h/);
});

test('corrupt persisted queues never throw in due tick, junk dropped', async () => {
  const p = make();
  p.db.reminders = 'junk';
  assert.deepEqual(p.dueReminders(), []);
  p.db.schedules = { nope: 1 };
  assert.deepEqual(p.dueSchedules(), []);
  const past = Date.now() - 1000, future = Date.now() + 60000;
  p.db.reminders = [null, 'x', { at: 'soon', text: 'bad' },
    { at: past, chat: 'g@g.us', from: 'a@s.whatsapp.net', text: 'due' },
    { at: future, chat: 'g@g.us', from: 'a@s.whatsapp.net', text: 'later' },
    { at: past, chat: 'g@g.us', from: 'a@s.whatsapp.net', text: 42 }];
  const due = p.dueReminders();
  assert.equal(due.length, 1);
  assert.equal(due[0].text, 'due');
  assert.equal(p.db.reminders.length, 1);
  assert.equal(p.db.reminders[0].text, 'later');
});
