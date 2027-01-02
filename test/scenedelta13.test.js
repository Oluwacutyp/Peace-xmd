// Scene-delta-door invent/energy/readyClock: ghost-poll/countdown/
// announce clocks name the exact remaining second, jianghu energy
// refusals ride the shared gate (exact ETA + recovery doors), and
// replyquality readyClock parses d/h/m/s — never a dropped second,
// a flat "Need N energy", or a "~" ready clock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { countdownCard } from '../src/invent.js';
import { ensureJ } from '../src/jianghu.js';
import { enrichReply } from '../src/replyquality.js';
const A = 'a@s.whatsapp.net', G = 'g@g.us';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: '',
  text, isGroup: false, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const grp = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada', chat: G,
  text, isGroup: true, isAdmin: true, botAdmin: true, mentions: [], ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3, D = 864e5, M = 60000;

test('scenedelta13: invent clocks exact second, cancel door commits', async () => {
  const now = Date.now();
  // fmtDur dropped seconds past the hour and padded zero units.
  assert.match(countdownCard({ title: 'Party', at: now + 2 * D + 4 * H + 30 * M + 30000 }, now),
    /2d 4h 30m 30s/);
  assert.match(countdownCard({ title: 'Party', at: now + 5 * H + 30 * M + 30000 }, now),
    /5h 30m 30s/);
  assert.match(countdownCard({ title: 'Party', at: now + 90061000 }, now),
    /1d 1h 1m 1s/);
  const p = make(); const a = p.user(A, 'Ada'); a.created = now - 72 * H;
  const g = await grp(p, '.ghostpoll Best food? | Jollof | Suya --for 2h');
  assert.match(g.text, /closes in 2h\b/);
  assert.doesNotMatch(g.text, /2h 0m/);
  const s = await grp(p, '.announceat 2h Game night starts!');
  assert.match(s.text, /Scheduled in 2h\b/);
  assert.doesNotMatch(s.text, /2h 0m/);
  const rec = p.db.invent.announces.find(x => !x.done);
  assert.ok(ids(s).includes(`.announceat cancel ${rec.id}`), 'cancel commit door');
  assert.ok(rows(s).includes(`.announceat cancel ${rec.id}`), 'quick-menu cancel row');
  rec.at = Date.now() + 5 * H + 30 * M + 30000;
  const l = await grp(p, '.announceat list');
  assert.match(l.text, /5h 30m (29|30)s/);
  assert.ok(ids(l).includes(`.announceat cancel ${rec.id}`), 'list cancel door');
  assert.ok(rows(l).includes(`.announceat cancel ${rec.id}`), 'list quick-menu row');
});

test('scenedelta13: jianghu energy refusals ride the gate, exact ETA', async () => {
  const p = make(); const a = p.user(A, 'Ada'); a.created = Date.now() - 72 * H;
  const j = ensureJ(a);
  // 7 energy, cultivate wants 10: 3 ticks, current tick 90s in,
  // true wait 4m30s — flat refusal even cited the old 1/9min regen.
  j.energy = 7; j.energyAt = Date.now() - 90000;
  const c = await dm(p, '.cultivate');
  assert.match(c.text, /4m (29|30)s/);
  assert.match(c.text, /3 more energy|wants 10/);
  assert.doesNotMatch(c.text, /1\/9min|Out of energy/);
  assert.ok(ids(c).includes('.rest'), 'rest door commits');
  assert.ok(rows(c).includes('.rest'), 'quick-menu rest row');
  // Explore wants 12, have 7: 5 ticks less 90s remainder = 8m30s.
  j.energy = 7; j.energyAt = Date.now() - 90000;
  const e = await dm(p, '.explore');
  assert.match(e.text, /8m (29|30)s/);
  assert.doesNotMatch(e.text, /^⚡ Need 12 energy \(have 7\)\.$/m);
  assert.ok(ids(e).includes('.rest'), 'explore rest door');
  // Travel wants 5, have 3: 2 ticks less 90s = 2m30s, have named.
  // scenedelta35: a real road (bamboo) — travel-to-here burns nothing.
  j.energy = 3; j.energyAt = Date.now() - 90000;
  const t = await dm(p, '.travel bamboo');
  assert.match(t.text, /2m (29|30)s/);
  assert.match(t.text, /Energy 3\//);
  assert.ok(ids(t).includes('.rest'), 'travel rest door');
  assert.ok(rows(t).includes('.rest'), 'travel quick-menu row');
});

test('scenedelta13: readyClock parses d/h/m/s, exact ready second', () => {
  const meta = { category: 'economy', desc: 'Daily refill', usage: '.daily' };
  const run = text => enrichReply({ text, buttons: [] },
    { cmd: 'daily', meta, metaMap: new Map(), state: null, siblings: [] });
  for (const text of ['⏳ Daily in 2d 4h 30m 30s.',
                      '⏳ Daily in 23m 30s.',
                      '⏳ Daily in 45s.']) {
    const r = run(text);
    assert.match(r.text, /Ready \d{1,2}:\d{2}:\d{2} [AP]M WAT\. Meanwhile:/, text);
    assert.doesNotMatch(r.text, /Ready ~/);
    assert.ok(ids(r).includes('.work'), 'meanwhile door');
    assert.ok(!ids(r).includes('.daily'), 'never the cooling command');
  }
});
