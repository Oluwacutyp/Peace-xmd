// Playfix (live 2026-12-31 19:13): wallet card rendered WITH its
// buttons, then a duplicate Quick Actions message repeated them.
// .play ack then nothing >3.5min: provision ladder (105s worst) +
// exec 60s blew the 120s handle cap, and the media reply then ran
// inside a 25s send-queue task while ensureMedia alone allows 60s.
import test from 'node:test';
import assert from 'node:assert/strict';
import { nativeCardPayloads } from '../src/buttons.js';
import { YTDLP_TIMEOUTS, ytdlpArgs } from '../src/download.js';
import { sendTimeoutForReply } from '../src/corepack.js';
import { MEDIA_FETCH_MS } from '../src/mediaguard.js';

test('native card carries ALL buttons, no duplicate Quick Actions', () => {
  const reply = { nativeCard: true, text: 'wallet body',
    media: { buffer: Buffer.from('x'), mimetype: 'image/png' },
    buttons: [{ label: 'Deposit', id: '.deposit all' },
      { label: 'Galaxy', id: '.galaxy' }, { label: 'Shop', id: '.shop' }] };
  const [card, actions] = nativeCardPayloads(reply);
  assert.equal(card.interactive.nativeFlow.buttons.length, 3);
  assert.equal(actions, null);
});

test('yt-dlp provision+exec fits inside the 120s heavy handle cap', () => {
  // worst ladder: path probe + fetch + version probe + exec
  const worst = YTDLP_TIMEOUTS.versionMs * 2 + YTDLP_TIMEOUTS.fetchMs
    + YTDLP_TIMEOUTS.execMs;
  assert.ok(worst < 110000, `worst ${worst}ms`);
  const args = ytdlpArgs('ytsearch1:asake', 'audio');
  assert.ok(args.includes('--socket-timeout'));
  assert.ok(args.includes('--retries'));
});

test('media reply send-queue timeout covers mediaguard + send', () => {
  assert.ok(sendTimeoutForReply({ media: { type: 'audio' } })
    >= MEDIA_FETCH_MS + 30000);
  assert.equal(sendTimeoutForReply({ text: 'hi' }), 25000);
  assert.ok(MEDIA_FETCH_MS <= 45000);
});
