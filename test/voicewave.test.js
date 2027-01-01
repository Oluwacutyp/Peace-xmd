import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { WAVE_DESIGNS, waveformFor, parseVoiceWave, buildAudioMessage,
  sendVoiceWaves, VOICEWAVE_COMMANDS, ETERNAL_SECONDS,
  oggOpusSeconds } from '../src/voicewave.js';

test('designs: 64-byte waveforms clamped 2..100, distinct shapes', () => {
  assert.ok(Object.keys(WAVE_DESIGNS).length >= 7);
  const seen = new Set();
  for (const name of Object.keys(WAVE_DESIGNS)) {
    const wf = waveformFor(name);
    assert.equal(wf.length, 64, name);
    assert.ok([...wf].every(v => v >= 2 && v <= 100), name);
    seen.add(wf.toString('hex'));
  }
  assert.equal(seen.size, Object.keys(WAVE_DESIGNS).length);
  // mound peaks centre, twin peaks off-centre
  const mound = waveformFor('mound');
  assert.ok(mound[31] > mound[0] && mound[32] > mound[63]);
});

test('parse: design, eternal/real, gallery bounded, junk teaches', () => {
  assert.deepEqual(parseVoiceWave(''), { designs: ['mound'], eternal: false });
  assert.deepEqual(parseVoiceWave('shango real'), { designs: ['shango'], eternal: false });
  const all = parseVoiceWave('all');
  assert.ok(all.designs.length >= 2 && all.designs.length <= 5, 'gallery capped at 5');
  assert.match(parseVoiceWave('banana').error, /voicewave/);
});

test('build: ptt + waveform + seconds trick, no mutation', () => {
  const prepared = { url: 'x', seconds: 3 };
  const am = buildAudioMessage(prepared, 'twin', true);
  assert.equal(am.ptt, true);
  assert.equal(am.mimetype, 'audio/ogg; codecs=opus');
  assert.equal(am.seconds, ETERNAL_SECONDS);
  assert.equal(am.waveform.length, 64);
  assert.equal(prepared.seconds, 3);
  assert.equal(buildAudioMessage(prepared, 'twin', false).seconds, 3);
});

test('send: prepare->generate->relay per design, paced, fallback honest', async () => {
  const calls = [];
  const r = await sendVoiceWaves({ chat: 'c@g.us', botJid: '1@s.whatsapp.net',
    ogg: Buffer.from('ogg'), designs: ['mound', 'twin'], eternal: false, paceMs: 0,
    prepare: async (m, o) => { calls.push(['prepare', m.ptt]); return { audioMessage: { seconds: 2 } }; },
    upload: async () => {}, generate: (c, m) => { calls.push(['gen', m.audioMessage.seconds]); return { message: m, key: { id: 'ID' + calls.length } }; },
    relay: async () => { calls.push(['relay']); } });
  assert.equal(r.mode, 'wave'); assert.equal(r.sent, 2);
  assert.deepEqual(calls.map(c => c[0]), ['prepare','gen','relay','gen','relay'], 'gallery uploads once');
  let fell = null;
  const r2 = await sendVoiceWaves({ chat: 'c', botJid: 'b', ogg: Buffer.from('x'),
    designs: ['mound'], eternal: false, paceMs: 0,
    prepare: async () => { throw new Error('boom'); }, upload: async () => {},
    generate: () => {}, relay: async () => {}, sendFallback: async w => { fell = w; } });
  assert.equal(r2.mode, 'fallback'); assert.match(fell, /boom/);
});

test('command + no hardcode/external inherited', () => {
  assert.equal(VOICEWAVE_COMMANDS[0].name, 'voicewave');
  const act = VOICEWAVE_COMMANDS[0].run({ arg: 'galaxy' });
  assert.equal(act.action.type, 'voiceWave');
  assert.deepEqual(act.action.designs, ['galaxy']);
  const junk = VOICEWAVE_COMMANDS[0].run({ arg: 'banana' });
  assert.match(junk.text, /voicewave/);
  assert.ok(junk.buttons.length >= 2);
  assert.ok(junk.buttons.every(b => b.label && !b.label.startsWith('.')));
  const src = fs.readFileSync(new URL('../src/voicewave.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /923196201575|silent-media|catbox|harwoldjosh/);
});

test('parse accumulates named designs; real seconds come from the ogg granule', async () => {
  assert.deepEqual(parseVoiceWave('mound twin mound').designs, ['mound', 'twin']);
  assert.ok(parseVoiceWave('all trident galaxy').designs.length <= 5);
  // synthetic ogg page: granule = 3s at 48kHz
  const page = Buffer.alloc(27);
  page.write('OggS', 0); page.writeBigInt64LE(144000n, 6);
  assert.equal(oggOpusSeconds(page), 3);
  assert.equal(oggOpusSeconds(Buffer.from('nope')), 0);
  assert.equal(buildAudioMessage({ seconds: 0 }, 'twin', false, 3).seconds, 3);
  // send path: real duration stamped, empty ogg falls back honestly
  let gen = null;
  const r = await sendVoiceWaves({ chat: 'c', botJid: 'b', ogg: page,
    designs: ['mound'], eternal: false, paceMs: 0,
    prepare: async () => ({ audioMessage: {} }), upload: async () => {},
    generate: (c, m) => { gen = m; return { message: m, key: { id: 'x' } }; },
    relay: async () => {} });
  assert.equal(r.mode, 'wave'); assert.equal(gen.audioMessage.seconds, 3);
  let fell = null;
  const r2 = await sendVoiceWaves({ chat: 'c', botJid: 'b', ogg: Buffer.alloc(0),
    designs: ['mound'], paceMs: 0, prepare: async () => ({}),
    upload: async () => {}, generate: () => {}, relay: async () => {},
    sendFallback: async w => { fell = w; } });
  assert.equal(r2.mode, 'fallback'); assert.match(fell, /no audio/);
});
