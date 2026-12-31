import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { EventEmitter } from 'node:events';
import { callTarget, placeFakeCall, stopFakeCall, fakeCallState } from '../src/fakecall.js';

test('target: sender normalized, group rings sender DM, self refused', () => {
  assert.equal(callTarget({ remoteJid: '2348000000000@s.whatsapp.net' }), '2348000000000@s.whatsapp.net');
  assert.equal(callTarget({ remoteJid: '120363@g.us', participant: '2348000000000:4@s.whatsapp.net' }),
    '2348000000000@s.whatsapp.net');
  assert.equal(callTarget({ remoteJid: '2348000000000@s.whatsapp.net', fromMe: true },
    { selfJid: '2348000000000:2@s.whatsapp.net' }), null);
});

function fakeVoip(log) {
  const call = new EventEmitter();
  call.status = 'offering'; call.id = 'CALL1';
  call.subscribe = p => { log.push(['subscribe', p.kind]); return { unsubscribe() {} }; };
  call.hangup = async () => { log.push(['hangup']); call.status = 'ended'; call.emit('state', { status: 'ended' }); };
  return {
    CallStatus: { Active: 'active', Ended: 'ended' },
    VideoPlayerStatus: { Idle: 'idle' }, AudioPlayerStatus: { Idle: 'idle' },
    createCallManager: () => ({ place: async (jid, opts) => { log.push(['place', jid, opts]); return call; } }),
    createVideoPlayer: () => { const p = new EventEmitter(); p.kind = 'video';
      p.play = r => log.push(['vplay', r]); p.stop = () => log.push(['vstop']); return p; },
    createAudioPlayer: () => { const p = new EventEmitter(); p.kind = 'audio';
      p.play = r => log.push(['aplay', r]); p.stop = () => log.push(['astop']); return p; },
    createVideoResource: (input, opts) => ({ input, opts, exists: fs.existsSync(input) }),
    createAudioResource: input => ({ input }),
    entersState: async (c, s) => { log.push(['enters', s]); c.status = 'active'; return c; },
    _call: call,
  };
}

test('place: rings sender video, loops H264 resource after answer, stop hangs up', async () => {
  const log = []; const voip = fakeVoip(log);
  const r = await placeFakeCall({ sock: { user: { id: '1:2@s.whatsapp.net' } },
    target: '2348000000000@s.whatsapp.net', videoBuf: Buffer.from('fake-mp4'), voip });
  assert.equal(r.ok, true); assert.equal(r.ringing, true);
  assert.deepEqual(log.find(e => e[0] === 'place'),
    ['place', '2348000000000@s.whatsapp.net', { video: true, fps: 15 }]);
  const v = log.find(e => e[0] === 'vplay')[1];
  assert.equal(v.exists, true);
  assert.deepEqual(v.opts.inputArgs, ['-stream_loop', '-1']);
  assert.equal(v.opts.width, 640); assert.equal(v.opts.height, 360);
  assert.ok(log.some(e => e[0] === 'aplay'));
  assert.equal(fakeCallState().active, true);
  const s = await stopFakeCall();
  assert.equal(s.ok, true); assert.ok(log.some(e => e[0] === 'hangup'));
  assert.equal(fakeCallState().active, false);
});

test('honest fallback: voip missing never claims ringing', async () => {
  const r = await placeFakeCall({ sock: {}, target: '2348000000000@s.whatsapp.net',
    videoBuf: Buffer.from('x'), loadVoip: async () => { throw new Error('Cannot find package baileys-voip'); } });
  assert.equal(r.ok, false); assert.equal(r.ringing, false);
  assert.match(r.error, /baileys-voip/);
});
