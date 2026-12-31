// Owner security question: public mode, bot is group admin — can ordinary
// members trigger admin commands? Census every admin-effect command with
// three personas: member (refused), group admin (allowed), owner non-admin
// (allowed, intentional). DM refused for group-only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { findCommand } from '../src/commands.js';

const OWNER = 'owner@s.whatsapp.net';
const make = () => new Peace({ owner: OWNER, rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const persona = (p, text, who, extra = {}) => p.handle({
  from: who === 'owner' ? OWNER : who === 'admin' ? 'admin@s.whatsapp.net' : 'member@s.whatsapp.net',
  name: who, chat: 'g@g.us', text, isGroup: true,
  isAdmin: who === 'admin', botAdmin: true,
  mentions: ['victim@s.whatsapp.net'], ...extra });

// Every command whose effect is admin-grade in a group.
const ADMIN_EFFECT = [
  '.kick @victim', '.add @victim', '.promote @victim', '.demote @victim',
  '.mute', '.unmute', '.lock', '.unlock', '.grouplock', '.groupunlock',
  '.setname Hacked', '.setdesc Hacked', '.grouplink', '.revoke', '.delete',
  '.warn @victim', '.resetwarn @victim', '.antilink kick', '.antibadword on',
  '.antitag on', '.antispam on', '.tagall hi', '.hidetag hi', '.clearchat',
  '.setwelcome hi', '.setgoodbye bye', '.antiforeign 234', '.approveall',
  '.rejectall', '.pin', '.unpin', '.kickall confirm', '.amute on',
  '.rules set hacked', '.worldpulse on', '.importpolicy fresh',
  '.mention all hi', '.ban @victim', '.fban @victim raid',
];
const OWNER_EFFECT = ['.broadcast hi', '.restart', '.sudo @victim', '.addowner @victim',
  '.mode self', '.prefix !'];

test('member cannot trigger any admin-effect command; admin and owner can', async () => {
  for (const text of ADMIN_EFFECT) {
    const p = make();
    // federation exists so .fban reaches its gate, not "no federation"
    await persona(p, '.federation create Guard', 'admin');
    const member = await persona(p, text, 'member');
    assert.ok(member, `${text}: member got silence`);
    assert.match(member.text, /admin|owner|federation/i,
      `${text}: member NOT refused: ${member.text.slice(0, 120)}`);
    assert.ok(!member.action && !(member.actions || []).length,
      `${text}: member produced an action`);
    const admin = await persona(p, text, 'admin');
    assert.ok(admin && !/^Admins only\.?$/i.test(admin.text.trim()),
      `${text}: admin refused: ${admin?.text?.slice(0, 120)}`);
    const owner = await persona(p, text, 'owner');
    assert.ok(owner && !/^(Admins|Owner) only\.?$/i.test(owner.text.trim()),
      `${text}: owner refused: ${owner?.text?.slice(0, 120)}`);
  }
});

test('owner-effect commands refuse member AND group admin', async () => {
  for (const text of OWNER_EFFECT) {
    const p = make();
    for (const who of ['member', 'admin']) {
      const r = await persona(p, text, who);
      assert.match(r.text, /owner/i, `${text}: ${who} not refused: ${r.text.slice(0, 100)}`);
      assert.ok(!r.action, `${text}: ${who} produced action`);
    }
  }
});

test('group-only admin commands refused in DM', async () => {
  const p = make();
  for (const text of ['.kick @victim', '.mute', '.antilink kick', '.tagall hi']) {
    const r = await p.handle({ from: 'admin@s.whatsapp.net', name: 'A',
      chat: 'admin@s.whatsapp.net', text, isGroup: false, isAdmin: true,
      botAdmin: false, mentions: ['victim@s.whatsapp.net'] });
    assert.match(r.text, /group/i, `${text} in DM: ${r.text.slice(0, 100)}`);
  }
});

test('.ban is LOCAL to the group; .fban is the separate federation command', async () => {
  const p = make();
  await persona(p, '.federation create Guard', 'admin');
  const code = p.db.federations[Object.keys(p.db.federations)[0]].code;
  await persona(p, `.federation join ${code}`, 'admin', { chat: 'g2@g.us' });
  const local = await persona(p, '.ban @victim', 'admin');
  assert.match(local.text, /local|this group/i);
  // Local ban does NOT escalate: victim can still speak in the other group.
  const other = await p.handle({ from: 'victim@s.whatsapp.net', name: 'V',
    chat: 'g2@g.us', text: '.ping', isGroup: true, isAdmin: false, botAdmin: true });
  assert.ok(other && !/fedban|fban/i.test(other.text), 'local ban leaked across groups');
  // …but is blocked in the banning group.
  const here = await p.handle({ from: 'victim@s.whatsapp.net', name: 'V',
    chat: 'g@g.us', text: '.ping', isGroup: true, isAdmin: false, botAdmin: true });
  assert.ok(!here || /ban/i.test(here.text), 'local ban not enforced locally');
  assert.ok(findCommand('fban') && findCommand('fedban') === findCommand('fban'));
  assert.ok(findCommand('unfban'));
});

test('fban safeguards: reason required, protected targets, expiry, log, appeal', async () => {
  const p = make();
  await persona(p, '.federation create Guard', 'admin');
  const noReason = await persona(p, '.fban @victim', 'admin');
  assert.match(noReason.text, /reason/i);
  const fedOwner = await persona(p, '.fban @admin raid', 'admin',
    { mentions: ['admin@s.whatsapp.net'] });
  assert.match(fedOwner.text, /cannot|protected/i);
  const timed = await persona(p, '.fban @victim 7d raid spam', 'admin');
  assert.match(timed.text, /7d|expires/i);
  const log = await persona(p, '.fedlog', 'admin');
  assert.match(log.text, /victim/);
  const appeal = await p.handle({ from: 'victim@s.whatsapp.net', name: 'V',
    chat: 'victim@s.whatsapp.net', text: '.fedappeal sorry, wrong person',
    isGroup: false, isAdmin: false, botAdmin: false });
  assert.match(appeal.text, /appeal/i);
  const list = await persona(p, '.fbanlist', 'admin');
  assert.match(list.text, /victim/);
  assert.match(list.text, /appeal/i);
});

test('.community lists what the bot can see, honestly', async () => {
  const p = make();
  const r = await persona(p, '.community', 'member');
  assert.ok(r.action?.type === 'communityList' || /community/i.test(r.text));
  const { formatCommunity } = await import('../src/useful.js');
  const out = formatCommunity([
    { jid: 'a@g.us', subject: 'Announcements', linkedParent: 'c@g.us', botAdmin: true, invite: 'https://chat.whatsapp.com/x' },
    { jid: 'b@g.us', subject: 'Galaxy', linkedParent: 'c@g.us', botAdmin: false },
    { jid: 'z@g.us', subject: 'Unrelated', linkedParent: null, botAdmin: true },
  ], 'g@g.us', 'c@g.us');
  assert.match(out, /Announcements/);
  assert.match(out, /Galaxy/);
  assert.doesNotMatch(out, /Unrelated/);
  assert.match(out, /only.*groups.*member|can.t see/i);
});
