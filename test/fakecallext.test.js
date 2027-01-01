import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { EventEmitter } from 'node:events';
import {
  parseFakeCallArgs, normalizeSettings, frameFor, videoFilter,
  fcUser, fcAddVideo, fcList, fcSelect, fcRemove, fcSettings,
  buildPrepareArgs, placeFakeCall, stopFakeCall, fakeCallHelp,
} from '../src/fakecall.js';

test('parse: subs, settings values, junk refused', () => {
  assert.equal(parseFakeCallArgs('').sub, 'call');
  assert.equal(parseFakeCallArgs('stop').sub, 'stop');
  assert.equal(parseFakeCallArgs('set').sub, 'set');
  assert.equal(parseFakeCallArgs('save my clip').name, 'my clip');
  assert.deepEqual(parseFakeCallArgs('use 2'), { sub: 'use', index: 2 });
  assert.deepEqual(parseFakeCallArgs('delete 1'), { sub: 'delete', index: 1 });
  assert.equal(parseFakeCallArgs('off').sub, 'off');
  assert.equal(parseFakeCallArgs('on').sub, 'on');
  assert.deepEqual(parseFakeCallArgs('mode voice'), { sub: 'mode', value: 'voice' });
  assert.deepEqual(parseFakeCallArgs('frame blur'), { sub: 'frame', value: 'blur' });
  assert.deepEqual(parseFakeCallArgs('speed 1.5'), { sub: 'speed', value: 1.5 });
  assert.deepEqual(parseFakeCallArgs('loop off'), { sub: 'loop', value: false });
  assert.deepEqual(parseFakeCallArgs('mute on'), { sub: 'mute', value: true });
  assert.deepEqual(parseFakeCallArgs('duration 120'), { sub: 'duration', value: 120 });
  assert.deepEqual(parseFakeCallArgs('zoom 1.4'), { sub: 'zoom', value: 1.4 });
  assert.deepEqual(parseFakeCallArgs('pos top'), { sub: 'pos', value: 'top' });
  assert.equal(parseFakeCallArgs('preview').sub, 'preview');
  assert.equal(parseFakeCallArgs('list').sub, 'list');
  assert.equal(parseFakeCallArgs('settings').sub, 'settings');
  assert.ok(parseFakeCallArgs('banana').error);
  assert.ok(parseFakeCallArgs('speed 99').error);
  assert.ok(parseFakeCallArgs('frame wobble').error);
});

test('settings: defaults smart/no-stretch, clamps', () => {
  const s = normalizeSettings({});
  assert.equal(s.enabled, true);
  assert.equal(s.mode, 'video');
  assert.equal(s.frame, 'smart');
  assert.equal(s.speed, 1);
  assert.equal(s.loop, true);
  assert.equal(s.mute, false);
  assert.equal(normalizeSettings({ speed: 99 }).speed, 2);
  assert.equal(normalizeSettings({ speed: 0.01 }).speed, 0.5);
  assert.equal(normalizeSettings({ frame: 'nope' }).frame, 'smart');
  assert.equal(normalizeSettings({ durationSec: 99999 }).durationSec, 3600);
});

test('smart framing: portrait source gets portrait frame, never blind stretch', () => {
  const portrait = { width: 720, height: 1280 };
  const f = frameFor(portrait, normalizeSettings({}));
  assert.deepEqual([f.width, f.height], [360, 640]);
  const vf = videoFilter(portrait, normalizeSettings({}));
  assert.match(vf, /force_original_aspect_ratio=increase/);
  assert.match(vf, /crop=360:640/);
  assert.doesNotMatch(vf, /^scale=360:640,/); // not a bare stretch
  const land = frameFor({ width: 1920, height: 1080 }, normalizeSettings({}));
  assert.deepEqual([land.width, land.height], [640, 360]);
  const sq = frameFor({ width: 800, height: 800 }, normalizeSettings({}));
  assert.deepEqual([sq.width, sq.height], [480, 480]);
  // fit = letterbox pad, fill = crop, blur = blurred bg, stretch explicit only
  assert.match(videoFilter(portrait, normalizeSettings({ frame: 'fit' })), /pad=640:360/);
  assert.match(videoFilter(portrait, normalizeSettings({ frame: 'fill' })), /crop=640:360/);
  assert.match(videoFilter(portrait, normalizeSettings({ frame: 'blur' })), /gblur/);
  assert.match(videoFilter(portrait, normalizeSettings({ frame: 'stretch' })), /^scale=640:360/);
  // zoom + pos move the crop window
  const z = videoFilter(portrait, normalizeSettings({ frame: 'fill', zoom: 1.5, pos: 'top' }));
  assert.match(z, /crop=/);
});

