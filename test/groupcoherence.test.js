import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { warnLimitOf } from '../src/defence.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const B = '2348000000003@s.whatsapp.net';
const G = '120363111222333@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.1 });
const grp = (p, text, extra = {}) => p.handle({ from: OWNER, name: 'Peace',
  chat: G, text, isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const btns = r => (r.buttons || []).map(b => b.id);

test('strict toggles: extra/bogus change nothing, status reads, opposite doors', async () => {
  const p = mk();
  for (const t of ['.antitag on extra', '.antibadword on extra',
      '.welcome on extra', '.goodbye bogus', '.antionce on extra',
      '.antibad bogus', '.antilink warn extra', '.deletelinks on extra',
      '.antilinkkick on extra', '.amute on extra', '.antigm on extra']) {
    const r = await grp(p, t);
    assert.match(r.text, /nothing changed/, t);
  }
  const g = p.db.groups[G];
  assert.ok(!g.antitag && !g.antibadword && !g.welcome && !g.antiviewonce
    && !g.amute && !g.antigm, 'no state moved');
  assert.equal(g.antilinkMode, 'off');
  let r = await grp(p, '.antitag status');
  assert.match(r.text, /off/); assert.equal(btns(r)[0], '.antitag on');
  assert.ok(!btns(r).includes('.antitag off'));
  r = await grp(p, '.antitag on');
  assert.equal(g.antitag, true);
  assert.deepEqual(btns(r).slice(0, 2), ['.antitag off', '.antitag status']);
  r = await grp(p, '.deletelinks status');
  assert.equal(btns(r)[0], '.deletelinks on');
  r = await grp(p, '.amute status');
  assert.match(r.text, /OFF/); assert.equal(btns(r)[0], '.amute on');
});

test('no-arg group doors refuse extra words; pin/delete need a quote', async () => {
  const p = mk();
  for (const t of ['.requests extra', '.approveall extra', '.rejectall extra',
      '.pin extra', '.unpin extra', '.clearchat extra', '.grouplock extra',
      '.groupunlock extra', '.listonline extra', '.totalgc extra',
      '.inactive extra', '.foreigners extra']) {
    const r = await grp(p, t);
    assert.ok(!r.action && !r.actions, t);
    assert.match(r.text, /takes no argument/, t);
  }
  let r = await grp(p, '.pin');
  assert.ok(!r.action); assert.match(r.text, /nothing was pinned/);
  r = await grp(p, '.pin', { quotedFrom: A });
  assert.equal(r.action?.type, 'pin');
  r = await grp(p, '.delete');
  assert.ok(!r.action); assert.match(r.text, /nothing was deleted/);
  r = await grp(p, '.delete', { quotedFrom: A });
  assert.equal(r.action?.type, 'deleteQuoted');
  r = await grp(p, '.grouplock');
  assert.equal(r.actions?.length, 2);
  assert.ok(btns(r).includes('.groupunlock'));
  assert.ok(!btns(r).some(b => /grouplock (on|off|status)/.test(b)));
});

test('caps refuse in words; tag doors carry words once', async () => {
  const p = mk();
  let r = await grp(p, '.setname ' + 'x'.repeat(26));
  assert.ok(!r.action); assert.match(r.text, /25/);
  r = await grp(p, '.setname Galaxy');
  assert.equal(r.action?.type, 'groupSubject');
  r = await grp(p, '.setdesc ' + 'x'.repeat(513));
  assert.ok(!r.action); assert.match(r.text, /512/);
  r = await grp(p, '.setwelcome ' + 'x'.repeat(501));
  assert.match(r.text, /500/); assert.ok(!p.db.groups[G].welcomeText);
  r = await grp(p, '.rules set ' + 'x'.repeat(2001));
  assert.match(r.text, /2000/); assert.ok(!p.db.groups[G].rules);
  r = await grp(p, '.rules bogus');
  assert.match(r.text, /Unknown .rules door/);
  r = await grp(p, '.tagall hello group');
  assert.equal(r.text, ''); assert.equal(r.action?.text, 'hello group');
  r = await grp(p, '.tagall ' + 'x'.repeat(701));
  assert.ok(!r.action); assert.match(r.text, /700/);
  r = await grp(p, '.tagadmins hi admins');
  assert.equal(r.text, ''); assert.equal(r.action?.text, 'hi admins');
});

test('antiforeign/setwarncount/gcsettings strict + corrupt state sanitized', async () => {
  const p = mk();
  for (const t of ['.antiforeign 234 extra', '.antiforeign abc234xyz',
      '.antiforeign 0', '.antiforeign 12345', '.setwarncount 3 extra',
      '.setwarncount 3.5', '.setwarncount 03', '.setwarncount 11']) {
    const r = await grp(p, t);
    assert.match(r.text, /nothing changed/, t);
  }
  assert.ok(!p.db.groups[G].antiforeign);
  let r = await grp(p, '.antiforeign 234');
  assert.equal(p.db.groups[G].antiforeign, '234');
  assert.ok(!btns(r).includes('.antiforeign on'));
  r = await grp(p, '.foreigners');
  assert.equal(r.action?.code, '234');
  r = await grp(p, '.gcsettings abc');
  assert.match(r.text, /nothing shown/);
  r = await grp(p, '.gcsettings 99');
  assert.match(r.text, /nothing shown/);
  // corrupt persisted state never renders raw
  p.db.groups[G] = { warnLimit: 'junk', antiforeign: 'x'.repeat(300) + ' ' + A,
    worldMode: 'y'.repeat(300), emphasis: A, finder: 'z'.repeat(200) };
  r = await grp(p, '.gcsettings');
  assert.ok(r.text.length < 1200, r.text.length);
  assert.ok(!r.text.includes(A), 'no raw JID');
  assert.match(r.text, /warn limit: 3/);
  assert.equal(warnLimitOf({ warnLimit: 999 }), 3);
  assert.equal(warnLimitOf({ warnLimit: 0 }), 3);
  assert.equal(warnLimitOf({ warnLimit: 5 }), 5);
  r = await grp(p, '.warn @2348000000002', { mentions: [A] });
  assert.match(r.text, /warning 1\/3/);
});

test('warn/ban/kick: all named targets, reason shown, owner/bot protected', async () => {
  const p = mk();
  let r = await grp(p, '.warn @2348000000002 @2348000000003 spam',
    { mentions: [A, B] });
  assert.match(r.text, /warning 1\/3/);
  assert.equal((r.text.match(/warning 1\/3/g) || []).length, 2);
  assert.match(r.text, /Reason: spam/);
  r = await grp(p, '.warnings @2348000000002 @2348000000003',
    { mentions: [A, B] });
  assert.equal((r.text.match(/1\/3 warnings/g) || []).length, 2);
  r = await grp(p, '.warn @2348000000001', { mentions: [OWNER] });
  assert.match(r.text, /cannot be warned/);
  assert.ok(!p.db.groups[G].warns[OWNER]);
  r = await grp(p, '.ban @2348000000001', { mentions: [OWNER] });
  assert.ok(!r.action); assert.match(r.text, /cannot be banned/);
  r = await grp(p, '.kick @2348000000001', { mentions: [OWNER] });
  assert.ok(!r.action); assert.match(r.text, /cannot be kicked/);
  r = await grp(p, '.ban @2348000000002 @2348000000003 raid',
    { mentions: [A, B] });
  assert.deepEqual(r.action.targets, [A, B]);
  assert.match(r.text, /Reason: raid/);
  r = await grp(p, '.unban @2348000000002 @2348000000003',
    { mentions: [A, B] });
  assert.match(r.text, /unbanned in this group/);
  r = await grp(p, '.unban @2348000000002', { mentions: [A] });
  assert.match(r.text, /was not banned/);
});

test('meta wiring: member doors see real participants, kickall exact', async () => {
  const p = mk();
  const meta = { participants: [
    { id: OWNER, admin: 'superadmin' }, { id: A }, { id: B },
    { id: '999@lid', phoneNumber: A }, { id: 'junk' }] };
  let r = await grp(p, '.totalgc', { meta });
  assert.match(r.text, /\*3\* members/);
  r = await grp(p, '.gfilter 234', { meta });
  assert.match(r.text, /\*3\* member/);
  r = await grp(p, '.gfilter abc234', { meta });
  assert.match(r.text, /Usage: .gfilter/);
  r = await grp(p, '.inactive', { meta });
  assert.match(r.text, /inactive member/);
  for (const t of ['.kickall notconfirm', '.kickall confirmxyz',
      '.kickall confirm extra']) {
    r = await grp(p, t, { meta });
    assert.ok(!r.action, t);
  }
  r = await grp(p, '.kickall confirm', { meta });
  assert.deepEqual(r.action.targets.sort(), [A, B].sort());
});

test('adapter wiring: confirm-after claims, no silent pin/clear/delete', () => {
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  for (const t of ["'pin'", "'clearChat'", "'groupRequestsApprove'",
      "'groupRequestsReject'"])
    assert.ok(wa.includes(t), t);
  const confirm = wa.slice(wa.indexOf('CONFIRM_AFTER = new Set'),
    wa.indexOf('SILENT_ACTION_FAIL'));
  for (const t of ['pin', 'clearChat', 'groupRequestsApprove'])
    assert.ok(confirm.includes(`'${t}'`), t);
  assert.ok(!wa.includes("chat).catch(() => {}); break;"), 'clearChat silent catch gone');
  assert.ok(!wa.includes('groupRequestParticipantsList(chat).catch'),
    'requests false-empty gone');
  assert.match(wa, /meta: groupMetaForCmd/);
  const eng = fs.readFileSync(new URL('../src/engine.js', import.meta.url), 'utf8');
  assert.match(eng, /meta \}\);/);
});
