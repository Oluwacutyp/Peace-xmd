import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureChan, dueChanPosts, completeChanPost,
  noteChanPostFailure, parseWhen, templateCaption } from '../src/chanauto.js';
import { parseChannelInvite } from '../src/xlicongaps.js';

const JID = '120363123456789012@newsletter';
const mk = () => new Peace({ rng: () => 0.1, owner: 'owner@s.whatsapp.net' });
const own = async (p, text, chat = 'owner@s.whatsapp.net') =>
  p.handle({ from: 'owner@s.whatsapp.net', name: 'Peace', chat, text });

test('chanauto strict subs: bogus changes nothing', async () => {
  const p = mk();
  for (const t of ['.chanauto bogus', '.chanauto on bogusjid',
    '.chanauto on', '.chanauto react bogus', '.chanauto off extra',
    '.chanauto status extra', `.chanauto ${JID} extra`]) {
    const r = await own(p, t);
    assert.equal(r.action, undefined, t);
    const c = ensureChan(p.db);
    assert.equal(c.enabled, false, t); assert.equal(c.autoReact, false, t);
    assert.equal(c.jid, '', t);
  }
  await own(p, `.chanauto on ${JID}`);
  await own(p, '.chanauto react on');
  assert.equal(ensureChan(p.db).autoReact, true);
  await own(p, '.chanauto react off');
  assert.equal(ensureChan(p.db).autoReact, false);
});

test('chanpost/stats/follow/pin bogus never acts on wrong target', async () => {
  const p = mk(); await own(p, `.chanauto on ${JID}`);
  assert.equal((await own(p, '.chanpost 123@g.us hello')).action, undefined);
  assert.equal((await own(p, '.chanstats bogus')).action, undefined);
  assert.equal((await own(p, `.chanstats ${JID} extra`)).action, undefined);
  // Bogus op must not default to follow; two ops refused.
  assert.equal((await own(p, `.chanfollow ${JID} bogus`)).action, undefined);
  assert.equal((await own(p, `.chanfollow ${JID}`)).action, undefined);
  assert.equal((await own(p, `.chanfollow follow ${JID} unfollow`)).action, undefined);
  const ok = await own(p, `.chanfollow mute ${JID}`);
  assert.equal(ok.action.op, 'mute');
  assert.match((await own(p, '.chanpin extra')).text, /no words/);
  // Manual post reserves floor, counts only on adapter success.
  const post = await own(p, '.chanpost hello galaxy');
  assert.equal(post.action.type, 'chanPost');
  assert.ok(post.action.reservedAt > 0);
  assert.equal(ensureChan(p.db).posted, 0);
});

test('parseWhen validates clock and relative bounds', () => {
  for (const bad of ['99:99', '24:00', '18:60', '+0m', '+99999d', '+721h'])
    assert.equal(parseWhen(bad, 0), null, bad);
  assert.ok(parseWhen('23:59', 0) > 0);
  assert.ok(parseWhen('+30d', 0) > 0);
});

test('chansched strict list/clear, invalid times schedule nothing', async () => {
  const p = mk(); await own(p, `.chanauto on ${JID}`);
  for (const t of ['.chansched daily 99:99 x', '.chansched +0m x',
    '.chansched list extra', '.chansched clear extra'])
    await own(p, t);
  assert.equal(ensureChan(p.db).schedules.length, 0);
  await own(p, '.chansched +2h ' + 'x'.repeat(500));
  assert.ok(ensureChan(p.db).schedules[0].topic.length <= 300);
});

test('due peek: failure keeps schedule, success consumes+counts', async () => {
  const p = mk(); await own(p, `.chanauto on ${JID}`);
  await own(p, '.chansched +2h once-topic');
  const c = ensureChan(p.db); c.schedules[0].at = Date.now() - 1000;
  const due = dueChanPosts(p.db, Date.now());
  assert.equal(due.length, 1);
  assert.equal(c.schedules.length, 1); assert.equal(c.posted, 0);
  noteChanPostFailure(p.db, Date.now());
  assert.equal(c.schedules.length, 1); // not lost
  assert.equal(dueChanPosts(p.db, Date.now()).length, 0); // paced
  c.lastPostAt = 0;
  const due2 = dueChanPosts(p.db, Date.now());
  completeChanPost(p.db, due2[0].scheduleId, Date.now());
  assert.equal(c.schedules.length, 0); assert.equal(c.posted, 1);
});

test('corrupt persisted chan state sanitized, never wrong-JID post', () => {
  const db = { chan: { enabled: true, jid: 'bogus', artIdx: -5,
    lastPostAt: 'x', posted: 'x', stats: 'x',
    schedules: [null, 'junk', { at: 'x' },
      { at: Date.now() - 1, topic: 'evil', jid: '123@g.us' }] } };
  const c = ensureChan(db);
  assert.equal(c.jid, ''); assert.equal(c.enabled, false);
  assert.equal(c.schedules.length, 0); assert.equal(c.posted, 0);
  assert.ok(c.artIdx >= 0 && c.artIdx < 3);
  assert.deepEqual(dueChanPosts(db), []);
  assert.doesNotMatch(templateCaption('🥷🏼'.repeat(400)), /\uD83E(?![\uDC00-\uDFFF])/);
});

test('channelid invite strict whole-string', async () => {
  assert.equal(parseChannelInvite('https://whatsapp.com/channel/ABCDEFGHIJ'), 'ABCDEFGHIJ');
  assert.equal(parseChannelInvite('ABCDEFGHIJ'), 'ABCDEFGHIJ');
  for (const bad of ['whatsapp.com/channel/ABC', 'see whatsapp.com/channel/ABCDEFGHIJ',
    'https://whatsapp.com/channel/ABCDEFGHIJ/extra', 'ABCDEFGHIJ extra'])
    assert.equal(parseChannelInvite(bad), null, bad);
  const p = mk();
  assert.equal((await own(p, '.channelid ABCDEFGHIJ extra')).action, undefined);
});

test('whatsapp adapter wiring: complete/fail, stats snapshot honesty', () => {
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /completeChanPost\(peace\.db, post\.scheduleId\)/);
  assert.match(wa, /noteChanPostFailure\(peace\.db\)/);
  assert.match(wa, /not a channel jid/);
  assert.match(wa, /No snapshot recorded/);
  assert.match(wa, /poll choices can/);
  assert.match(wa, /c\.lastPostAt === action\.reservedAt/);
});
