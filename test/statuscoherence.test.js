import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { parseStatusReaction, recordStatusReaction }
  from '../src/statusreact.js';
import { handleStatusAuto, statusAutoReport } from '../src/statusauto.js';

const OWNER = 'owner@s.whatsapp.net';
const G = '120363111222333@g.us';
const mk = () => new Peace({ owner: OWNER, rng: () => 0.1 });
const say = (p, text, chat = OWNER, extra = {}) =>
  p.handle({ from: OWNER, name: 'Peace', chat, text, ...extra });
const btns = r => (r.buttons || []).map(b => b.id);

test('strict doors: extra/bogus words change nothing, status reads state', async () => {
  const p = mk();
  for (const t of ['.autostatus on extra', '.autostatus bogus',
      '.autoview on extra', '.autolike on extra', '.autolike 🔥 extra',
      '.autolike bogus', '.gcpresence typing extra', '.gcpresence bogus',
      '.stealth on extra']) {
    const r = await say(p, t);
    assert.match(r.text, /nothing changed/, t);
  }
  const s = p.db.settings;
  assert.ok(!s.autostatus && !s.autoview && !s.autolike
    && !s.gcpresence && !s.stealth, 'no state moved');
  // status doors are real and offer only the opposite toggle
  let r = await say(p, '.autoview status');
  assert.match(r.text, /off/); assert.equal(btns(r)[0], '.autoview on');
  assert.ok(!btns(r).includes('.autoview off'));
  r = await say(p, '.autolike status');
  assert.ok(btns(r).includes('.autolike on'));
  r = await say(p, '.gcpresence status');
  assert.deepEqual(btns(r).slice(0, 2).sort(),
    ['.gcpresence recording', '.gcpresence typing']);
  r = await say(p, '.stealth status');
  assert.equal(btns(r)[0], '.stealth on');
  r = await say(p, '.autostatus status');
  assert.equal(btns(r)[0], '.autostatus on');
  assert.ok(!btns(r).includes('.autostatus off'));
  // happy paths still work, opposite-only doors
  r = await say(p, '.autostatus on');
  assert.equal(s.autoview, true); assert.equal(s.autolike, true);
  assert.deepEqual(btns(r).slice(0, 2), ['.autostatus off', '.autostatus status']);
  r = await say(p, '.gcpresence typing');
  assert.equal(s.gcpresence, 'composing');
  assert.ok(!btns(r).includes('.gcpresence typing'));
  assert.ok(!btns(r).some(b => /gcpresence (on|status)/.test(b)));
});

test('antigst strict + status, groupstatus target/cap honesty', async () => {
  const p = mk();
  const grp = { isGroup: true, botAdmin: true };
  let r = await say(p, '.antigst on extra', G, grp);
  assert.match(r.text, /nothing changed/);
  assert.ok(!p.db.groups[G]?.antigst);
  r = await say(p, '.antigst status', G, grp);
  assert.match(r.text, /off/); assert.equal(btns(r)[0], '.antigst on');
  r = await say(p, '.antigst on', G, grp);
  assert.equal(p.db.groups[G].antigst, true);
  assert.deepEqual(btns(r).slice(0, 2), ['.antigst off', '.antigst status']);
  // DM groupstatus: junk target refused, colour-only word is text,
  // real colour suffix still parses, over-cap refused not truncated
  r = await say(p, '.groupstatus 123@g.us hi');
  assert.ok(!r.action);
  r = await say(p, `.groupstatus ${G} purple`);
  assert.equal(r.action?.text, 'purple');
  r = await say(p, `.groupstatus ${G} Galaxy purple`);
  assert.equal(r.action?.text, 'Galaxy');
  r = await say(p, '.groupstatus ' + 'x'.repeat(701), G, { isGroup: true });
  assert.ok(!r.action); assert.match(r.text, /700/);
  r = await say(p, '.groupstatus Galaxy rising purple', G, { isGroup: true });
  assert.equal(r.action?.type, 'groupStatus');
  assert.match(r.text, /posted/);
});

test('status text/caption caps refuse, never truncate-post', async () => {
  const p = mk();
  let r = await say(p, '.poststatus ' + 'x'.repeat(701));
  assert.ok(!r.action); assert.match(r.text, /700/);
  r = await say(p, '.poststatus hello');
  assert.equal(r.action?.type, 'status');
  r = await say(p, '.statusreact 🔥 ' + 'x'.repeat(701));
  assert.ok(!r.action); assert.match(r.text, /700/);
  r = await say(p, '.statusreact 🔥 hi');
  assert.equal(r.action?.type, 'statusreact');
});

