// Peace-xmd newsletter (channel) poll voting — raw protocol, mined
// clean from an owner-shared snippet 2027-01-01. The snippet was a
// one-shot probe hard-gated to one bot number, one channel, one post,
// one option, narrating debug tallies. None of that is inherited:
// any paired number, any channel JID, any post server_id, any option
// text (multi-select too), verified by re-reading the tally and the
// account's own vote (my_addons) after sending — never claimed blind.
//
// Protocol (WAWeb shape): a channel poll vote is NOT a pollUpdate
// message. It is a bare stanza:
//   message[to=<jid@newsletter> id=3EB0… server_id=<post> type=poll]
//     meta[polltype=vote]
//     votes > vote[32-byte raw sha256(optionName utf8)]
// Tallies ride newsletter IQs: history `messages[type=jid before=N+1]`
// and `message_updates[after=N-1]` return the post node with
// votes>vote[count] children whose content is the option hash;
// `my_addons` returns this account's own vote hashes for the post.
import { createHash, randomBytes } from 'node:crypto';
import { withTimeout } from './watchdog.js';

const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => [...String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim()].slice(0, cap).join('');
const clampMs = (v, dflt, max) => Number.isFinite(Number(v)) ? Math.max(0, Math.min(max, Number(v))) : dflt;
export const isNewsletterJid = s => /^\d{10,30}@newsletter$/.test(String(s || ''));
export const optionHash = option =>
  createHash('sha256').update(String(option), 'utf8').digest();

function check(jid, serverId) {
  if (!isNewsletterJid(jid))
    throw new Error('need a channel JID (<id>@newsletter) — .channelid <link> finds it');
  const sid = String(serverId ?? '');
  if (!/^\d{1,12}$/.test(sid))
    throw new Error('need the poll post server_id (the number WhatsApp assigns the channel post)');
  return sid;
}

export function voteStanza({ jid, serverId, options } = {}) {
  const sid = check(jid, serverId);
  const opts = [...new Set((Array.isArray(options) ? options : [options])
    .map(o => String(o ?? '').trim()).filter(Boolean))].slice(0, 12);
  if (opts.some(o => [...o].length > 255))
    throw new Error('poll option text too long (max 255 chars, exactly as written)');
  if (!opts.length) throw new Error('need at least one poll option text, exactly as written in the poll');
  return { tag: 'message',
    attrs: { to: jid, server_id: sid, type: 'poll',
      id: '3EB0' + randomBytes(9).toString('hex').toUpperCase() },
    content: [{ tag: 'meta', attrs: { polltype: 'vote' } },
      { tag: 'votes', attrs: {}, content: opts.map(o =>
        ({ tag: 'vote', attrs: {}, content: optionHash(o) })) }] };
}

export const tallyQuery = (jid, serverId) => ({ tag: 'iq',
  attrs: { type: 'get', xmlns: 'newsletter', to: 's.whatsapp.net' },
  content: [{ tag: 'messages', attrs: { type: 'jid', jid, count: '10',
    before: String(Number(check(jid, serverId)) + 1) } }] });

export const updatesQuery = (jid, serverId) => ({ tag: 'iq',
  attrs: { type: 'get', xmlns: 'newsletter', to: jid },
  content: [{ tag: 'message_updates', attrs: { count: '50', since: '0',
    after: String(Math.max(0, Number(check(jid, serverId)) - 1)) } }] });

export const myAddonsQuery = jid => { if (!isNewsletterJid(jid))
    throw new Error('need a channel JID (<id>@newsletter) — .channelid <link> finds it');
  return { tag: 'iq',
  attrs: { type: 'get', xmlns: 'newsletter', to: 's.whatsapp.net' },
  content: [{ tag: 'my_addons', attrs: { limit: '50', jid } }] }; };

const kids = n => Array.isArray(n?.content) ? n.content : [];
export function findAll(node, tag, out = [], seen = new Set(), depth = 0) {
  if (!node || typeof node !== 'object' || depth > 32 || seen.has(node)) return out;
  seen.add(node);
  if (Array.isArray(node)) { for (const v of node.slice(0, 500)) findAll(v, tag, out, seen, depth + 1); return out; }
  if (node.tag === tag && out.length < 500) out.push(node);
  for (const v of kids(node).slice(0, 500)) findAll(v, tag, out, seen, depth + 1);
  return out;
}
export const findServerMessage = (node, serverId) =>
  findAll(node, 'message').find(m => String(m.attrs?.server_id) === String(serverId)) || null;

const toBuf = c => Buffer.isBuffer(c) ? c
  : c instanceof Uint8Array ? Buffer.from(c)
  : typeof c === 'string' ? Buffer.from(c, 'binary') : null;

export function parseVoteRows(messageNode) {
  const votes = kids(messageNode).find(c => c.tag === 'votes');
  return kids(votes).filter(c => c?.tag === 'vote').slice(0, 50).map(v => {
    const b = toBuf(v.content), n = Number(v.attrs?.count);
    return { count: v.attrs?.count == null || !Number.isFinite(n) || n < 0
        ? null : Math.floor(n),
      hash: b && b.length === 32 ? b.toString('hex') : null };
  }).filter(r => r.hash);
}

const knownOpts = options => [...new Set((Array.isArray(options) ? options : [])
  .filter(o => typeof o === 'string' && o.trim() && [...o].length <= 255))].slice(0, 50);
