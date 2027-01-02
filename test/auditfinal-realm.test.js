import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { SendQueue } from '../src/corepack.js';

const mk = () => { const p = new Peace({ rng: () => 0.1,
  owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text, extra = {}) => p.handle({ from: 'u@s.whatsapp.net',
  name: 'Peace', chat: 'g@g.us', text, isGroup: true, ...extra });

test('journal inspector + migration report + realm info', async () => {
  const p = mk();
  await say(p, '.daily');
  const j = await say(p, '.realm journal');
  assert.match(j.text, /World journal/);
  const one = await say(p, '.realm journal 1');
  assert.match(one.text, /Event inspector/);
  assert.match(one.text, /Ruleset v1/);
  assert.match((await say(p, '.realm migration')).text, /Migration report/);
  assert.match((await say(p, '.realm info')).text, /one person with \d+ character/);
});
test('community isolate/info doors', async () => {
  const p = mk(); const own = { from: 'owner@s.whatsapp.net',
    isOwner: true, isTrueOwner: true };
  await say(p, '.realm community create galaxy Galaxy World', own);
  assert.match((await say(p, '.realm community info galaxy', own)).text,
    /Galaxy World/);
  await say(p, '.realm community link galaxy', own);
  assert.match((await say(p, '.realm community isolate galaxy', own)).text,
    /isolated/);
});
test('send queue dedupe + expiry', async () => {
  const q = new SendQueue({ delay: () => 0 });
  let runs = 0;
  const fn = async () => { runs++; return 'sent'; };
  const [a, b] = await Promise.all([
    q.enqueue(fn, 'c@g.us', { dedupeKey: 'k1' }),
    q.enqueue(fn, 'c@g.us', { dedupeKey: 'k1' })]);
  assert.equal(a, 'sent'); assert.equal(b, 'sent'); assert.equal(runs, 1);
  await assert.rejects(q.enqueue(fn, 'c@g.us',
    { expiresAt: Date.now() - 1 }), /send_expired/);
});
test('pulse diagnostics render', async () => {
  const p = mk();
  const r = await say(p, '.pulse',
    { from: 'owner@s.whatsapp.net', isOwner: true });
  assert.match(r.text, /Characters \d+/);
  assert.match(r.text, /event-loop lag/);
});
