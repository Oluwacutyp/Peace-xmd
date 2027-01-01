import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createDecipheriv, hkdfSync } from 'node:crypto';
import { parseEncComment, deriveCommentKey, encryptComment,
  extractQuotedTarget, sendEncComments, ENCCOMMENT_COMMANDS,
  MAX_COMMENTS } from '../src/enccomment.js';

test('parse: parent|comments bounded, quoted mode, usage errors', () => {
  assert.deepEqual(parseEncComment('Hello | first | second'),
    { mode: 'parent', parent: 'Hello', comments: ['first', 'second'] });
  assert.deepEqual(parseEncComment('just a comment'),
    { mode: 'quoted', parent: '', comments: ['just a comment'] });
  assert.match(parseEncComment('').error, /\.enccomment/);
  assert.match(parseEncComment('p | ' + 'x|'.repeat(9) + 'y').error, /at most/);
  assert.equal(MAX_COMMENTS, 5);
  assert.match(parseEncComment('x'.repeat(1001) + ' | c').error, /1000/);
  assert.match(parseEncComment('p | ' + 'y'.repeat(501)).error, /500/);
});

test('crypto: HKDF info shape + AES-256-GCM round-trip decrypts', () => {
  const secret = Buffer.alloc(32, 7);
  const key = deriveCommentKey({ secret, parentId: 'ABC123',
    parentAuthor: '111@s.whatsapp.net', commenter: '222@s.whatsapp.net' });
  const expect = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(32),
    Buffer.from('ABC123111@s.whatsapp.net222@s.whatsapp.netEnc Comment', 'utf8'), 32));
  assert.deepEqual(key, expect);
  const inner = Buffer.from('proto-bytes');
  const { encPayload, encIv } = encryptComment({ secret, parentId: 'ABC123',
    parentAuthor: '111@s.whatsapp.net', commenter: '222@s.whatsapp.net', inner });
  assert.equal(encIv.length, 12);
  const d = createDecipheriv('aes-256-gcm', key, encIv);
  d.setAuthTag(encPayload.subarray(-16));
  assert.deepEqual(Buffer.concat([d.update(encPayload.subarray(0, -16)), d.final()]), inner);
});

test('quoted target extraction finds secret + author, rejects secretless', () => {
  const secret = Buffer.alloc(32, 3);
  const msg = { message: { extendedTextMessage: { contextInfo: {
    stanzaId: 'PARENT1', participant: '111:4@s.whatsapp.net',
    quotedMessage: { conversation: 'hi',
      messageContextInfo: { messageSecret: secret } } } } } };
  const t = extractQuotedTarget(msg, '999@g.us');
  assert.equal(t.parentId, 'PARENT1');
  assert.equal(t.parentAuthor, '111@s.whatsapp.net');
  assert.deepEqual(Buffer.from(t.secret), secret);
  const bare = { message: { extendedTextMessage: { contextInfo: {
    stanzaId: 'X', participant: '111@s.whatsapp.net',
    quotedMessage: { conversation: 'hi' } } } } };
  assert.equal(extractQuotedTarget(bare, '999@g.us'), null);
  assert.equal(extractQuotedTarget({}, '999@g.us'), null);
});

const fakeDeps = () => {
  const relayed = [];
  let n = 0;
  return { relayed,
    proto: { Message: { encode: obj => ({ finish: () =>
      Buffer.from(JSON.stringify(obj, (k, v) =>
        Buffer.isBuffer(v) ? { buf: v.toString('base64') } : v)) }) } },
    generate: (chat, content) => ({ key: { id: 'ID' + (++n) }, message: content }),
    relay: async (chat, message, opts) => { relayed.push({ chat, message, opts }); },
    sleep: async () => {} };
};

test('send parent mode: parent carries secret, comments encCommentMessage', async () => {
  const deps = fakeDeps();
  const r = await sendEncComments({ chat: '999@g.us', botJid: '222:1@s.whatsapp.net',
    parent: 'Hello', comments: ['one', 'two'], ...deps });
  assert.equal(r.sent, 2);
  assert.equal(deps.relayed.length, 3);
  const [p, c1] = deps.relayed;
  assert.equal(p.message.conversation, 'Hello');
  assert.equal(Buffer.from(p.message.messageContextInfo.messageSecret).length, 32);
  const enc = c1.message.encCommentMessage;
  assert.equal(enc.targetMessageKey.id, r.parentId);
  assert.equal(enc.targetMessageKey.participant, '222@s.whatsapp.net');
  assert.equal(enc.targetMessageKey.fromMe, true);
  assert.equal(enc.encIv.length, 12);
  assert.ok(enc.encPayload.length > 16);
});

test('send quoted mode: no parent relayed, author is quoted sender', async () => {
  const deps = fakeDeps();
  const r = await sendEncComments({ chat: '999@g.us', botJid: '222@s.whatsapp.net',
    comments: ['reply'], target: { parentId: 'PARENT1',
      parentAuthor: '111@s.whatsapp.net', secret: Buffer.alloc(32, 3) }, ...deps });
  assert.equal(r.sent, 1);
  assert.equal(deps.relayed.length, 1);
  const enc = deps.relayed[0].message.encCommentMessage;
  assert.equal(enc.targetMessageKey.id, 'PARENT1');
  assert.equal(enc.targetMessageKey.participant, '111@s.whatsapp.net');
  assert.equal(enc.targetMessageKey.fromMe, false);
});

test('command: owner-only primary, action shape, rich usage, no hardcode', () => {
  assert.equal(ENCCOMMENT_COMMANDS.length, 1);
  const c = ENCCOMMENT_COMMANDS[0];
  assert.equal(c.name, 'enccomment');
  assert.equal(c.ownerOnly, true);
  const out = c.run({ arg: 'Hi | one | two' });
  assert.equal(out.action.type, 'encComment');
  assert.deepEqual(out.action.comments, ['one', 'two']);
  const usage = c.run({ arg: '' });
  assert.match(usage.text, /reply to a message/i);
  assert.ok(usage.buttons.length >= 1);
  const src = fs.readFileSync(new URL('../src/enccomment.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /923196201575|SILENT TECH|__stRepliesStop/);
});
