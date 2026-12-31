// Console noise 2026-12-31 live: "No image processing library"
// thumbnail warns + SignalError no-sender-key group/status decrypt
// errors flooded the bot-hosting console (default pino). Baileys
// already recovers (retry receipts, enableAutoSessionRecreation
// default true); our logger downgrades known-recoverable noise to a
// rate-limited one-liner and keeps real errors loud. Never throws.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createWaLogger, isRecoverableNoise } from '../src/wa-logger.js';
import fs from 'node:fs';

test('recoverable noise classified, real errors not', () => {
  assert.equal(isRecoverableNoise('failed to decrypt message'), true);
  assert.equal(isRecoverableNoise('failed to process sender key distribution message'), true);
  assert.equal(isRecoverableNoise('failed to obtain extra info'), true);
  assert.equal(isRecoverableNoise('connection closed'), false);
  assert.equal(isRecoverableNoise(''), false);
});

test('decrypt/sender-key errors rate-limited to one line, never throw', () => {
  const lines = [];
  let t = 1000000;
  const log = createWaLogger({ sink: l => lines.push(l), now: () => t });
  for (let i = 0; i < 20; i++)
    log.error({ err: new Error('SignalError: no sender key for group') },
      'failed to decrypt message');
  assert.equal(lines.length, 1);
  assert.match(lines[0], /decrypt|sender key/i);
  t += 61000;
  log.error({ err: new Error('no sender key') }, 'failed to decrypt message');
  assert.equal(lines.length, 2);
  assert.match(lines[1], /20|suppressed/i);
  // real errors always pass through
  log.error({ err: new Error('boom') }, 'connection closed');
  assert.equal(lines.length, 3);
  assert.match(lines[2], /boom|connection closed/);
  // pino-shaped calls: (msg), (obj), child()
  log.info('connected');
  log.child({ class: 'baileys' }).warn('failed to obtain extra info');
  log.debug({ x: 1 }, 'verbose');
  assert.ok(lines.some(l => l.includes('connected')));
  assert.ok(!lines.some(l => l.includes('verbose')), 'debug suppressed by default');
});

test('jimp thumbnail lib is a declared dependency (pure JS, 256MB host)', () => {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.match(pkg.dependencies.jimp || '', /^\^?1\./);
  assert.equal(pkg.dependencies.sharp, undefined, 'no native sharp on the small host');
});
