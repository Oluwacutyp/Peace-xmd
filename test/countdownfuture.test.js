import test from 'node:test';
import assert from 'node:assert/strict';
import { countdownExamples, INVENT_COMMANDS } from '../src/invent.js';

const run = arg => {
  const db = {};
  const ctx = { arg, args: arg.split(/\s+/).filter(Boolean),
    chat: 'g@g.us', from: '1@s.whatsapp.net', peace: { db } };
  return { r: INVENT_COMMANDS.find(x => x.name === 'countdown').run(ctx), db };
};
const parseEx = ex => {
  const m = ex.match(/\.countdown (\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}))?/);
  return Date.parse(`${m[1]}T${m[2] || '23:59:59'}+01:00`);
};

test('countdown examples are always future, any day of any year', () => {
  for (const iso of ['2027-01-01T23:08:00Z', '2027-12-31T22:58:00Z',
      '2027-12-31T23:30:00Z', '2028-02-29T12:00:00Z', '2031-06-15T00:00:00Z']) {
    const now = Date.parse(iso);
    const ex = countdownExamples(now);
    assert.ok(parseEx(ex.soon) > now, `${iso} soon ${ex.soon}`);
    assert.ok(parseEx(ex.cross) > now, `${iso} cross ${ex.cross}`);
    assert.match(ex.cross, /-12-31 23:59 Crossover$/);
  }
});

test('help and refusal replies suggest only future dates', () => {
  for (const arg of ['', 'list', 'junk', '2020-01-01 Past']) {
    const { r } = run(arg);
    const dates = [...r.text.matchAll(/\.countdown (\d{4}-\d{2}-\d{2})/g)];
    assert.ok(dates.length >= 1, arg);
    for (const d of dates)
      assert.ok(Date.parse(`${d[1]}T23:59:59+01:00`) > Date.now(),
        `${arg} -> ${d[1]}`);
  }
});

test('date-only countdown means end of day WAT, past still refused', () => {
  const watToday = new Date(Date.now() + 3600e3).toISOString().slice(0, 10);
  const { r, db } = run(`${watToday} Tonight`);
  assert.match(r.text, /Tonight/);
  assert.match(r.text, /23:59:59 WAT/);
  assert.equal(db.invent.countdowns['g@g.us'].length, 1);
  const past = run('2020-01-01 Past');
  assert.match(past.r.text, /already passed/);
  assert.equal(past.db.invent.countdowns['g@g.us'].length, 0);
  const bad = run('2027-02-31 Roll');
  assert.match(bad.r.text, /does not exist/);
});
