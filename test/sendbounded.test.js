import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Audit outbox remainder: sendBounded itself rides the queue, but
// sends issued OUTSIDE a queued reply (channel scheduler, ghost
// close, connection/owner notices, group-participant guards and
// welcomes, status saver, antidelete/antiedit, native-form,
// autoreact) called sock.sendMessage directly — no queue pacing,
// no anti-ban gate, no timeout, no backpressure. Direct transport
// is only legitimate inside a queued task (runAction/sendReplyNow,
// paced by the outer task), inside sendBounded itself, or in the
// delivery-ledger wrapper that defines origSend.
const src = readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
const lines = src.split('\n');
const lineOf = needle => {
  const i = lines.findIndex(l => l.includes(needle));
  assert.ok(i >= 0, `marker missing: ${needle}`);
  return i;
};
const regions = [
  [lineOf('async function runAction'), lineOf('async function sendReply(')],
  [lineOf('const sendBounded ='), lineOf('// Actions whose reply text CLAIMS')],
  [lineOf('async function sendReplyNow'), lineOf('const origSend =')],
  [lineOf('const origSend ='), lineOf("sock.ev.on('creds.update'")],
];
const inside = i => regions.some(([a, b]) => i >= a && i < b);

test('outbox: no direct sock.sendMessage outside queued regions', () => {
  const direct = lines
    .map((l, i) => [i, l])
    .filter(([i, l]) => l.includes('sock.sendMessage(') && !inside(i))
    .map(([i, l]) => `${i + 1}: ${l.trim().slice(0, 90)}`);
  assert.deepEqual(direct, [],
    `direct transport bypasses queue/gate/timeout:\n${direct.join('\n')}`);
});

test('outbox: sendBounded queues with gate outside, direct only inside', () => {
  const body = lines.slice(lineOf('const sendBounded ='),
    lineOf('// Actions whose reply text CLAIMS')).join('\n');
  assert.match(body, /sendQueue\.enqueue/);
  assert.match(body, /gate\.beforeSend/);
  assert.match(body, /sendContext\.getStore\(\)\?\.inside/);
  assert.match(body, /withTimeout\(sock\.sendMessage/);
});

test('outbox: background/owner/group surfaces ride sendBounded', () => {
  for (const label of ['channel post', 'chan auto-react', 'ghost delete',
    'owner digest', 'back online', 'group guard', 'welcome',
    'antidelete', 'autoreact'])
    assert.ok(src.includes(`'${label}'`), `missing sendBounded label ${label}`);
});
