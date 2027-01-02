// Next63 probe: remaining ??=/scope-link stores internal'd or
// froze forever. shipProof/mediaVault/importPolicy as a bare
// string threw at their doors (shipproof checklist, every group
// media index, import policy set); junk ship current/checks and
// junk vault lists/records threw too; a nuke stamped years out
// stayed inbound forever (315360000s countdown); junk import
// mode rendered banana/undefined; a junk access record
// internal'd .access; a junk world raid internal'd .raid and
// junk raid hits internal'd .raid attack, season/event stamps
// years out never rotated; a numeric realmLink minted a phantom
// realm with a fresh ₦100,000 account; a numeric identity value
// internal'd every command from that LID. One plain reader per
// store: junk resets/drops, real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
import { indexMedia, tombstoneMedia } from '../src/mediavault.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const G = '120363000000000001@g.us';
const seed = { scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000 },
  [B]: { name: 'Bola', wallet: 5000 } } } } };
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk4-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text, from = OWN, chat) => p.handle({
  from, name: 'Peace', chat: chat || from, text, mentions: [],
  isGroup: !!chat, isAdmin: true });
const noInternal = r => assert.doesNotMatch(r.text, /failed \(internal\)/);
const future = Date.now() + 10 * 365 * 864e5;
const mediaMsg = { key: { remoteJid: G, id: 'm1', participant: B },
  message: { imageMessage: { caption: 'hello world' } },
  messageTimestamp: 1700000000 };

test('doorjunk4: ship/vault/policy/access junk never internal', async () => {
  let p = boot({ ...seed, shipProof: 'banana',
    mediaVault: 'banana', importPolicy: 'banana',
    accessPrefs: { [OWN]: 'banana' } });
  let r = await H(p, '.shipproof'); noInternal(r);
  assert.match(r.text, /No ship in proof yet/);
  r = await H(p, '.shipproof start galaxy'); noInternal(r);
  assert.match(r.text, /Checklist open/);
  assert.equal(indexMedia(p.db, mediaMsg), true);
  r = await H(p, '.importpolicy allowed', OWN, G); noInternal(r);
  assert.match(r.text, /Import policy: \*allowed\*/);
  r = await H(p, '.access compact on'); noInternal(r);
  assert.match(r.text, /compact\* ON/);
  // Junk records inside real stores.
  p = boot({ ...seed,
    shipProof: { current: { name: 'x', checks: 'banana' },
      log: 'banana' },
    mediaVault: { [G]: ['banana', null,
      { id: 'keep', at: 1, from: B }] },
    importPolicy: { [G]: { mode: 'banana', transfer: 'banana',
      cap: 'banana' } } });
  r = await H(p, '.shipproof'); noInternal(r);
  r = await H(p, '.shipproof check test evidence here ok');
  noInternal(r);
  assert.equal(indexMedia(p.db, mediaMsg), true);
  assert.equal(tombstoneMedia(p.db, G, 'keep'), true);
  r = await H(p, '.importpolicy', OWN, G); noInternal(r);
  assert.doesNotMatch(r.text, /banana|undefined/);
  assert.match(r.text, /\*fresh\* \(copy\)/);
  // Direct adapter doors guard their own roots too.
  assert.equal(indexMedia({ mediaVault: 'banana', groups: {} },
    mediaMsg), true);
  assert.equal(indexMedia({ mediaVault: { [G]: 'banana' },
    groups: {} }, mediaMsg), true);
  assert.equal(tombstoneMedia(
    { mediaVault: { [G]: ['banana', null] } }, G, 'm1'), false);
  // Real records kept.
  p = boot({ ...seed,
    shipProof: { current: { name: 'real', at: Date.now(),
      by: OWN, checks: { test: 'ran it, green' }, draft: '',
      approved: false }, log: [] },
    importPolicy: { [G]: { mode: 'cap', transfer: 'move',
      cap: 5000, cooldownDays: 30 } },
    accessPrefs: { [OWN]: { compact: true } } });
  r = await H(p, '.shipproof'); noInternal(r);
  assert.match(r.text, /Ship-proof: real/);
  assert.match(r.text, /ran it, green/);
  r = await H(p, '.importpolicy', OWN, G);
  assert.match(r.text, /\*cap\* \(move\)/);
  r = await H(p, '.access'); assert.match(r.text, /Compact: ON/);
});

test('doorjunk4: nuke/world junk never immortal or internal', async () => {
  let p = boot({ ...seed, nukes: 'banana' });
  let r = await H(p, '.nuke status', OWN, G); noInternal(r);
  assert.match(r.text, /No strike inbound/);
  p = boot({ ...seed, nukes: { [G]: { state: 'inbound',
    detonateAt: future, launcher: B, sheltered: 'banana' } } });
  r = await H(p, '.nuke status', OWN, G); noInternal(r);
  assert.match(r.text, /No strike inbound/);
  // A real inbound strike inside its window is kept.
  p = boot({ ...seed, nukes: { [G]: { state: 'inbound',
    detonateAt: Date.now() + 90000, launcher: B, warhead: 'sarmat',
    sheltered: { [B]: true } } } });
  r = await H(p, '.nuke status', OWN, G); noInternal(r);
  assert.match(r.text, /STRIKE INBOUND/);
  // World: junk raid/hits, immortal season/event stamps.
  const world = over => ({ scopes: { arena: {
    users: seed.scopes.arena.users, world: over } } });
  p = boot({ ...seed, ...world({ raid: 'banana',
    gmQuests: 'banana', seasonAt: future, eventAt: future }) });
  r = await H(p, '.raid'); noInternal(r);
  assert.match(r.text, /No raid live/);
  r = await H(p, '.world'); noInternal(r);
  assert.ok(p.db.world.seasonAt <= Date.now());
  assert.ok(p.db.world.eventAt <= Date.now());
  p = boot({ ...seed, ...world({ raid: { name: 'X', tier: 'Common',
    icon: '🐲', level: 1, hp: 100, maxHp: 100, hits: 'banana' },
    gmQuests: { [OWN]: 'banana' } }) });
  r = await H(p, '.raid attack'); noInternal(r);
  assert.doesNotMatch(r.text, /NaN|undefined/);
  r = await H(p, '.gm'); noInternal(r);
});

test('doorjunk4: realm/identity links junk never mint or internal', async () => {
  let p = boot({ ...seed, realmLinks: { [G]: 12345 } });
  let r = await H(p, '.wallet', OWN, G); noInternal(r);
  assert.doesNotMatch(r.text, /Realm: 12345/);
  assert.equal(p.db.scopes['12345'], undefined);
  p = boot({ ...seed, identity: { '123@lid': 12345 } });
  r = await H(p, '.ping', '123@lid'); noInternal(r);
  assert.match(r.text, /alive/);
  // Real links kept: linked group reads arena, LID resolves.
  p = boot({ ...seed, realmLinks: { [G]: 'arena' },
    identity: { '123@lid': OWN } });
  r = await H(p, '.wallet', OWN, G); noInternal(r);
  assert.match(r.text, /5,000,000/);
  r = await H(p, '.ping', '123@lid'); noInternal(r);
  assert.match(r.text, /5,000,000/);
});
