import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { buildBizCard, cardTarget, cardNumber, cleanBizName }
  from '../src/vcard.js';

const OWNER = '2348000000001@s.whatsapp.net';
const MEMBER = '2348000000002@s.whatsapp.net';

test('bizcard fields: description wired shape, identities never in display fields', () => {
  const c = buildBizCard({ number: '2348000000001', name: 'Galaxy Shop',
    description: 'Open daily — call +234 801 234 5678 or 2348012345678@s.whatsapp.net' });
  assert.match(c.vcard, /X-WA-BIZ-DESCRIPTION:Open daily — call @member or @member/);
  assert.doesNotMatch(c.vcard, /801 234|@s\.whatsapp\.net\n/);
  const named = buildBizCard({ number: '2348000000001',
    name: 'Call +234-801-234-5678 now' });
  assert.equal(named.displayName, 'Call @member now');
  assert.equal(cleanBizName('Shop 2348012345678'), 'Shop @member');
  // Cap by code point: no lone surrogate at the boundary.
  const emoji = buildBizCard({ number: '2348000000001',
    name: 'a'.repeat(63) + '😀b' });
  assert.ok(emoji.displayName.endsWith('😀'));
  assert.equal([...emoji.displayName].length, 64);
});

test('bizcard validation: E.164 shape, empty pills refused', () => {
  assert.throws(() => buildBizCard({ number: '0123456789' }), /valid phone/);
  assert.throws(() => buildBizCard({ number: '2348000000001', pills: [] }),
    /at least one pill/);
  assert.equal(cardNumber('0123456789', '2348000000001'), '2348000000001');
  assert.equal(cardNumber('+2348000000001', ''), '2348000000001');
  assert.equal(cardNumber('0123456789', ''), '');
});

test('cardTarget pair-aware: stray alt never outranks the sender', () => {
  // Group: participant pair wins over a phone-shaped remoteJidAlt.
  assert.equal(cardTarget({ remoteJid: '120363000000000000@g.us',
    remoteJidAlt: '2348000000099@s.whatsapp.net', participant: MEMBER }),
    MEMBER);
  // DM: the chat jid wins over a mismatched alt; LID chat uses alt.
  assert.equal(cardTarget({ remoteJid: MEMBER,
    remoteJidAlt: '2348000000099@s.whatsapp.net' }), MEMBER);
  assert.equal(cardTarget({ remoteJid: '123456789012345@lid',
    remoteJidAlt: MEMBER }), MEMBER);
  assert.equal(cardTarget({ remoteJid: '120363000000000000@g.us' }), '');
});

test('commands: neutral claim (plain fallback honest), name cleaning doors', async () => {
  const p = new Peace({ owner: OWNER, rng: () => 0.5 });
  const g = await p.handle({ from: MEMBER, name: 'Ada', chat: 'g@g.us',
    text: '.pills', isGroup: true });
  assert.match(g.text, /sent to your DM/);
  assert.doesNotMatch(g.text, /tap a pill/i);
  assert.deepEqual(g.buttons.map(b => b.id || b), ['.pills', '.menu tools', '.house']);
  const dm = await p.handle({ from: MEMBER, name: 'Ada', chat: MEMBER,
    text: '.pills', isGroup: false });
  assert.doesNotMatch(dm.text, /tap a pill/i);
  // Member naming: default card + owner-only note, name not carried.
  const m = await p.handle({ from: MEMBER, name: 'Ada', chat: 'g@g.us',
    text: '.pills Bank Support', isGroup: true });
  assert.equal(m.action.name, undefined);
  assert.match(m.text, /owner-only/);
  // Owner naming: control padding cannot eat the budget; a raw
  // phone in the name is cleaned, not carried.
  const o = await p.handle({ from: OWNER, name: 'Owner', chat: 'g@g.us',
    text: '.pills ' + '\u0001'.repeat(60) + 'Real Shop', isGroup: true });
  assert.equal(o.action.name, 'Real Shop');
  const o2 = await p.handle({ from: OWNER, name: 'Owner', chat: 'g@g.us',
    text: '.pills Call +234 801 234 5678', isGroup: true });
  assert.equal(o2.action.name, 'Call @member');
  // Owner name that cleans to nothing: default + said in words.
  const o3 = await p.handle({ from: OWNER, name: 'Owner', chat: 'g@g.us',
    text: '.pills \u202e\u200b', isGroup: true });
  assert.equal(o3.action.name, undefined);
  assert.match(o3.text, /could not be used/);
});

test('adapter wiring: refused fails confirm-after, description env fed', () => {
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /PEACE_BIZ_DESCRIPTION/);
  assert.match(wa, /out\.mode === 'refused'\) throw friendlyError/);
  assert.doesNotMatch(wa, /no DM target, card not sent/);
});