test('library: per-user persistent metadata, select/delete, caps', () => {
  const db = {};
  const u = fcUser(db, '2348000000000@s.whatsapp.net');
  const a = fcAddVideo(db, '2348000000000@s.whatsapp.net',
    { name: 'veo', file: 'x/a.mp4', width: 720, height: 1280, durationSec: 8, bytes: 100 });
  assert.equal(a.ok, true);
  assert.equal(fcList(db, '2348000000000@s.whatsapp.net').videos.length, 1);
  assert.equal(fcList(db, '2348000000000@s.whatsapp.net').selectedId, a.video.id);
  assert.equal(fcList(db, '111@s.whatsapp.net').videos.length, 0); // isolation
  const b = fcAddVideo(db, '2348000000000@s.whatsapp.net',
    { name: 'two', file: 'x/b.mp4', width: 640, height: 360, durationSec: 5, bytes: 100 });
  assert.equal(fcSelect(db, '2348000000000@s.whatsapp.net', 1).ok, true);
  assert.equal(fcList(db, '2348000000000@s.whatsapp.net').selectedId, a.video.id);
  assert.equal(fcRemove(db, '2348000000000@s.whatsapp.net', 1).ok, true);
  assert.equal(fcList(db, '2348000000000@s.whatsapp.net').videos.length, 1);
  assert.equal(fcList(db, '2348000000000@s.whatsapp.net').selectedId, b.video.id);
  assert.equal(fcRemove(db, '2348000000000@s.whatsapp.net', 9).ok, false);
  const s = fcSettings(db, '2348000000000@s.whatsapp.net', { frame: 'blur', enabled: false });
  assert.equal(s.frame, 'blur'); assert.equal(s.enabled, false);
  assert.equal(u.settings.frame, 'blur');
});

test('prepare args: bounded ffmpeg, speed, mute, preview cap', () => {
  const s = normalizeSettings({ speed: 1.5 });
  const args = buildPrepareArgs({ input: 'in.mp4', outVideo: 'v.mp4', outAudio: 'a.wav',
    source: { width: 720, height: 1280 }, settings: s, hasAudio: true });
  const flat = args.join(' ');
  assert.match(flat, /-threads 1/);
  assert.match(flat, /setpts=PTS\/1\.5/);
  assert.match(flat, /atempo=1\.5/);
  assert.match(flat, /crop=360:640/);
  const muted = buildPrepareArgs({ input: 'in.mp4', outVideo: 'v.mp4', outAudio: 'a.wav',
    source: { width: 720, height: 1280 }, settings: normalizeSettings({ mute: true }), hasAudio: true });
  assert.equal(muted.audio, null);
  const prev = buildPrepareArgs({ input: 'in.mp4', outVideo: 'v.mp4', outAudio: 'a.wav',
    source: { width: 720, height: 1280 }, settings: s, hasAudio: true, previewSec: 3 });
  assert.match(prev.video.join(' '), /-t 3/);
});

function fakeVoip(log) {
  const call = new EventEmitter();
  call.status = 'offering'; call.id = 'CALL2';
  call.subscribe = p => { log.push(['subscribe', p.kind]); return { unsubscribe() {} }; };
  call.hangup = async () => { log.push(['hangup']); call.status = 'ended'; call.emit('state', { status: 'ended' }); };
  return {
    CallStatus: { Active: 'active', Ended: 'ended' },
    AudioPlayerStatus: { Idle: 'idle' },
    createCallManager: () => ({ place: async (jid, opts) => { log.push(['place', jid, opts]); return call; } }),
    createVideoPlayer: () => { const p = new EventEmitter(); p.kind = 'video';
      p.play = r => log.push(['vplay', r]); p.stop = () => log.push(['vstop']); return p; },
    createAudioPlayer: () => { const p = new EventEmitter(); p.kind = 'audio';
      p.play = r => log.push(['aplay', r]); p.stop = () => log.push(['astop']); return p; },
    createVideoResource: (input, opts) => ({ input, opts }),
    createAudioResource: input => ({ input }),
    entersState: async c => { c.status = 'active'; return c; },
  };
}

test('voice mode: places audio-only call, no video player', async () => {
  const log = [];
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fc-test-'));
  const audioFile = path.join(dir, 'a.wav'); fs.writeFileSync(audioFile, 'x');
  const r = await placeFakeCall({ sock: {}, target: '2348000000000@s.whatsapp.net',
    mode: 'voice', audioFile, voip: fakeVoip(log), loop: false });
  assert.equal(r.ok, true);
  assert.deepEqual(log.find(e => e[0] === 'place')[2], { video: false, fps: 15 });
  assert.ok(!log.some(e => e[0] === 'vplay'));
  assert.ok(log.some(e => e[0] === 'aplay'));
  await stopFakeCall();
  fs.rmSync(dir, { recursive: true, force: true });
});

test('help names every door', () => {
  const h = fakeCallHelp(normalizeSettings({}), { videos: [], selectedId: null });
  for (const w of ['set', 'list', 'use', 'delete', 'preview', 'on', 'off',
    'mode voice', 'frame', 'speed', 'loop', 'mute', 'duration', 'zoom', 'pos', 'stop'])
    assert.match(h, new RegExp(w.replace(' ', '\\s')));
});