test('presence: corrupt scope never renders, stealth keeps last-set true', async () => {
  const p = mk();
  await say(p, '.presence online');
  await say(p, '.stealth on');
  let r = await say(p, '.presence status');
  assert.match(r.text, /last set to \*unavailable\*/);
  await say(p, '.stealth off');
  r = await say(p, '.presence status');
  assert.match(r.text, /last set to \*online\*/);
  p.db.settings.presence = { value: 'online',
    scope: 'x'.repeat(500) + ' 2348000000002@s.whatsapp.net' };
  r = await say(p, '.presence status');
  assert.ok(!r.text.includes('@s.whatsapp.net'));
  assert.ok(r.text.length < 400);
});

test('statusauto: corrupt seen survives, future skipped, report names not JIDs', async () => {
  const sock = { sendReceipt: async () => {}, sendMessage: async () => {} };
  const msg = id => ({ key: { remoteJid: 'status@broadcast',
      participant: '2348000000002@s.whatsapp.net', id },
    message: { conversation: 'hi' },
    messageTimestamp: Date.now() / 1000 });
  const db = { settings: { autostatus: true },
    statusAuto: { seen: 'junk-string', last: null } };
  const out = await handleStatusAuto({ sock, db, msg: msg('S1'),
    type: 'notify', log: () => {} });
  assert.equal(out.viewed, true);
  assert.ok(Array.isArray(db.statusAuto.seen));
  const future = msg('S2');
  future.messageTimestamp = (Date.now() + 7 * 86400e3) / 1000;
  const out2 = await handleStatusAuto({ sock,
    db: { settings: { autostatus: true } }, msg: future,
    type: 'notify', log: () => {} });
  assert.equal(out2.skipped, 'future');
  const report = statusAutoReport({ settings: { autostatus: true,
      statusReactMode: 'junkmode' },
    users: { '2348000000002@s.whatsapp.net': { name: 'Stephanie' } },
    statusAuto: { last: { from: '2348000000002@s.whatsapp.net',
      viewed: true, reacted: '🔥', type: 'notify',
      errors: ['view(2348000000002@s.whatsapp.net): boom'] } } });
  assert.match(report, /Stephanie/);
  assert.ok(!report.includes('@s.whatsapp.net'));
  assert.match(report, /\(content\)/);
  const report2 = statusAutoReport({ settings: {},
    statusAuto: { last: 'junk' } });
  assert.match(report2, /no status processed yet/);
});

test('status reactions: junk never records or notifies', () => {
  const base = { key: { remoteJid: 'status@broadcast',
    participant: '2348000000002@s.whatsapp.net' } };
  assert.equal(parseStatusReaction({ ...base, message: {
    statusStickerInteractionMessage: { key: { id: 'S' },
      stickerKey: 'x'.repeat(500), type: 1 } } }), null);
  assert.equal(parseStatusReaction({ ...base, message: {
    statusStickerInteractionMessage: { key: { id: 'S' },
      stickerKey: '🔥', type: 99 } } }), null);
  assert.equal(parseStatusReaction({ ...base, message: {
    reactionMessage: { key: { id: 'S' }, text: 'hello world' } } }), null);
  assert.equal(parseStatusReaction({
    key: { remoteJid: 'status@broadcast', participant: '120363@g.us' },
    message: { reactionMessage: { key: { id: 'S' }, text: '🔥' } } }), null);
  const ok = parseStatusReaction({ ...base, message: {
    statusStickerInteractionMessage: { key: { id: 'S' },
      stickerKey: '🔥', type: 1 } } });
  assert.equal(ok.emoji, '🔥'); assert.equal(ok.kind, 'sticker');
  const db = {};
  recordStatusReaction(db, { from: 'a@s.whatsapp.net', emoji: '🔥',
    statusId: 'S', kind: 'sticker', evil: 'x'.repeat(5000) });
  assert.equal(db.statusReactions[0].evil, undefined);
});

test('adapter wiring: confirm-after claims, honest throws, bounded fanout', () => {
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url),
    'utf8');
  assert.match(wa, /'status', 'statusreact', 'groupStatus', 'presence'/);
  assert.ok(!/SILENT_ACTION_FAIL = new Set\(\['deleteCurrent', 'restart',\s*'presence'/.test(wa));
  assert.match(wa, /throw new Error\('reaction emoji not usable'\)/);
  assert.match(wa, /throw new Error\('group status needs text or quoted media'\)/);
  assert.match(wa, /throw new Error\('group status target is not a group'\)/);
  assert.ok(!wa.includes('statusJidList: Object.keys(peace.db.users)'));
  assert.match(wa, /delete peace\.db\.settings\.presence/);
});
