import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseAura, buildAuraVideoMessage, stripThumbArgs,
  sendAuraBanner, AURA_STYLES, AURABANNER_COMMANDS } from '../src/aurabanner.js';

test('parse: default aura, named styles, junk refused with doors', () => {
  assert.deepEqual(parseAura(''), { style: 'aura' });
  assert.deepEqual(parseAura('banner'), { style: 'banner' });
  assert.deepEqual(parseAura(' RIBBON '), { style: 'ribbon' });
  assert.match(parseAura('huge').error, /aurabanner/);
  assert.equal(AURA_STYLES.aura.width, 2000);
  assert.equal(AURA_STYLES.aura.height, 100);
});

test('wire shape: wide declared dims, strip thumb, no caption/sidecar', () => {
  const prepared = { url: 'u', mediaKey: Buffer.alloc(32),
    caption: 'drop me', streamingSidecar: Buffer.alloc(4),
    gifPlayback: true, width: 720, height: 720 };
  const thumb = Buffer.from([0xff, 0xd8, 0xff]);
  const vm = buildAuraVideoMessage(prepared, 'aura', thumb);
  assert.equal(vm.width, 2000); assert.equal(vm.height, 100);
  assert.equal(vm.mimetype, 'video/mp4');
  assert.equal(vm.gifPlayback, false);
  assert.deepEqual(Buffer.from(vm.jpegThumbnail), thumb);
  assert.ok(!('caption' in vm)); assert.ok(!('streamingSidecar' in vm));
  assert.equal(prepared.caption, 'drop me', 'prepared not mutated');
  const bare = buildAuraVideoMessage(prepared, 'ribbon', null);
  assert.equal(bare.height, 50); assert.ok(!('jpegThumbnail' in bare));
});

test('thumb args: exact strip geometry per style', () => {
  const a = stripThumbArgs('in.jpg', 'out.jpg', 'aura').join(' ');
  assert.match(a, /scale=800:40/); assert.match(a, /crop=800:40/);
  const b = stripThumbArgs('in.jpg', 'out.jpg', 'banner').join(' ');
  assert.match(b, /scale=800:100/);
});

test('send: prepare→generate→relay banner; failure falls back honest', async () => {
  const calls = [];
  const ok = await sendAuraBanner({
    chat: '1@g.us', botJid: '2:3@s.whatsapp.net',
    videoBuf: Buffer.from('vid'), stillBuf: null, style: 'aura',
    prepare: async (media, opts) => { calls.push(['prepare', media.mimetype, typeof opts.upload]);
      return { videoMessage: { url: 'u', caption: 'x', streamingSidecar: 1 } }; },
    upload: async () => {},
    generate: (chat, content, opts) => { calls.push(['gen', chat, content.videoMessage.width, opts.userJid]);
      return { message: content, key: { id: 'MID1' } }; },
    relay: async (chat, message, opts) => calls.push(['relay', chat, opts.messageId]),
    sendFallback: async () => calls.push(['fallback']),
  });
  assert.equal(ok.mode, 'banner'); assert.equal(ok.id, 'MID1');
  assert.deepEqual(calls.map(c => c[0]), ['prepare', 'gen', 'relay']);
  const bad = await sendAuraBanner({
    chat: '1@g.us', botJid: '2@s.whatsapp.net',
    videoBuf: Buffer.from('vid'), stillBuf: null, style: 'aura',
    prepare: async () => { throw new Error('upload died'); },
    upload: async () => {}, generate: () => ({}), relay: async () => {},
    sendFallback: async () => calls.push(['fallback']),
  });
  assert.equal(bad.mode, 'fallback');
  assert.match(bad.why, /upload died/);
  assert.equal(calls.at(-1)[0], 'fallback');
});

test('command registered, rich usage, no hardcode/external inherited', () => {
  assert.equal(AURABANNER_COMMANDS[0].name, 'aurabanner');
  const r = AURABANNER_COMMANDS[0].run({ arg: 'huge' });
  assert.match(r.text, /aurabanner/);
  assert.ok(r.buttons.length >= 2);
  const act = AURABANNER_COMMANDS[0].run({ arg: 'banner' });
  assert.equal(act.action.type, 'auraBanner');
  assert.equal(act.action.style, 'banner');
  const src = fs.readFileSync(new URL('../src/aurabanner.js', import.meta.url), 'utf8');
  assert.ok(!/923196201575|catbox|harwoldjosh|silent-media|fetch\(/.test(src),
    'no hardcoded number / external media inherited');
});
