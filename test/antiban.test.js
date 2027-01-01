import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveAntiBanConfig, createAntiBanGate } from '../src/antiban.js';

test('antiban off by default, presets opt-in', () => {
  assert.equal(resolveAntiBanConfig({}).enabled, false);
  assert.equal(resolveAntiBanConfig({ PEACE_ANTIBAN: 'off' }).enabled, false);
  assert.equal(resolveAntiBanConfig({ PEACE_ANTIBAN: 'on' }).preset, 'conservative');
  assert.equal(resolveAntiBanConfig({ PEACE_ANTIBAN: 'strict' }).preset, 'conservative');
});
test('gate composes: disabled passes through, enabled delays/blocks via provider', async () => {
  const off = await createAntiBanGate({ env: {} });
  assert.deepEqual(await off.beforeSend('1@g.us', 'hi'), { allowed: true, delayMs: 0, layer: 'in-house' });
  let calls = 0;
  const fake = { beforeSend: async () => { calls++; return { allowed: false, delayMs: 123, reason: 'warmup' }; },
    afterSend() {}, onDisconnect() {}, onReconnect() {}, getStats: () => ({ ok: 1 }) };
  const on = await createAntiBanGate({ env: { PEACE_ANTIBAN: 'on' }, load: async () => ({ AntiBan: class { constructor() { return fake; } } }) });
  const d = await on.beforeSend('1@g.us', 'hi');
  assert.equal(calls, 1); assert.equal(d.allowed, true); assert.equal(d.dropped, false); assert.equal(d.delayMs, 123); // gate delays, never drops a reply (live silence 2026-12-31)
  assert.equal(on.stats().layer, 'baileys-antiban@4.10.0');
});
test('provider load failure falls back to in-house, never breaks sends', async () => {
  const g = await createAntiBanGate({ env: { PEACE_ANTIBAN: 'on' }, load: async () => { throw new Error('nope'); } });
  assert.equal((await g.beforeSend('1@g.us', 'hi')).allowed, true);
  assert.match(g.stats().fallback, /nope/);
});