const label = (rows, options) => {
  const byHash = new Map(knownOpts(options).map(o => [optionHash(o).toString('hex'), o]));
  return rows.map(r => ({ ...r, option: byHash.get(r.hash) ?? null }));
};

// Tally with two rungs: history first, message_updates if the post is
// absent there. Rows carry option names when the caller knows them;
// unknown hashes stay visible (never silently dropped).
export async function fetchTally(sock, jid, serverId, options = [],
  { timeoutMs = 15000 } = {}) {
  const sid = check(jid, serverId);
  timeoutMs = clampMs(timeoutMs, 15000, 60000);
  const q = node => withTimeout(sock.query(node), timeoutMs, { label: 'chanpoll-tally' });
  let source = 'history';
  let msg = findServerMessage(await q(tallyQuery(jid, sid)).catch(() => null), sid);
  if (!msg) {
    source = 'updates';
    msg = findServerMessage(await q(updatesQuery(jid, sid)).catch(() => null), sid);
  }
  const rows = label(msg ? parseVoteRows(msg) : [], options);
  return { jid, serverId: sid, source: msg ? source : 'none', rows,
    total: rows.reduce((a, r) => a + (r.count || 0), 0) };
}

export async function myVote(sock, jid, serverId, options = [],
  { timeoutMs = 15000 } = {}) {
  const sid = check(jid, serverId);
  timeoutMs = clampMs(timeoutMs, 15000, 60000);
  const res = await withTimeout(sock.query(myAddonsQuery(jid)), timeoutMs,
    { label: 'chanpoll-myaddons' }).catch(() => null);
  const msg = findServerMessage(res, sid);
  const hashes = msg ? parseVoteRows(msg).map(r => r.hash) : [];
  const byHash = new Map(knownOpts(options).map(o => [optionHash(o).toString('hex'), o]));
  return { hashes, options: hashes.map(h => byHash.get(h)).filter(Boolean) };
}

// Cast + verify: tally before, send the stanza, settle, tally after,
// read own vote back. verified only when my_addons shows the option
// or the option count rose — a sent stanza alone proves nothing.
export async function castVote(sock, { jid, serverId, option, options,
  settleMs = 3000, timeoutMs = 15000 } = {}) {
  timeoutMs = clampMs(timeoutMs, 15000, 60000); settleMs = clampMs(settleMs, 3000, 10000);
  const known = options?.length ? options : [option];
  const stanza = voteStanza({ jid, serverId, options: [option] });
  const before = await fetchTally(sock, jid, serverId, known, { timeoutMs });
  await withTimeout(sock.sendNode(stanza), timeoutMs, { label: 'chanpoll-vote' });
  if (settleMs > 0) await new Promise(r => setTimeout(r, settleMs));
  const after = await fetchTally(sock, jid, serverId, known, { timeoutMs });
  const mine = await myVote(sock, jid, serverId, known, { timeoutMs });
  const rose = (after.rows.find(r => r.option === option)?.count || 0) >
    (before.rows.find(r => r.option === option)?.count || 0);
  return { voteId: stanza.attrs.id, jid, serverId: String(serverId), option,
    before, after, mine, verified: mine.options.includes(option) || rose };
}

const USAGE = 'Usage: .chanauto poll vote <jid@newsletter> <serverId> <option text> · ' +
  '.chanauto poll tally <jid> <serverId> [Option A | Option B] · ' +
  '.chanauto poll mine <jid> <serverId> [options…] (jid optional when a channel is configured)';

// Flexible args: jid may be omitted when a channel is configured;
// tally/mine options are pipe-separated so names map back to hashes.
export function parseChanPollArgs(args = [], configuredJid = '') {
  const [opRaw, ...rest] = Array.isArray(args) ? args : [];
  const op = String(opRaw || '').toLowerCase();
  if (!['vote', 'tally', 'mine'].includes(op)) return { error: USAGE };
  let jid = configuredJid, i = 0;
  if (isNewsletterJid(rest[0])) { jid = rest[0]; i = 1; }
  const serverId = rest[i];
  const tail = rest.slice(i + 1).join(' ').trim();
  if (!isNewsletterJid(jid) || !/^\d{1,12}$/.test(String(serverId || '')))
    return { error: USAGE };
  if (op === 'vote') {
    if (!tail || [...tail].length > 255) return { error: USAGE };
    return { op, jid, serverId: String(serverId), option: tail, options: [tail] };
  }
  const options = tail ? [...new Set(tail.split('|').map(s => s.trim())
    .filter(s => s && [...s].length <= 255))].slice(0, 50) : [];
  return { op, jid, serverId: String(serverId), option: '', options };
}

export function formatTally(t) {
  const rows = (Array.isArray(t?.rows) ? t.rows : []).slice(0, 50)
    .filter(r => r && typeof r === 'object');
  const total = rows.reduce((a, r) => a + (Number.isFinite(r.count) && r.count > 0 ? r.count : 0), 0);
  if (!rows.length) return '🗳️ No votes recorded on that post yet (0).';
  const lines = rows.map(r => {
    const count = Number.isFinite(r.count) && r.count >= 0 ? Math.floor(r.count) : null;
    const pct = total && count != null ? ` (${Math.round(100 * count / total)}%)` : '';
    const name = clean(r.option, 100) || 'option ' + clean(r.hash, 8) + '…';
    return `• ${name} — ${count ?? '?'}${pct}`;
  });
  return `🗳️ *Channel poll tally* (post ${clean(t?.serverId, 12)}, ${total} votes)\n${lines.join('\n')}`;
}
