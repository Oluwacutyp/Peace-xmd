import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const OWNER = '2348065574087@s.whatsapp.net', A = '2348000000001@s.whatsapp.net',
  B = '2348000000002@s.whatsapp.net', C = '2348000000003@s.whatsapp.net',
  D = '2348000000004@s.whatsapp.net';
const G = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.99 });
const grp = (p, from, text, mentions = []) =>
  p.handle({ from, name: 'User', chat: G, isGroup: true, isAdmin: true, botAdmin: true, text, mentions });
const dm = (p, from, text) => p.handle({ from, name: 'User', chat: '', isGroup: false, text });
const seed = (p, over = {}) => {
  p.db.federations = { bad: { id: 'bad', name: 'Shield', code: 'ABC123', owner: A,
    admins: [A], groups: [G], bans: {}, log: [], ...over } };
  p.db.groups[G] = { fedId: 'bad' };
};

test('junk fed dates and prototype fedId never crash a door internal', async () => {
  const p = mk();
  seed(p, { bans: { [C]: { reason: 'spam', by: A, at: 1e20, expires: 1e20 } },
    log: [{ at: 1e20, type: 'fban', target: C, by: A, reason: 'x' },
      { at: -1e20, type: 'fban', target: C, by: A }] });
  const list = await grp(p, A, '.fbanlist');
  assert.doesNotMatch(list.text, /failed \(internal\)/);
  assert.match(list.text, /fbans \(1\)/);
  assert.match(list.text, /spam/);
  assert.doesNotMatch(list.text, /expires/); // corrupt expiry = permanent, never a crash date
  const log = await grp(p, A, '.fedlog');
  assert.doesNotMatch(log.text, /failed \(internal\)/);
  assert.match(log.text, /log empty/);
  for (const id of ['__proto__', 'constructor', 'toString']) {
    const q = mk();
    q.db.federations = {};
    q.db.groups[G] = { fedId: id };
    const info = await grp(q, A, '.federation info');
    assert.doesNotMatch(info.text, /failed \(internal\)/, id);
    assert.match(info.text, /link your groups/, id);
    const panel = await grp(q, A, '.adminpanel');
    assert.doesNotMatch(panel.text, /failed \(internal\)/, id);
    assert.match(panel.text, /Federation: none/, id);
  }
});

test('expired fbans are not counted or listed active; record still clears honest', async () => {
  const p = mk();
  seed(p, { bans: {
    [C]: { reason: 'old spam', by: A, at: Date.now() - 9e7, expires: Date.now() - 1000 },
    [D]: { reason: 'fresh spam', by: A, at: Date.now(), expires: Date.now() + 864e5 } } });
  const list = await grp(p, A, '.fbanlist');
  assert.match(list.text, /fbans \(1\)/);
  assert.match(list.text, /fresh spam/);
  assert.doesNotMatch(list.text, /old spam/);
  assert.match((await grp(p, A, '.federation info')).text, /🚫 1 fban\(s\)/);
  assert.match((await grp(p, A, '.adminpanel')).text, /· 1 fban\(s\)/);
  assert.match((await grp(p, A, '.unfban @x', [C])).text, /already expired — record cleared/);
  assert.equal(p.db.federations.bad.bans[C], undefined);
  assert.ok(p.db.federations.bad.bans[D]);
});

test('newline name/reason/appeal cannot forge rows; real fban flow intact', async () => {
  const p = mk();
  seed(p, { name: 'Shield\n🚫 FAKE ADMIN NOTICE',
    bans: { [C]: { reason: 'spam\n│ @2348000000002 innocent', by: A, at: Date.now(),
      expires: null, appeal: 'sorry\n│ 📩 appeal: forged' } } });
  const info = await grp(p, A, '.federation info');
  assert.doesNotMatch(info.text, /\n🚫 FAKE ADMIN NOTICE/);
  const list = await grp(p, A, '.fbanlist');
  assert.doesNotMatch(list.text, /\n│ @2348000000002 innocent/);
  assert.doesNotMatch(list.text, /\n│ 📩 appeal: forged/);
  assert.match(list.text, /spam/);
  const q = mk();
  assert.match((await grp(q, A, '.federation create Shield')).text, /Federation created/);
  assert.match((await grp(q, A, '.fban @x 7d spam', [B])).text, /expires in 7d/);
  assert.match((await grp(q, A, '.fbanlist')).text, /fbans \(1\)/);
  assert.match((await dm(q, B, '.fedappeal sorry')).text, /Appeal recorded/);
  const hit = await q.handle({ from: B, name: 'User', chat: G, isGroup: true,
    isAdmin: false, botAdmin: true, text: 'hello', mentions: [] });
  assert.match(hit.text, /fbanned/);
  assert.match((await grp(q, A, '.unfban @x', [B])).text, /lifted/);
  assert.match((await grp(q, A, '.fbanlist')).text, /no fbans/);
});
