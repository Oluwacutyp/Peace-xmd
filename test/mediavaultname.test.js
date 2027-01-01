import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { mediavaultNameOffset } from '../src/nametag.js';

const G = '120363000000000000@g.us';
const say = (p, text, extra = {}) => p.handle({
  from: '2348000000001@s.whatsapp.net', name: 'Ada',
  chat: G, isGroup: true, isAdmin: true, botAdmin: true, text, ...extra });
const join = (p, jid, name) => p.handle({
  from: jid, name, chat: G, isGroup: true, text: '.wallet' });
const setup = async () => {
  const p = new Peace({ rng: () => 0.5 });
  await say(p, '.wallet');
  await join(p, '2348000000002@s.whatsapp.net', 'Stephanie');
  await join(p, '2348000000003@s.whatsapp.net', 'Mary Jane');
  const now = Date.now();
  p.db.mediaVault = { [G]: [
    { id: 'AAA111', kind: 'voice', at: now - 3600e3,
      from: '2348000000002@s.whatsapp.net', alt: '', name: 'Stephanie',
      caption: 'galaxy plan', seconds: 5 },
    { id: 'BBB222', kind: 'voice', at: now - 3500e3,
      from: '2348000000001@s.whatsapp.net', alt: '', name: 'Ada',
      caption: 'Stephanie said hi', seconds: 3 },
    { id: 'CCC333', kind: 'photo', at: now - 3400e3,
      from: '2348000000003@s.whatsapp.net', alt: '', name: 'Mary Jane',
      caption: 'sunset', seconds: 0 },
  ] };
  return p;
};

test('mediavaultname: filter offset grammar', () => {
  const m = { name: 'mediavault' };
  assert.equal(mediavaultNameOffset('mediavault', m, 'voice today Stephanie'), 2);
  assert.equal(mediavaultNameOffset('voices', m, 'yesterday Stephanie'), 1);
  assert.equal(mediavaultNameOffset('media', m, 'last 3h Stephanie'), 2);
  assert.equal(mediavaultNameOffset('mediavault', m, 'photo 1am-2pm Mary Jane'), 2);
  assert.equal(mediavaultNameOffset('mediavault', m, '9am to 2pm Stephanie'), 3);
  assert.equal(mediavaultNameOffset('mediavault', m, 'Stephanie'), -1);
  assert.equal(mediavaultNameOffset('mediavault', m, 'purge Stephanie'), -1);
  assert.equal(mediavaultNameOffset('mediavault', m, 'voice'), -1);
  assert.equal(mediavaultNameOffset('give', null, 'voice today Stephanie'), -1);
});

test('mediavaultname: name after filters resolves as sender, caption kept', async () => {
  const p = await setup();
  const r = await say(p, '.mediavault voice today Stephanie galaxy');
  assert.match(r.text, /Media vault — today\* \(1\)/);
  assert.match(r.text, /galaxy plan/);
  assert.doesNotMatch(r.text, /Stephanie said hi/);
  const alias = await say(p, '.media last 3h Stephanie');
  assert.match(alias.text, /galaxy plan/);
  assert.doesNotMatch(alias.text, /Stephanie said hi/);
});

test('mediavaultname: multi-word name after kind filter', async () => {
  const p = await setup();
  const r = await say(p, '.mediavault photo today Mary Jane sunset');
  assert.match(r.text, /\(1\)/);
  assert.match(r.text, /Mary Jane/);
  assert.match(r.text, /sunset/);
});

test('mediavaultname: ambiguous exact name fires nothing, names candidates', async () => {
  const p = await setup();
  await join(p, '2348000000009@s.whatsapp.net', 'Stephanie');
  const r = await say(p, '.mediavault voice today Stephanie');
  assert.match(r.text, /more than one person/);
  assert.match(r.text, /Stephanie \(…0002\)/);
  assert.match(r.text, /Stephanie \(…0009\)/);
  assert.doesNotMatch(r.text, /Media vault/);
  assert.doesNotMatch(r.text, /@\d{7,}/);
});

test('mediavaultname: caption words and subcommands untouched', async () => {
  const p = await setup();
  // Prefix of a name after filters is a caption word, not a person:
  // exact-only resolution must not eat it.
  const cap = await say(p, '.mediavault voice today Steph');
  assert.doesNotMatch(cap.text, /more than one person/);
  const plain = await say(p, '.mediavault voice galaxy');
  assert.match(plain.text, /galaxy plan/);
  const purge = await say(p, '.mediavault purge mine');
  assert.match(purge.text, /Purged 1 of your/);
});
