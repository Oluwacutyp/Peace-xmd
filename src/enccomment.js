// Peace-xmd encrypted comment replies (encCommentMessage) — raw
// protocol, mined clean from an owner-shared snippet 2027-01-01. The
// snippet was a one-shot probe hard-gated to one bot number, posting a
// branded parent then looping identical emoji comments behind a global
// stop flag. None of that is inherited: any paired number, caller-
// supplied parent + comment text, hard bounds (max 5 comments, length
// caps, paced relays, every await timed), no branding, no spam loop.
//
// Protocol shape: the parent message carries a random 32-byte
// messageContextInfo.messageSecret. Each comment is a proto Message
// (conversation + its own fresh messageSecret) encrypted AES-256-GCM
// under HKDF-SHA256(secret, salt=32 zero bytes,
// info = parentId + parentAuthorJid + commenterJid + "Enc Comment"),
// iv 12 random bytes, auth tag appended to the ciphertext. The wire
// message is encCommentMessage{targetMessageKey, encPayload, encIv}.
// WhatsApp clients holding the parent secret render comments threaded
// under the parent; everyone else sees an opaque encrypted blob.
//
// Two modes, originated past the snippet:
//  - parent mode `.enccomment <parent> | <comment> [| <comment>…]`
//    creates the parent (secret generated here) + threaded comments.
//  - quoted mode: reply to a message with `.enccomment <comment>` —
//    if the quoted message exposes its messageSecret (messages this
//    account sent/received with context info do), the comment threads
//    onto that existing message, whoever authored it. No secret, no
//    fake: honest refusal with the parent-mode next move.
import { randomBytes, createCipheriv, hkdfSync } from 'node:crypto';
import { withTimeout } from './watchdog.js';

export const MAX_COMMENTS = 5;
export const MAX_PARENT_CHARS = 1000;
export const MAX_COMMENT_CHARS = 500;
const COMMENT_GAP_MS = 700; // paced relays, never a burst
const RELAY_TIMEOUT_MS = 15000;

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
export const normalizeJid = j => String(j || '').replace(/:\d+@/, '@');

export function parseEncComment(arg = '') {
  const raw = String(arg || '').trim();
  if (!raw) return { error: 'need text — .enccomment <parent> | <comment>' };
  const parts = raw.split('|').map(s => s.trim()).filter(Boolean);
  if (parts.length === 1) {
    if (parts[0].length > MAX_COMMENT_CHARS)
      return { error: `comment over ${MAX_COMMENT_CHARS} chars` };
    return { mode: 'quoted', parent: '', comments: parts };
  }
  const [parent, ...comments] = parts;
  if (parent.length > MAX_PARENT_CHARS)
    return { error: `parent over ${MAX_PARENT_CHARS} chars` };
  if (comments.length > MAX_COMMENTS)
    return { error: `at most ${MAX_COMMENTS} comments per call` };
  if (comments.some(c => c.length > MAX_COMMENT_CHARS))
    return { error: `comment over ${MAX_COMMENT_CHARS} chars` };
  return { mode: 'parent', parent, comments };
}

export function deriveCommentKey({ secret, parentId, parentAuthor, commenter }) {
  const info = Buffer.from(
    `${parentId}${normalizeJid(parentAuthor)}${normalizeJid(commenter)}Enc Comment`,
    'utf8');
  return Buffer.from(hkdfSync('sha256', Buffer.from(secret),
    Buffer.alloc(32), info, 32));
}

export function encryptComment({ secret, parentId, parentAuthor, commenter, inner }) {
  const key = deriveCommentKey({ secret, parentId, parentAuthor, commenter });
  const encIv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, encIv);
  const encPayload = Buffer.concat(
    [cipher.update(Buffer.from(inner)), cipher.final(), cipher.getAuthTag()]);
  return { encPayload, encIv };
}

