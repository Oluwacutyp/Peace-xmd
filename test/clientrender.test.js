// Client-side rendering shapes (research 2027-01-01): what Android/
// iPhone/Web actually render, not what the proto allows.
// - biz node: native_flow v=9 name=mixed (generic buttons); without
//   v9 recipients accept the message and show NO buttons. Private
//   chats also carry bot biz_bot=1.
// - viewOnce-wrapped interactive: blocked on Web/iOS, couldn't-load
//   live. Unwrapped interactiveMessage renders everywhere.
// - nativeFlowMessage messageVersion=1 or Web shows placeholder.
// - Voice notes: WA records mono Ogg Opus 16kHz, 60ms packets;
//   iPhone refuses ffmpeg 48kHz / 20ms-frame files.
// - Plain poll = V3; V6 (hide/add/ends) shows couldn't-load on
//   accounts without the rollout.
// - Product list resolves ids against the real business catalog;
//   invented showcase ids render as broken placeholder tiles.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BIZ_INTERACTIVE_NODES, bizNodesFor, nativeCardContent } from '../src/nativecard.js';
import { interactiveContent } from '../src/buttons.js';
import { sendPollV6 } from '../src/pollv6.js';
import { sendProductList } from '../src/products.js';

test('biz node is v9 mixed, private adds bot node', () => {
  const nf = BIZ_INTERACTIVE_NODES[0].content[0].content[0];
  assert.equal(nf.attrs.v, '9');
  assert.equal(nf.attrs.name, 'mixed');
  const priv = bizNodesFor('2348065574087@s.whatsapp.net');
  assert.ok(priv.some(n => n.tag === 'bot' && n.attrs.biz_bot === '1'));
  const group = bizNodesFor('120363000000000000@g.us');
  assert.ok(!group.some(n => n.tag === 'bot'));
});

test('native card content unwrapped, messageVersion 1', () => {
  const c = nativeCardContent({ text: 'body', buttons: ['.ping'] },
    { imageMessage: { mimetype: 'image/jpeg' } });
  assert.ok(!c.viewOnceMessage, 'no viewOnce wrapper');
  assert.equal(c.interactiveMessage.nativeFlowMessage.messageVersion, 1);
  assert.equal(c.interactiveMessage.header.hasMediaAttachment, true);
});

test('proto interactiveContent carries messageVersion 1', () => {
  const c = interactiveContent('body', ['.ping']);
  assert.equal(c.interactiveMessage.nativeFlowMessage.messageVersion, 1);
});

test('voicewave encodes WA voice shape 16kHz 60ms packets', () => {
  const src = fs.readFileSync(new URL('../src/voicewave.js', import.meta.url), 'utf8');
  assert.ok(!src.includes('48000'), 'no 48kHz voice encode');
  assert.match(src, /16000/);
  assert.match(src, /frame_duration.*60|60.*frame_duration/);
});

test('plain poll sends normal poll, V6 only for extended', async () => {
  const calls = [];
  const sock = { user: { id: '2348083508163:1@s.whatsapp.net' },
    relayMessage: async () => calls.push('relay'),
    sendMessage: async (c, m) => { calls.push(m.poll ? 'poll' : 'other'); return { key: { id: 'x' } }; } };
  const plain = await sendPollV6({ sock, chat: '1@g.us',
    poll: { question: 'Q?', options: ['A', 'B'], selectable: 1 } });
  assert.equal(plain.v6, false);
  assert.deepEqual(calls, ['poll']);
  calls.length = 0;
  const ext = await sendPollV6({ sock, chat: '1@g.us',
    poll: { question: 'Q?', options: ['A', 'B'], selectable: 1, hide: true } });
  assert.equal(ext.v6, true);
  assert.deepEqual(calls, ['relay']);
});

test('showcase products never relay fake catalog ids', async () => {
  const calls = [];
  const sock = { user: { id: '2348083508163:1@s.whatsapp.net' },
    getCatalog: async () => ({ products: [] }),
    relayMessage: async () => calls.push('relay'),
    sendMessage: async () => { calls.push('text'); return { key: { id: 'x' } }; } };
  const r = await sendProductList({ sock, chat: '1@g.us',
    generate: () => ({ key: { id: 'y' }, message: {} }) });
  assert.deepEqual(calls, ['text']);
  assert.equal(r.ok, false);
  assert.equal(r.fallback, true);
});

test('docthumb inline thumb budget fits client preview', () => {
  const src = fs.readFileSync(new URL('../src/docthumb.js', import.meta.url), 'utf8');
  assert.ok(!src.includes('64 * 1024'), '64KB inline thumb too big');
  assert.match(src, /16 \* 1024/);
});
