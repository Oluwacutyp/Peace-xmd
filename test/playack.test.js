// PlayAck (live 2026-12-31 19:36): ack arrived, then 5min silence,
// console buffer showed no download line. Bounds did not compose:
// InnerTube worst 15s search + 5x15s player = 90s, then provision
// ~40s + exec 45s blew the 120s handle cap; the timeout fallback
// then queued in the send queue behind other tasks. Law: one
// composed budget for the whole download, ack bounded before
// dispatch, heavy-timeout fallback sent direct (ack shape), and
// a dispatch log line so ack->dispatch->download is distinguishable.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { innertubeAudio, makeDownloader, PLAY_BUDGET_MS }
  from '../src/download.js';

test('innertube candidate walk stops at its budget, max 3 candidates', async () => {
  let players = 0;
  const fetchImpl = async url => {
    if (String(url).includes('/search')) return Response.json({ contents:
      [1, 2, 3, 4, 5].map(i => ({ videoRenderer: {
        videoId: 'vid0000000' + i, title: { runs: [{ text: 'asake t' + i }] } } })) });
    players++;
    await new Promise(r => setTimeout(r, 60));
    return Response.json({ playabilityStatus: { status: 'LOGIN_REQUIRED' } });
  };
  const t0 = Date.now();
  await assert.rejects(
    () => innertubeAudio('ytsearch1:asake', { fetchImpl, low: true, budgetMs: 130 }),
    /LOGIN_REQUIRED|budget/);
  assert.ok(players <= 3, `walked ${players} candidates`);
  assert.ok(Date.now() - t0 < 400, 'budget not enforced');
});

test('downloader passes remaining budget as exec timeout', async () => {
  assert.ok(PLAY_BUDGET_MS > 0 && PLAY_BUDGET_MS <= 80000);
  let seenOpts = null;
  const fetchImpl = async () => { throw new Error('api down'); };
  const dl = makeDownloader(async (args, opts) => {
    seenOpts = opts;
    throw new Error('yt-dlp timed out');
  }, { fetchImpl, low: true });
  await assert.rejects(() => dl('ytsearch1:asake', 'audio'),
    /no full track|timed out/);
  assert.ok(seenOpts?.timeout > 0 && seenOpts.timeout <= PLAY_BUDGET_MS,
    `exec timeout ${seenOpts?.timeout} not budget-bounded`);
});

test('whatsapp heavy path: ack bounded, dispatch logged, fallback direct', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /heavy dispatch/);
  assert.match(src, /__heavyTimeout/);
  assert.doesNotMatch(src,
    /await sock\.sendMessage\(chat,\s*\n\s*\{ text: '⏳ Working on it/);
});
