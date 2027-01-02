// Next89 probe: fakecall library exact shapes.
// Junk videos (10000 entries, objects, 5000-char names,
// absurd dimensions, arbitrary file paths) walled
// .fakecall list/settings with undefined/[object Object],
// blocked .fakecall set forever (library "full" of junk),
// and a junk file/audioFile path was what delete/preview/
// call would unlink/read. Exact generated shapes only:
// <=5 videos, 8-hex id deduped, writer-sanitized name,
// file = .../fakecall/<user-hash>/<id>.mp4, bounded
// dimensions/duration/bytes, selectedId in-list,
// audioFile = .../fakecall/<user-hash>/soundtrack.bin.
// Real records kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import path from 'node:path';
import { fcUser, fcList, fcAddVideo, fcRemove, fcDir,
  fakeCallListCard, fakeCallHelp, normalizeSettings }
  from '../src/fakecall.js';
const JID = '2348000000000@s.whatsapp.net';
const realFile = id => path.join(fcDir(JID), id + '.mp4');
const shapeOk = v => /^[0-9a-f]{8}$/.test(v.id)
  && typeof v.name === 'string' && v.name.length <= 40
  && v.file === realFile(v.id)
  && Number.isFinite(v.width) && v.width >= 0 && v.width <= 16384
  && Number.isFinite(v.height) && v.height >= 0 && v.height <= 16384
  && Number.isFinite(v.durationSec) && v.durationSec >= 0
  && v.durationSec <= 86400
  && Number.isFinite(v.bytes) && v.bytes >= 0
  && v.bytes <= 20 * 1024 * 1024
  && typeof v.hasAudio === 'boolean';

test('doorjunk30: junk library never walls/blocks/points outside', () => {
  const db = { fakecall: { users: { [JID]: {
    videos: [
      { id: 'abcd1234', name: 'x'.repeat(5000), file: '/etc/passwd',
        width: 1e18, height: 'banana', durationSec: 1e18,
        bytes: 1e18, hasAudio: 'yes' },
      'banana', null, 42, { name: { evil: 1 } },
      ...Array.from({ length: 10000 }, (_, i) => ({
        id: 'deadbeef', name: 'junk' + i, file: '/etc/shadow',
        width: 640, height: 360, durationSec: 5, bytes: 10 }))],
    selectedId: { evil: 1 }, audioFile: '/etc/passwd',
  } } } };
  const lib = fcList(db, JID);
  assert.ok(lib.videos.length <= 5,
    'videos kept: ' + lib.videos.length);
  assert.ok(lib.videos.every(shapeOk),
    'shapes: ' + JSON.stringify(lib.videos).slice(0, 300));
  assert.equal(new Set(lib.videos.map(v => v.id)).size,
    lib.videos.length, 'deduped');
  assert.ok(lib.selectedId === null
    || lib.videos.some(v => v.id === lib.selectedId),
    'selected in-list: ' + JSON.stringify(lib.selectedId));
  assert.equal(lib.audioFile, null);
  const card = fakeCallListCard(lib);
  assert.doesNotMatch(card, /undefined|\[object|passwd|shadow/);
  assert.ok(card.length < 2000, 'wall: ' + card.length);
  const help = fakeCallHelp(normalizeSettings({}), lib);
  assert.doesNotMatch(help, /undefined|\[object/);
  assert.ok(help.length < 3000, 'help wall: ' + help.length);
  // Junk must not block a real add.
  const add = fcAddVideo(db, JID, { name: 'real', file: '/tmp/x.mp4',
    width: 720, height: 1280, durationSec: 8, bytes: 100 });
  assert.equal(add.ok, true, JSON.stringify(add));
  assert.ok(shapeOk(add.video), JSON.stringify(add.video));
});

test('doorjunk30: real library kept at face, delete exact', () => {
  const db = { fakecall: { users: { [JID]: {
    videos: [{ id: 'abcd1234', name: 'veo clip',
      file: realFile('abcd1234'), width: 720, height: 1280,
      durationSec: 8, bytes: 100, hasAudio: true,
      addedAt: Date.now() - 60000 }],
    selectedId: 'abcd1234',
    audioFile: path.join(fcDir(JID), 'soundtrack.bin'),
  } } } };
  const lib = fcList(db, JID);
  assert.equal(lib.videos.length, 1);
  assert.equal(lib.videos[0].name, 'veo clip');
  assert.equal(lib.videos[0].file, realFile('abcd1234'));
  assert.equal(lib.videos[0].width, 720);
  assert.equal(lib.selectedId, 'abcd1234');
  assert.equal(lib.audioFile,
    path.join(fcDir(JID), 'soundtrack.bin'));
  assert.match(fakeCallListCard(lib), /veo clip/);
  const rm = fcRemove(db, JID, 1);
  assert.equal(rm.ok, true);
  assert.equal(rm.video.file, realFile('abcd1234'));
  assert.equal(fcList(db, JID).videos.length, 0);
  assert.equal(fcList(db, JID).selectedId, null);
});

test('doorjunk30: junk add meta bounded to writer shape', () => {
  const db = {};
  const add = fcAddVideo(db, JID, { name: 'y'.repeat(5000),
    file: '/etc/passwd', width: 1e18, height: -5,
    durationSec: 1e18, bytes: 100, hasAudio: 'yes' });
  assert.equal(add.ok, true, JSON.stringify(add));
  assert.ok(shapeOk(add.video), JSON.stringify(add.video));
  const lib = fcList(db, JID);
  assert.equal(lib.videos.length, 1);
  assert.ok(shapeOk(lib.videos[0]));
  assert.equal(lib.selectedId, add.video.id);
  // Over-cap bytes still refused, nothing stored.
  const big = fcAddVideo(db, JID, { name: 'big',
    bytes: 21 * 1024 * 1024 });
  assert.equal(big.ok, false);
  assert.equal(fcList(db, JID).videos.length, 1);
  assert.ok(fcUser(db, JID).settings);
});
