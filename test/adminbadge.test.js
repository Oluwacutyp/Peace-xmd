import { test } from 'node:test';
import assert from 'node:assert/strict';
import { proto } from '@whiskeysockets/baileys';
import { buildAdminBadge, parseAdminBadge, goldLabel } from '../src/adminbadge.js';
import { COMMANDS } from '../src/commands.js';

test('proto native: MemberLabel.showAdminBadge field 3, type 30', () => {
  const bytes = proto.MemberLabel.encode({ label: 'PEACE', labelTimestamp: 123, showAdminBadge: true }).finish();
  assert.equal(Buffer.from(bytes).toString('hex'), '0a055045414345107b1801'); // 18 01 = field 3 varint true
  assert.equal(proto.Message.ProtocolMessage.Type.GROUP_MEMBER_LABEL_CHANGE, 30);
});

test('buildAdminBadge round-trips through proto.Message, meta node member_tag', () => {
  const { message, options } = buildAdminBadge({ on: true, label: 'PEACE', timestamp: 123 });
  const decoded = proto.Message.decode(proto.Message.encode(message).finish());
  assert.equal(decoded.protocolMessage.type, 30);
  assert.equal(decoded.protocolMessage.memberLabel.label, 'PEACE');
  assert.equal(decoded.protocolMessage.memberLabel.showAdminBadge, true);
  assert.deepEqual(options.additionalNodes,
    [{ tag: 'meta', attrs: { tag_reason: 'user_update', appdata: 'member_tag' }, content: undefined }]);
  const off = buildAdminBadge({ on: false, label: 'PEACE', timestamp: 123 });
  assert.equal(proto.Message.decode(proto.Message.encode(off.message).finish())
    .protocolMessage.memberLabel.showAdminBadge, false);
});

test('label capped 30 chars like Baileys updateMemberLabel, empty label allowed (removes tag)', () => {
  assert.equal(buildAdminBadge({ label: 'x'.repeat(40) }).message.protocolMessage.memberLabel.label.length, 30);
  assert.equal(buildAdminBadge({ label: '' }).message.protocolMessage.memberLabel.label, '');
});

test('parseAdminBadge: on/off + configurable label', () => {
  assert.deepEqual(parseAdminBadge(''), { on: true, label: undefined });
  assert.deepEqual(parseAdminBadge('off'), { on: false, label: undefined });
  assert.deepEqual(parseAdminBadge('on GOLD BOSS'), { on: true, label: '👑 𝔅𝔒𝔖𝔖 ✨' });
  assert.deepEqual(parseAdminBadge('BIG BOSS'), { on: true, label: 'BIG BOSS' });
});

test('command .adminbadge owner-only group-only emits action', async () => {
  const c = COMMANDS.find(x => x.name === 'adminbadge');
  assert.ok(c && c.ownerOnly && c.groupOnly);
  const r = await c.run({ arg: 'on BOSS', args: ['on', 'BOSS'] });
  assert.equal(r.action.type, 'adminbadge');
  assert.equal(r.action.on, true);
  assert.equal(r.action.label, 'BOSS');
});

test('gold preset: crown + fraktur + sparkle, fits 30 code points', () => {
  assert.deepEqual(parseAdminBadge('gold'), { on: true, label: '👑 𝔓𝔈𝔄ℭ𝔈 ✨' });
  assert.equal(parseAdminBadge('gold DEVON').label, '👑 𝔇𝔈𝔙𝔒𝔑 ✨');
  assert.equal(parseAdminBadge('crown BOSS').label, '👑 BOSS 👑');
  assert.ok([...goldLabel('A'.repeat(40))].length <= 30);
  const lbl = buildAdminBadge({ label: '👑'.repeat(40) }).message.protocolMessage.memberLabel.label;
  assert.equal([...lbl].length, 30); // no split surrogate pairs
});
