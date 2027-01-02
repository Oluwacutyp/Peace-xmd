// Next59 probe: the stores next58 left unprobed internal'd their
// doors forever. Persisted titles/jointInvites as a bare string
// threw "Cannot create property ... on string" on .title/.joint
// (the ??= door never resets a string); a title record as an
// object/number rendered "[object Object]"/"123" as an owner-
// assigned title; a joint invite stamped 10 years out never
// expired (2-min window bypass, accept fought). Supply probed
// already guarded (ensureLedger moneyOf). One plain reader per
// store: junk resets/drops, real titles/invites/links kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const C = '2349000000002@s.whatsapp.net';
const seed = { scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000 },
  [B]: { name: 'Bola', wallet: 5000 },
  [C]: { name: 'Chidi', wallet: 5000 } } } } };
const boot = (db, opts = {}) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); }, ...opts });
};
const H = (p, text, from = OWN, mentions = []) => p.handle({
  from, name: 'Peace', chat: from, text, mentions });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);

test('doorjunk: titles store junk never internal, real title kept', async () => {
  let p = boot({ ...seed, titles: 'banana' });
  let r = await H(p, '.title @b Hero', OWN, [B]); noInternal(r);
  assert.match(r.text, /Hero/);
  r = await H(p, '.titles', B); noInternal(r);
  assert.match(r.text, /Hero/);
  // Record junk never renders as a title.
  p = boot({ ...seed, titles: { [OWN]: { x: 1 }, [B]: 123 } });
  r = await H(p, '.titles'); noInternal(r);
  assert.doesNotMatch(r.text, /object Object/);
  r = await H(p, '.leaderboard'); noInternal(r);
  assert.doesNotMatch(r.text, /Bola · 123/);
  // Post-boot mutation shape (legacy writer) same door.
  p = boot({ ...seed }); p.db.titles = 'banana';
  r = await H(p, '.title @b Hero', OWN, [B]); noInternal(r);
  assert.match(r.text, /Hero/);
  // Real assigned title untouched.
  p = boot({ ...seed, titles: { [B]: 'The Architect' } });
  r = await H(p, '.titles', B); noInternal(r);
  assert.match(r.text, /The Architect/);
});

test('doorjunk: joint invite junk never internal or immortal', async () => {
  let p = boot({ ...seed, jointInvites: 'banana' });
  let r = await H(p, '.joint @c @b', OWN, [C, B]); noInternal(r);
  assert.match(r.text, /JOINT CLASH INVITE/);
  // Absurd-future invite is not a live invite: no fight.
  p = boot({ ...seed, jointInvites: { [C]: { from: OWN,
    fromName: 'Peace', foe: B, at: Date.now() + 10 * 365 * 864e5 } } });
  r = await H(p, '.joint accept', C); noInternal(r);
  assert.doesNotMatch(r.text, /JOINT CLASH —/);
  assert.match(r.text, /No pending joint invite|expired/);
  // Record junk invite: named no-invite, never internal.
  p = boot({ ...seed, jointInvites: { [C]: 'banana' } });
  r = await H(p, '.joint accept', C); noInternal(r);
  assert.match(r.text, /No pending joint invite|no account/);
  // Real fresh invite still fights.
  p = boot({ ...seed });
  r = await H(p, '.joint @c @b', OWN, [C, B]); noInternal(r);
  r = await H(p, '.joint accept', C); noInternal(r);
  assert.match(r.text, /JOINT CLASH —/);
});

test('doorjunk: userLinks junk never hijacks, real link kept', async () => {
  for (const userLinks of ['banana', { arena: 'banana' },
      { arena: { [B]: 123 } }, { arena: { [B]: 'banana-scope' } }]) {
    const p = boot({ ...seed, userLinks });
    const r = await H(p, '.wallet', B); noInternal(r);
    assert.match(r.text, /5,000/);
  }
  // Real link: B in arena reads the linked realm account.
  const p = boot({ scopes: { arena: { users: {
      [OWN]: { name: 'Peace', wallet: 5000 },
      [B]: { name: 'Bola', wallet: 111 } } },
    'group:1@g.us': { users: { [B]: { name: 'Bola', wallet: 777 } } } },
    userLinks: { arena: { [B]: 'group:1@g.us' } } });
  const r = await H(p, '.wallet', B); noInternal(r);
  assert.match(r.text, /777/);
});
