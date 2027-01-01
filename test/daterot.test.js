import test from 'node:test';
import assert from 'node:assert/strict';
import { dateSamples, enrichReply } from '../src/replyquality.js';
import { tableSeason } from '../src/xmdgaps.js';
import { pickStatusEmoji } from '../src/statusauto.js';
import { Peace } from '../src/engine.js';

test('date samples derive from WAT today, never a frozen year', () => {
  // 2027-01-01 23:30Z is already Jan 2 (Saturday) in WAT.
  assert.deepEqual(dateSamples(new Date('2027-01-01T23:30:00Z')),
    { year: '2027', season: 'winter', day: 'saturday' });
  assert.deepEqual(dateSamples(new Date('2028-07-15T12:00:00Z')),
    { year: '2028', season: 'summer', day: 'saturday' });
  assert.equal(dateSamples(new Date('2030-10-01T00:00:00Z')).season, 'fall');
  assert.equal(dateSamples(new Date('2030-04-01T00:00:00Z')).season, 'spring');
});

test('usage Try examples suggest the current year/season, not 2026', async () => {
  const p = new Peace({ rng: () => 0.5 });
  const r = await p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
    chat: 'g@g.us', isGroup: true, text: '.seasonal bogus' });
  const { year, season } = dateSamples();
  assert.match(r.text, new RegExp(`Try: \\.seasonal ${year} ${season}`));
  assert.doesNotMatch(r.text, /2026/);
  const meta = { category: 'anime', desc: 'x', usage: '.schedule [monday|tuesday]' };
  const e = enrichReply({ text: 'Usage: .schedule [monday|tuesday]', buttons: [] },
    { cmd: 'schedule', meta });
  assert.match(e.text, new RegExp(`Try: \\.schedule ${dateSamples().day}`));
});

test('football table season rolls Aug-Jul; new-year react is year-agnostic', () => {
  assert.equal(tableSeason(new Date('2027-01-15T12:00:00Z')), '2026-2027');
  assert.equal(tableSeason(new Date('2027-07-31T23:30:00Z')), '2027-2028'); // Aug 1 WAT
  assert.equal(tableSeason(new Date('2027-08-01T12:00:00Z')), '2027-2028');
  assert.equal(tableSeason(new Date('2031-03-01T12:00:00Z')), '2030-2031');
  const msg = t => ({ message: { conversation: t } });
  assert.equal(pickStatusEmoji({ msg: msg('Happy 2028 everyone!') }), '🎆');
  assert.equal(pickStatusEmoji({ msg: msg('Happy 2035!') }), '🎆');
});