// Pull a commentable target out of a reply: stanzaId + participant +
// the quoted message's messageSecret (searched one level into the
// quoted content wrappers). Returns null when any piece is missing —
// without the secret the comment cannot be encrypted for readers.
export function extractQuotedTarget(msg, chat) {
  const findCtx = node => {
    if (!node || typeof node !== 'object') return null;
    if (node.contextInfo?.stanzaId && node.contextInfo?.quotedMessage)
      return node.contextInfo;
    for (const v of Object.values(node)) {
      const hit = findCtx(v);
      if (hit) return hit;
    }
    return null;
  };
  const ctx = findCtx(msg?.message);
  if (!ctx) return null;
  const findSecret = node => {
    if (!node || typeof node !== 'object') return null;
    const s = node.messageContextInfo?.messageSecret;
    if (s && Buffer.from(s).length === 32) return Buffer.from(s);
    for (const v of Object.values(node)) {
      const hit = findSecret(v);
      if (hit) return hit;
    }
    return null;
  };
  const secret = findSecret(ctx.quotedMessage);
  if (!secret) return null;
  return { parentId: String(ctx.stanzaId),
    parentAuthor: normalizeJid(ctx.participant || chat), secret };
}

// Send parent (parent mode) + bounded encrypted comments. Deps are
// injected (proto/generate/relay from the adapter) so the crypto and
// wire shape are unit-testable without a live socket. Every relay is
// timed; a failed comment stops the batch honestly (sent count is
// real, never claimed blind).
export async function sendEncComments({ chat, botJid, parent = '',
  comments = [], target = null, proto, generate, relay,
  sleep = ms => new Promise(r => setTimeout(r, ms)),
  gapMs = COMMENT_GAP_MS } = {}) {
  if (!chat || !botJid) throw new Error('enccomment needs chat + bot identity');
  if (typeof relay !== 'function' || typeof generate !== 'function' || !proto?.Message)
    throw new Error('enccomment relay unavailable on this Baileys build');
  const list = (comments || []).slice(0, MAX_COMMENTS);
  if (!list.length) throw new Error('no comments to send');
  const commenter = normalizeJid(botJid);
  let parentId, parentAuthor, secret;
  if (target) {
    ({ parentId, parentAuthor, secret } = target);
    parentAuthor = normalizeJid(parentAuthor);
  } else {
    secret = randomBytes(32);
    parentAuthor = commenter;
    const gen = generate(chat, { conversation: String(parent).slice(0, MAX_PARENT_CHARS),
      messageContextInfo: { messageSecret: secret } }, { userJid: botJid });
    parentId = gen.key.id;
    await withTimeout(relay(chat, gen.message, { messageId: parentId }),
      RELAY_TIMEOUT_MS, { label: 'enccomment-parent' });
  }
  let sent = 0;
  for (const text of list) {
    const inner = proto.Message.encode({ conversation: String(text),
      messageContextInfo: { messageSecret: randomBytes(32) } }).finish();
    const { encPayload, encIv } = encryptComment(
      { secret, parentId, parentAuthor, commenter, inner });
    const gen = generate(chat, { encCommentMessage: {
      targetMessageKey: { remoteJid: chat,
        fromMe: parentAuthor === commenter, id: parentId,
        participant: parentAuthor },
      encPayload, encIv } }, { userJid: botJid });
    await withTimeout(relay(chat, gen.message, { messageId: gen.key.id }),
      RELAY_TIMEOUT_MS, { label: 'enccomment-comment' });
    sent++;
    if (sent < list.length && gapMs > 0) await sleep(gapMs);
  }
  return { parentId, sent, mode: target ? 'quoted' : 'parent' };
}

const USAGE = '💬 *Encrypted comments* — comments thread under a parent ' +
  'message, readable only by clients holding its secret.\n' +
  '• New thread: `.enccomment <parent text> | <comment> [| <comment>…]` ' +
  `(max ${MAX_COMMENTS} comments)\n` +
  '• On an existing message: reply to a message with `.enccomment <comment>` ' +
  '(works when that message exposes its secret to this account)';

export const ENCCOMMENT_COMMANDS = [{
  name: 'enccomment', category: 'owner', aliases: ['encreply'],
  desc: 'Encrypted comment replies threaded under a parent message (encCommentMessage protocol)',
  usage: '.enccomment <parent> | <comment> [| …] · reply + .enccomment <comment>',
  ownerOnly: true, groupOnly: false, adminOnly: false,
  run: ctx => {
    const p = parseEncComment(ctx.arg);
    if (p.error) return R(`${USAGE}\n⚠️ ${p.error}.`,
      { buttons: [{ id: '.enccomment Galaxy thread | first comment',
        text: '💬 Try a thread' }] });
    return R(p.mode === 'parent'
      ? `💬 Posting parent + ${p.comments.length} encrypted comment${p.comments.length > 1 ? 's' : ''}…`
      : '💬 Threading encrypted comment onto the quoted message…',
      { action: { type: 'encComment', ...p } });
  },
}];
