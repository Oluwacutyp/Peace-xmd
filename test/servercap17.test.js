// Servercap17: boot/save/log/update/lowmem corrupt-input bounds.
// Corrupt peace.json rows crashed rehydrate at boot; logger level
// __proto__ + NaN window flooded unbounded lines; update version
// Infinity/huge echo; lowmem proto-kind conversion allowed 1TB,
// memLine threw on restricted hosts, timeline sink/ms unbounded.
import test from 'node:test';
import assert from 'node:assert/strict';
import { rehydrate, compactReplacer } from '../src/savecodec.js';
import { createWaLogger } from '../src/wa-logger.js';
import { parseVersion, isNewer, updateMessage } from '../src/update.js';
import { detectLowMem, cgroupLimitBytes, memLine, startMemTimeline,
  memLevel, boundPayload, estimatePeakMb, conversionDecision,
  outputBound } from '../src/lowmem.js';

test('rehydrate survives corrupt db rows, compact keeps __proto__', () => {
  for (const db of [null, undefined, 42, 'x', [], { scopes: null },
    { scopes: { a: null } }, { scopes: { a: { users: null } } },
    { scopes: { a: { users: { x: null } } } },
    { scopes: { a: { users: { x: { jianghu: 'y' } } } } },
    { scopes: { a: { users: { x: { jianghu: { novel: 'hi' } } } } } },
    { scopes: { a: { users: { x: { jianghu: { novel: [] } } } } } },
    { scopes: { a: { users: { x: { jianghu: { novel: { citizen: 'z' } } } } } } }])
    assert.doesNotThrow(() => rehydrate(db));
  const db = { scopes: { a: { users: { x: { jianghu: { realm: 1, novel: {} } } } } } };
  rehydrate(db);
  assert.ok(Object.keys(db.scopes.a.users.x.jianghu.novel).length > 1000);
  const out = JSON.stringify({ realm: 1, novel:
    JSON.parse('{"__proto__":{"polluted":1},"x":2}') }, compactReplacer);
  assert.match(out, /__proto__/);
  assert.equal({}.polluted, undefined);
});

test('wa logger level/window/clock bounded, lines bounded', () => {
  const lines = [];
  const log = createWaLogger({ sink: l => lines.push(l),
    level: '__proto__', windowMs: NaN, now: () => 1000000 });
  log.trace('verbose');
  log.error('x'.repeat(100000));
  log.error({ err: { message: 'failed to decrypt ' + 'y'.repeat(100000) } });
  log.error({ err: { message: 'failed to decrypt again' } });
  assert.ok(!lines.some(l => l.includes('verbose')));
  assert.ok(lines.every(l => l.length <= 600));
  assert.equal(lines.filter(l => /decrypt retry/.test(l)).length, 1);
  const bad = createWaLogger({ sink: l => lines.push(l), now: () => NaN });
  assert.doesNotThrow(() => bad.error('boom'));
});

test('update version exact finite, message bounded github-only', () => {
  assert.deepEqual(parseVersion('v1.2.3'), [1, 2, 3]);
  for (const v of ['9'.repeat(400) + '.0.0', '1.2.3junk', '1.2',
    '1.2.3.4', null, {}, 'a.b.c'])
    assert.equal(parseVersion(v), null, String(v).slice(0, 20));
  assert.equal(isNewer('2.0.0', '1.9.9'), true);
  assert.equal(isNewer('9'.repeat(400) + '.0.0', '1.0.0'), false);
  assert.doesNotThrow(() => updateMessage(null));
  const m = updateMessage({ current: 'x'.repeat(100000),
    latest: 'y'.repeat(100000), url: 'javascript:alert(1)' });
  assert.ok(m.length <= 600);
  assert.doesNotMatch(m, /javascript:/);
  assert.match(updateMessage({ current: '1.0.0', latest: '2.0.0',
    url: 'https://github.com/Oluwacutyp/Peace-xmd/releases' }), /github\.com/);
});

test('lowmem corrupt inputs never fake-healthy or allow proto kinds', () => {
  assert.equal(detectLowMem(null, 100), true);
  assert.equal(detectLowMem({ PEACE_LOW_MEM: ' on ' }, 10 ** 12), true);
  assert.equal(detectLowMem({}, NaN), false);
  assert.equal(cgroupLimitBytes(() => '9'.repeat(400)), null);
  assert.equal(cgroupLimitBytes(() => null), null);
  assert.doesNotThrow(() => memLine('x'.repeat(100000)));
  assert.ok(memLine('x'.repeat(100000)).length <= 300);
  const iv = startMemTimeline(() => { throw new Error('sink'); }, NaN);
  clearInterval(iv);
  assert.equal(memLevel(100, null).level, 'ok');
  assert.equal(memLevel(10000, { warnMb: NaN }).level, 'hard');
  assert.equal(memLevel(-5).level, 'unknown');
  assert.equal(boundPayload({ x: 'y'.repeat(100000) },
    { maxBytes: NaN }).ok, false);
  assert.deepEqual(boundPayload({ items: [1, 2, 3] },
    { maxItems: -1 }).payload.items, []);
  for (const k of ['__proto__', 'constructor', 'toString']) {
    assert.equal(estimatePeakMb(k, { bytes: 1000 }), null, k);
    assert.equal(conversionDecision(k, { bytes: 10 ** 12 }).action,
      'refuse', k);
    assert.equal(outputBound(k, { bytes: 10 ** 12 }).ok, false, k);
  }
  assert.equal(conversionDecision('sticker', { bytes: 1000 }).action,
    'allow');
});
