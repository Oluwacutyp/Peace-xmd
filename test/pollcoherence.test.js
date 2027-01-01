import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parsePollArgs, buildPollV6, sendPollV6, validatePoll }
  from '../src/pollv6.js';
import { parseGhostPoll, recordGhostVote, noteGhostVoteUnavailable,
  cancelGhost, ghostCloseCard, store } from '../src/invent.js';
import { voteStanza, fetchTally, myVote, formatTally, parseChanPollArgs }
  from '../src/chanpoll.js';
import { registerChoices, resolvePollVote } from '../src/choices.js';
import { Peace } from '../src/engine.js';

const JID = '120363999888777666@newsletter';

test('poll flags are standalone tokens, never glued onto options', () => {
  assert.match(parsePollArgs('Q? | A | B --multi 2.5').error, /Unknown poll flag/);
  assert.match(parsePollArgs('Q? | A | B --hide=true').error, /Unknown poll flag/);
  assert.match(parsePollArgs('Q? | A | B --ends 24h30m').error, /Unknown poll flag/);
  assert.match(parsePollArgs('Q? | A | B --ends 1h --ends 2h').error, /Duplicate poll flag/);
  const ok = parsePollArgs('Q? | A | B --hide --multi 2');
  assert.deepEqual(ok.options, ['A', 'B']); assert.equal(ok.selectable, 2);
});

test('validate/build refuse silent slice, dedupe, truncation, past end', () => {
  assert.match(validatePoll({ question: '', options: ['A', 'B'] }).error, /question/);
  assert.match(validatePoll({ question: 'Q', options: ['A', 'A'] }).error, /duplicate/);
  assert.match(validatePoll({ question: 'Q',
    options: Array.from({ length: 13 }, (_, i) => 'O' + i) }).error, /max 12/);
  assert.match(validatePoll({ question: 'Q',
    options: ['x'.repeat(101), 'B'] }).error, /max 100/);
  assert.throws(() => buildPollV6({ question: 'Q', options: ['A', 'B'],
    endTime: 1000 }), /future/);
  assert.throws(() => buildPollV6({ question: 'Q', options: ['A', 'B'],
    quotedImage: { caption: 'x' } }), /chat and bot/);
});

test('sendPollV6 returns creation envelope; invalid poll never sends', async () => {
  const calls = [];
  const sock = { user: { id: '9@s.whatsapp.net' },
    relayMessage: async () => calls.push('relay'),
    sendMessage: async () => { calls.push('send');
      return { key: { id: 'S1' } }; } };
  const r = await sendPollV6({ sock, chat: '1@g.us', messageId: 'M1',
    poll: parsePollArgs('Q? | A | B --hide') });
  assert.equal(r.creation.key.id, 'M1');
  assert.ok(r.creation.message.pollCreationMessageV6);
  assert.ok(r.creation.message.messageContextInfo.messageSecret);
  await assert.rejects(sendPollV6({ sock, chat: '1@g.us',
    poll: { question: 'Q', options: ['A', 'A'] } }), /duplicate/);
  assert.deepEqual(calls, ['relay']);
});

test('ghost parse: flag after question only, strict options', () => {
  const p = parseGhostPoll('Is --for 10m enough? | Yes | No');
  assert.equal(p.question, 'Is --for 10m enough?');
  assert.match(parseGhostPoll('Q? | A | A').error, /Duplicate/);
  assert.match(parseGhostPoll('Q? | ' +
    Array.from({ length: 13 }, (_, i) => 'O' + i).join(' | ')).error, /max 12/);
  assert.match(parseGhostPoll('Q? | ' + 'x'.repeat(101) + ' | B').error, /max 100/);
  assert.match(parseGhostPoll('Q? | A | B --hide').error, /Unknown ghost/);
  assert.match(parseGhostPoll('Q? | A | B --for 10').error, /Unknown ghost/);
  assert.match(parseGhostPoll('Q? | A | B --for 10m --for 2h').error, /Duplicate --for/);
  assert.equal(parseGhostPoll('Q? | A | B --for 1s').forMs, 30000);
});

test('ghost channel refusal records nothing; caps pending', async () => {
  const p = new Peace({ rng: () => 0.1, owner: 'owner@s.whatsapp.net' });
  const r = await p.handle({ from: 'u@s.whatsapp.net', name: 'U',
    chat: JID, text: '.ghostpoll Q? | A | B --for 10m', isGroup: false });
  assert.match(r.text, /group or DM/);
  assert.equal(r.action, undefined);
  assert.equal(p.db.invent?.ghosts?.length || 0, 0);
  const g = await p.handle({ from: 'u@s.whatsapp.net', name: 'U',
    chat: '123@g.us', text: '.ghostpoll Q? | A | B --for 10m', isGroup: true });
  assert.equal(g.action.type, 'ghostpoll');
});

