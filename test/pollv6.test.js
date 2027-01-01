import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePollArgs, buildPollV6, sendPollV6 } from '../src/pollv6.js';

test('parse flags', () => {
  const p = parsePollArgs('Best? | Jollof | Suya --hide --add --ends 24h --multi 2 --quote image');
  assert.equal(p.question, 'Best?'); assert.deepEqual(p.options, ['Jollof', 'Suya']);
  assert.equal(p.hide, true); assert.equal(p.add, true); assert.equal(p.endsMs, 86400000);
  assert.equal(p.selectable, 2); assert.equal(p.quoteImage, true);
  const d = parsePollArgs('Q? | A | B');
  assert.equal(d.hide, false); assert.equal(d.selectable, 1); assert.equal(d.endsMs, null);
  assert.equal(parsePollArgs('Q? | A | B --ends 30m').endsMs, 1800000);
  assert.equal(parsePollArgs('Q? | A').error.length > 0, true);
});

test('build V6 content with quoted image context', () => {
  const c = buildPollV6({ question: 'Q?', options: ['A', 'B'], hide: true, add: true,
    selectable: 1, endTime: 4102444800000, chat: '1@g.us', botJid: '9@s.whatsapp.net',
    quotedImage: { caption: 'line', fileSha256: Buffer.alloc(32) } });
  const v6 = c.pollCreationMessageV6;
  assert.equal(v6.name, 'Q?'); assert.equal(v6.hideParticipantName, true);
  assert.equal(v6.allowAddOption, true); assert.equal(v6.endTime, 4102444800000);
  assert.equal(v6.contextInfo.quotedMessage.imageMessage.caption, 'line');
  assert.equal(v6.contextInfo.participant, '9@s.whatsapp.net');
  assert.equal(c.messageContextInfo.messageSecret.length, 32);
});

test('send via relay with polltype meta, fallback normal poll', async () => {
  const calls = [];
  const sock = { user: { id: '9:1@s.whatsapp.net' },
    relayMessage: async (chat, content, opts) => calls.push(['relay', chat, content, opts]),
    sendMessage: async (chat, content) => calls.push(['send', chat, content]) };
  const r = await sendPollV6({ sock, chat: '1@g.us', poll: parsePollArgs('Q? | A | B --hide') });
  assert.equal(r.ok, true); assert.equal(calls[0][0], 'relay');
  assert.equal(calls[0][3].additionalNodes[0].attrs.polltype, 'creation');
  const bad = { user: { id: '9@s.whatsapp.net' },
    relayMessage: async () => { throw new Error('nope'); },
    sendMessage: async (chat, content) => calls.push(['fallback', content]) };
  // Plain poll never relays V6 (couldn't-load on Web/no-rollout
  // accounts): normal poll shape directly, even if relay is down.
  const r2 = await sendPollV6({ sock: bad, chat: '1@g.us', poll: parsePollArgs('Q? | A | B') });
  assert.equal(r2.ok, true); assert.equal(r2.v6, false);
  assert.equal(calls.at(-1)[1].poll.name, 'Q?');
  // Extended poll with relay down falls back to normal poll.
  const r3 = await sendPollV6({ sock: bad, chat: '1@g.us', poll: parsePollArgs('Q? | A | B --hide') });
  assert.equal(r3.ok, false); assert.equal(r3.fallback, true);
});
