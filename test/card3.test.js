// Card3 (live 2026-12-31 19:04): .wallet/.menu silent, .play ack stuck.
// Timeline proof: sendMessage({interactive}) rendered (menu/imagine/
// Quick Actions on Web); viewOnce-relay card couldn't-load, then
// all-relay (5fda542) = wallet/menu invisible. Relay success != render.
// Also: antiban gate drop = silence, queue composing unbounded,
// null reply for a dot command = silence, yt-dlp pip fallback 180s.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sendCardWithFallback } from '../src/nativecard.js';
import { SendQueue } from '../src/corepack.js';
import { normalizeGateDecision } from '../src/antiban.js';
import { ensureDotReply } from '../src/selfchat.js';
import { YTDLP_TIMEOUTS } from '../src/download.js';

test('card: proven interactive send primary, relay only on throw', async () => {
  const calls = [];
  const ok = await sendCardWithFallback({
    sendInteractive: async () => { calls.push('interactive'); return { key: { id: 'a' } }; },
    relayCard: async () => { calls.push('relay'); return { key: { id: 'b' } }; },
  });
  assert.equal(ok.mode, 'interactive');
  assert.deepEqual(calls, ['interactive']);
  const fb = await sendCardWithFallback({
    sendInteractive: async () => { throw new Error('nope'); },
    relayCard: async () => ({ key: { id: 'b' } }),
  });
  assert.equal(fb.mode, 'relay');
  await assert.rejects(() => sendCardWithFallback({
    sendInteractive: async () => { throw new Error('x'); },
    relayCard: async () => { throw new Error('y'); },
  }), /y/);
});

test('queue: hanging composing cannot poison the chat chain', async () => {
  const q = new SendQueue({ delay: () => 0, taskTimeoutMs: 200,
    composing: () => new Promise(() => {}) });
  const out = await q.enqueue(async () => 'sent', 'chat@g.us');
  assert.equal(out, 'sent');
  const out2 = await q.enqueue(async () => 'sent2', 'chat@g.us');
  assert.equal(out2, 'sent2');
});

test('antiban gate never drops a command reply', () => {
  assert.deepEqual(normalizeGateDecision({ allowed: false, delayMs: 5000, reason: 'rate' }),
    { allowed: true, delayMs: 5000, dropped: false, reason: 'rate' });
  assert.equal(normalizeGateDecision({ allowed: true, delayMs: 1001599 }).delayMs, 10000);
  assert.equal(normalizeGateDecision(null).allowed, true);
});

test('null reply for a dot command becomes honest text, plain chat stays null', () => {
  assert.match(ensureDotReply('.wallet', null).text, /snag|alive/);
  assert.equal(ensureDotReply('hello', null), null);
  const r = { text: 'ok' };
  assert.equal(ensureDotReply('.wallet', r), r);
});

test('yt-dlp provision bounded for 256MB host, no 180s pip rung', () => {
  assert.ok(YTDLP_TIMEOUTS.versionMs <= 10000);
  assert.ok(YTDLP_TIMEOUTS.fetchMs <= 45000);
  assert.ok(YTDLP_TIMEOUTS.execMs <= 60000);
  assert.equal(YTDLP_TIMEOUTS.pipLowMem, false);
});
