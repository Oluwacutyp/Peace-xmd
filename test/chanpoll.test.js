import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Peace } from '../src/engine.js';
import { optionHash, voteStanza, parseVoteRows, findServerMessage,
  tallyQuery, updatesQuery, myAddonsQuery, fetchTally, myVote,
  castVote, parseChanPollArgs } from '../src/chanpoll.js';

const JID = '120363999888777666@newsletter';
const hashHex = s => createHash('sha256').update(s, 'utf8').digest('hex');
const voteNode = (option, count) => ({ tag: 'vote',
  attrs: count == null ? {} : { count: String(count) },
  content: Buffer.from(hashHex(option), 'hex') });
const msgNode = (serverId, rows) => ({ tag: 'iq', attrs: {}, content: [
  { tag: 'messages', attrs: {}, content: [
    { tag: 'message', attrs: { server_id: String(serverId) }, content: [
      { tag: 'votes', attrs: {}, content: rows }] }] }] });

test('option hash is raw sha256 utf8; stanza exact WAWeb shape, any bot', () => {
  assert.equal(optionHash('Hey').toString('hex'), hashHex('Hey'));
  assert.equal(optionHash('Jollof 🍛').length, 32);
  const s = voteStanza({ jid: JID, serverId: '42', options: ['Hey'] });
  assert.equal(s.tag, 'message');
  assert.deepEqual({ ...s.attrs, id: 'x' },
    { to: JID, id: 'x', server_id: '42', type: 'poll' });
  assert.match(s.attrs.id, /^3EB0[0-9A-F]{18}$/);
  assert.deepEqual(s.content[0], { tag: 'meta', attrs: { polltype: 'vote' } });
  assert.equal(s.content[1].tag, 'votes');
  assert.equal(s.content[1].content[0].content.toString('hex'), hashHex('Hey'));
  const multi = voteStanza({ jid: JID, serverId: 7, options: ['A', 'B'] });
  assert.equal(multi.content[1].content.length, 2);
  assert.throws(() => voteStanza({ jid: 'x@s.whatsapp.net', serverId: 1, options: ['A'] }), /newsletter/);
  assert.throws(() => voteStanza({ jid: JID, serverId: 'abc', options: ['A'] }), /server/);
  assert.throws(() => voteStanza({ jid: JID, serverId: 1, options: [] }), /option/);
});

test('queries: history before id+1, updates after id-1, my_addons scoped', () => {
  const t = tallyQuery(JID, '42');
  assert.equal(t.attrs.xmlns, 'newsletter');
  assert.deepEqual(t.content[0].attrs,
    { type: 'jid', jid: JID, count: '10', before: '43' });
  const u = updatesQuery(JID, '42');
  assert.equal(u.attrs.to, JID);
  assert.deepEqual(u.content[0].attrs, { count: '50', since: '0', after: '41' });
  const m = myAddonsQuery(JID);
  assert.deepEqual(m.content[0].attrs, { limit: '50', jid: JID });
  assert.equal(m.content[0].tag, 'my_addons');
});

test('tally parse maps hashes to known options, counts + total', async () => {
  const node = msgNode(42, [voteNode('Hey', 5), voteNode('No', 2), voteNode('?', 1)]);
  assert.equal(findServerMessage(node, '42').attrs.server_id, '42');
  assert.equal(parseVoteRows(findServerMessage(node, 42)).length, 3);
  const sock = { query: async () => node };
  const t = await fetchTally(sock, JID, '42', ['Hey', 'No']);
  assert.equal(t.total, 8);
  assert.deepEqual(t.rows.map(r => [r.option, r.count]),
    [['Hey', 5], ['No', 2], [null, 1]]);
  // history empty -> message_updates fallback rung
  let n = 0;
  const sock2 = { query: async () => (++n === 1 ? msgNode(1, []) : node) };
  const t2 = await fetchTally(sock2, JID, '42', ['Hey']);
  assert.equal(t2.source, 'updates');
  assert.equal(t2.rows[0].count, 5);
});

test('myVote reads my_addons; castVote sends + verifies after', async () => {
  const sent = [];
  let voted = false;
  const sock = {
    sendNode: async s => { sent.push(s); voted = true; },
    query: async q => {
      const tag = q.content[0].tag;
      if (tag === 'my_addons')
        return voted ? msgNode(42, [voteNode('Hey')]) : msgNode(42, []);
      return msgNode(42, [voteNode('Hey', voted ? 6 : 5), voteNode('No', 2)]);
    } };
  assert.deepEqual(await myVote(sock, JID, '42', ['Hey', 'No']),
    { hashes: [], unavailable: false, options: [] });
  const r = await castVote(sock, { jid: JID, serverId: '42', option: 'Hey',
    options: ['Hey', 'No'], settleMs: 0 });
  assert.equal(sent.length, 1);
  assert.equal(r.before.total, 7);
  assert.equal(r.after.total, 8);
  assert.deepEqual(r.mine.options, ['Hey']);
  assert.equal(r.verified, true);
});

test('args parse: configured channel default, pipe options, usage errors', () => {
  assert.deepEqual(parseChanPollArgs(['vote', JID, '42', 'Hey', 'there'], ''),
    { op: 'vote', jid: JID, serverId: '42', option: 'Hey there', options: ['Hey there'] });
  assert.deepEqual(parseChanPollArgs(['tally', '42', 'Hey', '|', 'No'], JID),
    { op: 'tally', jid: JID, serverId: '42', option: '', options: ['Hey', 'No'] });
  assert.match(parseChanPollArgs(['vote'], '').error, /Usage/);
  assert.match(parseChanPollArgs(['bogus', JID, '1'], '').error, /Usage/);
});

test('command: .chanauto poll emits adapter action, owner-only, no new primary', async () => {
  const p = new Peace({ rng: () => 0.1, owner: 'owner@s.whatsapp.net' });
  const own = text => p.handle({ from: 'owner@s.whatsapp.net',
    name: 'Peace', chat: 'owner@s.whatsapp.net', text });
  const r = await own(`.chanauto poll vote ${JID} 42 Hey`);
  assert.equal(r.action.type, 'chanPoll');
  assert.equal(r.action.op, 'vote');
  assert.equal(r.action.option, 'Hey');
  const t = await own(`.chanauto poll tally ${JID} 42 Hey | No`);
  assert.deepEqual(t.action.options, ['Hey', 'No']);
  const denied = await p.handle({ from: 'u@s.whatsapp.net',
    chat: 'u@s.whatsapp.net', text: `.chanauto poll vote ${JID} 42 Hey` });
  assert.match(denied.text, /owner/i);
});

test('no snippet hardcodes inherited', () => {
  for (const f of ['src/chanpoll.js', 'src/chanauto.js']) {
    const src = readFileSync(new URL('../' + f, import.meta.url), 'utf8');
    assert.ok(!src.includes('923196201575'), f);
    assert.ok(!src.includes('120363410649913039'), f);
    assert.ok(!src.includes('CHVOTE'), f);
  }
});