test('ghost tally unavailable is not zero; LID/phone one voter; cancel', () => {
  const db = {}; const st = store(db);
  st.ghosts.push({ id: 'g1', chat: 'c@g.us', question: 'Q',
    options: ['A', 'B'], at: Date.now() + 1e5, done: false, msgId: 'M1' });
  assert.equal(noteGhostVoteUnavailable(db, 'M1'), true);
  assert.match(ghostCloseCard(st.ghosts[0], true), /tally unavailable/i);
  assert.doesNotMatch(ghostCloseCard(st.ghosts[0], true), /No votes/);
  const db2 = {}; const st2 = store(db2);
  st2.ghosts.push({ id: 'g2', chat: 'c@g.us', question: 'Q',
    options: ['A', 'B'], at: Date.now() + 1e5, done: false, msgId: 'M2' });
  recordGhostVote(db2, 'M2', '111@lid', ['A'], 1000, '234@s.whatsapp.net');
  recordGhostVote(db2, 'M2', '234@s.whatsapp.net', ['B'], 2000, '111@lid');
  const card = ghostCloseCard(st2.ghosts[0], true);
  assert.match(card, /B — 1 \(100%\)/); assert.match(card, /1 voter/);
  assert.equal(cancelGhost(db2, 'g2'), true);
  assert.equal(st2.ghosts.length, 0);
});

test('chanpoll exact option, canonical server id, no silent slice', () => {
  const s = voteStanza({ jid: JID, serverId: '00042', options: [' Hey '] });
  assert.equal(s.attrs.server_id, '42');
  assert.throws(() => voteStanza({ jid: JID, serverId: '42',
    options: Array.from({ length: 13 }, (_, i) => 'O' + i) }), /max 12/);
  assert.throws(() => voteStanza({ jid: JID, serverId: '42',
    options: ['A', 'A'] }), /duplicate/);
  assert.throws(() => voteStanza({ jid: JID, serverId: '0',
    options: ['A'] }), /server_id/);
  assert.equal(parseChanPollArgs(['tally', JID, '00042', 'Hey'], '').serverId, '42');
  assert.match(parseChanPollArgs(['tally', JID, '0', 'Hey'], '').error, /Usage/);
});

test('chanpoll unreadable tally/my-vote never reads as zero/none', async () => {
  const down = { query: async () => { throw new Error('down'); } };
  const t = await fetchTally(down, JID, '42', ['Hey']);
  assert.equal(t.unavailable, true);
  assert.match(formatTally(t), /Could not read/);
  assert.doesNotMatch(formatTally(t), /No votes/);
  const absent = { query: async () => ({ tag: 'iq', attrs: {}, content: [] }) };
  assert.equal((await fetchTally(absent, JID, '42', ['Hey'])).unavailable, true);
  assert.equal((await myVote(down, JID, '42', ['Hey'])).unavailable, true);
  const card = formatTally({ serverId: '42', source: 'history', rows: [
    { option: 'Hey', count: null, hash: 'aa' },
    { option: 'No', count: 2, hash: 'bb' },
    { option: 'No', count: 1, hash: 'bb' }] });
  assert.match(card, /3 counted votes \+ unknown/);
  assert.match(card, /No — 3/);
});

test('poll choices: exact labels, up to 12, no reset, one voter', () => {
  const db = {};
  const opts = Array.from({ length: 6 },
    (_, i) => ({ label: 'Option ' + i, cmd: '.c' + i }));
  assert.ok(registerChoices(db, 'M1', { chat: 'c@g.us', poll: true, options: opts }));
  assert.equal(resolvePollVote(db, 'M1', ['Option 5'], '111@lid',
    '234@s.whatsapp.net'), '.c5');
  assert.equal(resolvePollVote(db, 'M1', ['Option 4'],
    '234@s.whatsapp.net', '111@lid'), null);
  assert.equal(registerChoices(db, 'M1', { chat: 'c@g.us', poll: true,
    options: opts }), null);
  const db2 = {};
  assert.equal(registerChoices(db2, 'M2', { chat: 'c@g.us', poll: true,
    options: [{ label: 'A', cmd: '.a' }, { label: 'A', cmd: '.b' }] }), null);
  assert.equal(registerChoices(db2, 'M3', { chat: 'c@g.us', poll: true,
    options: [{ label: 'x'.repeat(101), cmd: '.a' },
      { label: 'B', cmd: '.b' }] }), null);
});

test('whatsapp wiring: confirm-after ghost, creation proto, cancel', () => {
  const wa = readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /'ghostpoll',/); // + status family, statuscoherence
  assert.match(wa, /message: creation, pollUpdates/);
  assert.doesNotMatch(wa, /message: creation\.message/);
  assert.match(wa, /cancelGhost\(peace\.db, action\.recId\)/);
  assert.match(wa, /noteGhostVoteUnavailable/);
  assert.match(wa, /rememberWaMsg\(r\.creation\)/);
});
