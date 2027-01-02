// Next61 probe: the ??= stores next60 left at record level
// internal'd/minted forever. choiceSets/vvVault/fakecall/
// undoEscrow as a bare string threw "Cannot create property ...
// on string" at their adapter doors (every button tap, .vv
// record, fakecall library, undo record); junk choice records
// threw on tap and a choice set stamped 10 years out never
// expired; a negative undo amount minted money to the receiver;
// sanctionFlags junk internal'd .sanction; city skim stores as
// strings internal'd .tax skim and junk corruption rendered
// NaN on audit; seasonLocker junk/negative poisoned the locker;
// an import-revert record stamped 10 years out restored a
// ₦999,999,999 ghost account (24h window bypass). One plain
// reader per store: junk resets/drops, real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
import { registerChoices, resolveReaction } from '../src/choices.js';
import { vaultRecord, vaultEnvelope } from '../src/viewonce.js';
import { fcUser, fcList } from '../src/fakecall.js';
import { recordUndo, undoLast } from '../src/discovery.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seed = { scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000 },
  [B]: { name: 'Bola', wallet: 5000 } } } } };
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk2-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text, from = OWN, mentions = []) => p.handle({
  from, name: 'Peace', chat: from, text, mentions });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);

test('doorjunk2: choice/vv/fakecall stores junk never throw, real kept', async () => {
  let p = boot({ ...seed, choiceSets: 'banana', vvVault: 'banana',
    fakecall: 'banana' });
  const set = registerChoices(p.db, 'm1', { chat: OWN,
    options: [{ label: 'Ping', cmd: '.ping' }] });
  assert.ok(set);
  assert.equal(resolveReaction(p.db, 'm1', '1️⃣', OWN), '.ping');
  assert.equal(vaultRecord(p.db, { key: { id: 'x1', remoteJid: OWN },
    message: { viewOnceMessage: { message: { imageMessage: {} } } } }), true);
  assert.ok(vaultEnvelope(p.db, OWN, 'x1')?.message);
  assert.ok(fcUser(p.db, OWN).settings);
  assert.deepEqual(fcList(p.db, OWN).videos, []);
  // Junk records: tap/record doors answer null, never throw.
  p = boot({ ...seed,
    choiceSets: { a: 'banana',
      b: { expires: Date.now() + 60000, options: 'banana', votedBy: [] },
      c: { expires: Date.now() + 60000, votedBy: 'banana',
        options: [{ label: 'Ping', cmd: '.ping' }] },
      d: { expires: Date.now() + 10 * 365 * 864e5, votedBy: [],
        options: [{ label: 'Ping', cmd: '.ping' }] },
      e: { expires: Date.now() + 60000, votedBy: [],
        options: [{ label: 'Wallet', cmd: '.wallet' }] } },
    vvVault: { [`${OWN}:x9`]: 'banana' } });
  for (const id of ['a', 'b', 'c', 'd'])
    assert.equal(resolveReaction(p.db, id, '1️⃣', OWN), null, id);
  assert.equal(resolveReaction(p.db, 'e', '1️⃣', OWN), '.wallet');
  assert.equal(vaultEnvelope(p.db, OWN, 'x9'), null);
});

test('doorjunk2: undo escrow junk never mints, real undo kept', async () => {
  let p = boot({ ...seed, undoEscrow: 'banana' });
  recordUndo(p.db, { from: OWN, to: B, amount: 1000 });
  const users = { [OWN]: { wallet: 1000 }, [B]: { wallet: 1000 } };
  assert.equal(undoLast(p.db, OWN, id => users[id]).ok, true);
  assert.equal(users[OWN].wallet, 2000);
  // Negative/junk entries are not escrow: nothing undone, no mint.
  p = boot({ ...seed, undoEscrow: ['banana', null,
    { from: OWN, to: B, amount: -5000, at: Date.now() },
    { from: OWN, to: B, amount: 'banana', at: Date.now() },
    { from: OWN, to: B, amount: 5000, at: Date.now() + 10 * 365 * 864e5 }] });
  const r = await H(p, '.undo'); noInternal(r);
  assert.match(r.text, /Nothing to undo/);
  const w = await H(p, '.wallet'); noInternal(w);
  assert.match(w.text, /5,000,000/);
});

test('doorjunk2: sanction/city/locker junk never internal or NaN', async () => {
  let p = boot({ ...seed, sanctionFlags: 'banana' });
  let r = await H(p, '.sanction'); noInternal(r);
  p = boot({ ...seed, sanctionFlags: ['banana', null,
    { id: 7, from: OWN, to: B, amount: 50000, reasons: ['cycle'],
      fee: 100, heat: 3, status: 'open' }] });
  r = await H(p, '.sanction'); noInternal(r);
  assert.match(r.text, /Flag #7/);
  p = boot({ ...seed, cityCorruption: 'banana', citySkim: 'banana',
    citySkimmer: 'banana', cityFunds: { yaba: 1000000 } });
  r = await H(p, '.tax skim 1000'); noInternal(r);
  assert.match(r.text, /Skimmed/);
  p = boot({ ...seed, cityCorruption: { yaba: 'banana' },
    citySkim: { yaba: -999999 }, cityFunds: { yaba: 1000000 } });
  r = await H(p, '.tax audit'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN/);
  for (const seasonLocker of ['banana', -5000000]) {
    p = boot({ ...seed, seasonLocker });
    r = await H(p, '.season'); noInternal(r);
    assert.doesNotMatch(r.text, /banana|Evidence Locker:\* \*-/);
    assert.match(r.text, /Evidence Locker/);
  }
});

test('doorjunk2: import junk never restores a ghost, real revert kept', async () => {
  let p = boot({ ...seed, importApprovals: 'banana',
    importRevert: { [OWN]: { [OWN]: 'banana' } } });
  let r = await H(p, '.importaccount revert'); noInternal(r);
  assert.match(r.text, /No revert available/);
  p = boot({ ...seed, importRevert: { [OWN]: { [OWN]: {
    prev: { name: 'Ghost', wallet: 999999999 },
    at: Date.now() + 10 * 365 * 864e5, source: 'arena' } } } });
  r = await H(p, '.importaccount revert'); noInternal(r);
  assert.match(r.text, /No revert available/);
  r = await H(p, '.wallet'); noInternal(r);
  assert.match(r.text, /5,000,000/);
  assert.doesNotMatch(r.text, /999,999,999/);
  // Real fresh revert still restores.
  p = boot({ ...seed, importRevert: { [OWN]: { [OWN]: {
    prev: { name: 'Peace', wallet: 7000 }, at: Date.now(),
    source: 'arena' } } } });
  r = await H(p, '.importaccount revert'); noInternal(r);
  assert.match(r.text, /Import reverted/);
  r = await H(p, '.wallet'); noInternal(r);
  assert.match(r.text, /7,000/);
});
