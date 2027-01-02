// Next60 probe: the orisha store's write doors (next59 residual:
// other top stores unprobed beyond boot+ping). Persisted db.orisha
// as a bare string internal'd .orisha/.ase forever ("Cannot create
// property patrons on string"; the ??= reader never resets a
// string); patrons as a string internal'd choosing a patron; ase/
// bond records as bare strings internal'd .ase/.orisha bond. One
// plain reader in store(): junk root/sub-stores reset, junk records
// reset, real patron/bond/streak kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seed = { scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 500000 },
  [B]: { name: 'Bola', wallet: 5000 } } } } };
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-orishajunk-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text, from = OWN) => p.handle({
  from, name: 'Peace', chat: from, text, mentions: [] });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);

test('orishajunk: orisha root/sub-store junk never internal', async () => {
  let p = boot({ ...seed, orisha: 'banana' });
  let r = await H(p, '.orisha patron shango'); noInternal(r);
  assert.match(r.text, /patron/i);
  r = await H(p, '.orisha patron'); noInternal(r);
  assert.match(r.text, /Shango/);
  r = await H(p, '.ase'); noInternal(r);
  assert.match(r.text, /Day 1/);
  // Sub-store junk: patrons/ase/bond as bare strings.
  p = boot({ ...seed, orisha: { patrons: 'banana', ase: 'banana',
    bond: 'banana', audio: 'banana', egun: 'banana',
    ifaJournal: 'banana', tutor: 'banana' } });
  r = await H(p, '.orisha patron ogun'); noInternal(r);
  r = await H(p, '.orisha bond'); noInternal(r);
  assert.match(r.text, /Bond with Ogun/);
  r = await H(p, '.ase'); noInternal(r);
  assert.match(r.text, /Day 1/);
});

test('orishajunk: record junk resets, real patron/bond/streak kept', async () => {
  const today = new Date().toLocaleDateString('en-CA',
    { timeZone: 'Africa/Lagos' });
  let p = boot({ ...seed, orisha: {
    patrons: { [OWN]: 'shango', [B]: { x: 1 } },
    ase: { [OWN]: 'banana' },
    bond: { [OWN]: 'banana' },
    tutor: { [OWN]: 'banana' }, egun: { [OWN]: 'banana' } } });
  let r = await H(p, '.ase'); noInternal(r);
  assert.match(r.text, /Day 1/);
  r = await H(p, '.orisha bond'); noInternal(r);
  assert.match(r.text, /Bond with Shango/);
  assert.match(r.text, /0\/50 bond/);
  // Real records survive untouched.
  p = boot({ ...seed, orisha: {
    patrons: { [OWN]: 'shango' },
    ase: { [OWN]: { streak: 7, last: today } },
    bond: { [OWN]: { shango: { points: 23, lastDuty: today,
      lastOffer: '', offers: 2 } } } } });
  r = await H(p, '.ase'); noInternal(r);
  assert.match(r.text, /Day 7/);
  r = await H(p, '.orisha bond'); noInternal(r);
  assert.match(r.text, /23\/50 bond/);
  assert.match(r.text, /offerings given: 2/);
});
