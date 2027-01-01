import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseAura, sendAuraBanners, AURABANNER_COMMANDS } from '../src/aurabanner.js';
import { Peace } from '../src/engine.js';

test('aurabanner all/gallery/multi coherent with voicewave/docthumb', () => {
  assert.deepEqual(parseAura('all').styles, ['aura','banner','ribbon']);
  assert.deepEqual(parseAura('gallery ribbon').styles, ['aura','banner','ribbon']);
  assert.deepEqual(parseAura('ribbon aura').styles, ['ribbon','aura']);
  assert.deepEqual(parseAura('aura aura'), { style: 'aura' });
  assert.match(parseAura('all huge').error, /all/);
  const r = AURABANNER_COMMANDS[0].run({ arg: 'all' });
  assert.deepEqual(r.action.styles, ['aura','banner','ribbon']);
  const bad = AURABANNER_COMMANDS[0].run({ arg: 'huge' });
  assert.ok(bad.buttons.some(b => b.id === '.aurabanner all'));
});

test('aura gallery sequential, partial honest, one fallback only', async () => {
  const relays = []; let fallbacks = 0;
  const deps = ok => ({
    chat: '1@g.us', botJid: '2@s.whatsapp.net',
    videoBuf: Buffer.from('vid'), stillBuf: null,
    prepare: async () => ({ videoMessage: { url: 'u' } }),
    upload: async () => {},
    generate: (chat, content) => ({ message: content, key: { id: 'M' + content.videoMessage.height } }),
    relay: async (chat, msg) => { relays.push(msg.videoMessage.height);
      if (!ok(msg.videoMessage.height)) throw new Error('relay died'); },
    sendFallback: async () => { fallbacks++; },
    makeThumb: async () => null,
  });
  const all = await sendAuraBanners({ styles: ['aura','banner','ribbon'], ...deps(() => true) });
  assert.equal(all.mode, 'banner'); assert.equal(all.sent, 3);
  assert.deepEqual(relays, [100, 250, 50]); assert.equal(fallbacks, 0);
  const part = await sendAuraBanners({ styles: ['aura','banner'], ...deps(h => h === 100) });
  assert.equal(part.mode, 'partial'); assert.equal(part.sent, 1); assert.equal(fallbacks, 0);
  const none = await sendAuraBanners({ styles: ['aura','banner','ribbon'], ...deps(() => false) });
  assert.equal(none.mode, 'fallback'); assert.equal(none.sent, 0); assert.equal(fallbacks, 1);
});

test('protocol doors: bare/bogus coherent, no fake posting/search', async () => {
  const p = new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5 });
  const say = (text, extra = {}) => p.handle({ from: 'owner@s.whatsapp.net',
    name: 'Ada', chat: 'g@g.us', text, isGroup: true, ...extra });
  const gs = await say('.groupstatus');
  assert.ok(!gs.action, 'bare groupstatus must not claim posting');
  assert.match(gs.text, /Try: \.groupstatus Galaxy rising purple/);
  assert.ok(gs.buttons.some(b => b.id === '.groupstatus Galaxy rising purple'));
  const gsQ = await say('.groupstatus', { quotedFrom: 'a@s.whatsapp.net' });
  assert.equal(gsQ.action?.type, 'groupStatus', 'quoted media bare still posts');
  const sr = await say('.statusreact');
  assert.ok(sr.buttons.some(b => b.id === '.statusreact 🔥 Galaxy rising'));
  assert.ok(!sr.buttons.some(b => ['.setprefix','.anticall','.broadcast'].includes(b.id)));
  const enc = await say('.enccomment');
  assert.ok(enc.buttons.some(b => b.id === '.enccomment Galaxy thread | first comment'),
    'pipe Try button survives nextactions');
  const prod = await say('.products boguszz');
  assert.ok(!prod.action); assert.match(prod.text, /not searched/);
  assert.ok(prod.buttons.some(b => b.id === '.products'));
  assert.ok(!prod.buttons.some(b => /takes no argument/.test(b.id)));
  const prodOk = await say('.products');
  assert.equal(prodOk.action?.type, 'products');
});

test('adapter wiring: gallery sender, census untouched surface', () => {
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /sendAuraBanners\(\{/);
  assert.match(wa, /styles: action\.styles/);
  assert.match(wa, /r\.mode === 'partial'/);
});
