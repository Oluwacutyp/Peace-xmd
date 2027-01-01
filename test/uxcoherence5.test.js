// UX coherence 5: unknown/reserved args are named, never silently
// swapped for an empty hash, Infinity, a crashed tier, self
// warnings, a phantom note, an absurd reminder, a reset link,
// a clamped album, a started fake call, or an ignored solo bet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });

test('hash/calc/maths refuse empty, non-finite and proto-tier substitution', async () => {
  const p = make();
  let r = await say(p, '.hash');
  assert.match(r.text, /Usage: \.hash/);
  r = await say(p, '.hash hello'); assert.match(r.text, /^[0-9a-f]{64}$/m);
  for (const c of ['.calc 1/0', '.calc 0/0', '.calc 5%0']) {
    r = await say(p, c);
    assert.doesNotMatch(r.text, /Infinity|NaN/, c);
    assert.match(r.text, /undefined|not a finite|no finite/i, c);
  }
  r = await say(p, '.calc 2+3'); assert.match(r.text, /\*5\*/);
  for (const c of ['.maths constructor', '.maths __proto__', '.maths banana']) {
    r = await say(p, c);
    assert.match(r.text, /Usage: \.maths/, c);
    assert.doesNotMatch(r.text, /broke on my side/, c);
  }
  r = await say(p, '.maths easy'); assert.match(r.text, /MATH CHALLENGE/);
});

test('notes/warnings/remind name unknown and reserved targets', async () => {
  const p = make();
  for (const c of ['.setnote __proto__ x', '.setnote constructor x', '.delnote __proto__',
    '.delnote constructor', '.getnote __proto__']) {
    const r = await say(p, c);
    assert.doesNotMatch(r.text, /Note \*.*\* (saved|deleted)\./, c);
    assert.match(r.text, /reserved|No such note/i, c);
  }
  let r = await say(p, '.notes'); assert.match(r.text, /No notes yet/);
  r = await say(p, '.setnote rules be kind'); assert.match(r.text, /saved/);
  r = await say(p, '.getnote rules'); assert.match(r.text, /be kind/);
  r = await say(p, '.getnote'); assert.match(r.text, /Usage: \.getnote/);
  r = await say(p, '.warnings banana');
  assert.match(r.text, /Unknown target .*banana/);
  assert.doesNotMatch(r.text, /0\/3 warnings/);
  r = await say(p, '.warnings'); assert.match(r.text, /0\/3 warnings/);
  for (const c of ['.remind 0m hi', '.remind 999999999h hi', '.remind 721h hi']) {
    r = await say(p, c);
    assert.match(r.text, /Usage: \.remind/, c);
  }
  assert.equal((p.db.reminders || []).length, 0);
  r = await say(p, '.remind 10m hi'); assert.match(r.text, /Reminder in 10m/);
});

test('revoke/delete/voalbum/fakecall/rps unknown args change nothing', async () => {
  const p = make();
  let r = await say(p, '.revoke banana');
  assert.match(r.text, /takes no target|Nothing changed/);
  assert.notEqual(r.action?.type, 'groupRevoke');
  r = await say(p, '.revoke'); assert.equal(r.action?.type, 'groupRevoke');
  r = await say(p, '.delete banana');
  assert.match(r.text, /takes no target|Nothing changed/);
  assert.notEqual(r.action?.type, 'deleteQuoted');
  r = await say(p, '.delete');
  assert.match(r.text, /Reply to the message/);
  assert.notEqual(r.action?.type, 'deleteQuoted');
  r = await say(p, '.delete', { quotedFrom: 'b@s.whatsapp.net' });
  assert.equal(r.action?.type, 'deleteQuoted');
  for (const c of ['.voalbum banana', '.voalbum 99', '.voalbum 1', '.voalbum 5abc']) {
    r = await say(p, c);
    assert.match(r.text, /Usage: \.voalbum/, c);
    assert.notEqual(r.action?.type, 'voalbum', c);
  }
  r = await say(p, '.voalbum 5'); assert.equal(r.action?.type, 'voalbum');
  r = await say(p, '.voalbum'); assert.equal(r.action?.type, 'voalbum');
  r = await say(p, '.fakecall banana');
  assert.match(r.text, /no call was started/);
  assert.match(r.text, /\.fakecall settings/);
  assert.notEqual(r.action?.type, 'fakecall');
  r = await say(p, '.fakecall stop'); assert.equal(r.action?.type, 'fakecall');
  r = await say(p, '.rps rock 500');
  assert.match(r.text, /bet.*PvP|PvP.*bet/i);
  assert.doesNotMatch(r.text, /Devon:/);
  r = await say(p, '.rps rock'); assert.match(r.text, /Devon:/);
});
