// Self-command mode — owner testing from the bot account's own
// self-chat ("Message yourself"). Live 2026-12-31: paired fine, owner
// personal number got replies, but self-chat .menu/.house/.careers
// got silence because the adapter dropped every fromMe message.
//
// Safety shape (all must hold):
//  - fromMe AND remoteJid (or its alt) is the bot's OWN number/LID.
//    fromMe in groups/other DMs/status stays ignored — the bot never
//    answers its own outgoing messages to other people.
//  - Dot commands only. Plain self-chat notes/AI chat never trigger.
//  - Loop guard: bot-sent message ids (persisted across restarts),
//    bot reply text echo (consumed once — owner retyping the same
//    command still works), house signature/footer, button footer.
//  - Dedupe: a redelivered message id executes once.

export const normalizeJid = jid => {
  const s = String(jid || '').trim();
  if (!s.includes('@')) return s;
  const [user, server] = s.split('@');
  return `${user.split(':')[0]}@${server}`;
};

// Own identities from Baileys sock.user: {id:'234…:12@s.whatsapp.net',
// lid:'123…@lid'} — either may address the self-chat.
export function ownJids(user) {
  const out = new Set();
  for (const v of [user?.id, user?.lid]) if (v) out.add(normalizeJid(v));
  return out;
}

export function isSelfChatKey(key, user) {
  if (!key?.fromMe || !user) return false;
  const own = ownJids(user);
  if (!own.size) return false;
  return [key.remoteJid, key.remoteJidAlt]
    .some(j => j && own.has(normalizeJid(j)));
}

const FOOTER_RE = /Powered by peacethefirst|Think Creativity · Think Peace/;
// Adapter text-fallback footer: "\n\n.menu galaxy  ·  .house  ·  .channel"
const BUTTON_FOOTER_RE = /\n\s*\.\w+(?:\s+\S+)?(?:\s+·\s+\.\w+(?:\s+\S+)?)+\s*$/;
const DOT_CMD_RE = /^\.\s*(\w+)(?:\s|$)/; // ". cmd" tolerated; engine known-check gates

export class SelfCommandGuard {
  constructor({ sentIds = [], onSent = null, maxIds = 500 } = {}) {
    this.sentIds = new Set(sentIds);
    this.seenIds = new Set();
    this.sentTexts = new Map(); // normalized text -> count pending echo
    this.onSent = onSent;
    this.maxIds = maxIds;
  }
  _trim(set) { while (set.size > this.maxIds) set.delete(set.values().next().value); }
  // Record a bot-sent message id (self-chat sends persist via onSent so
  // a restart replay of our own reply cannot re-execute it).
  noteSent(id) {
    if (!id || this.sentIds.has(id)) return;
    this.sentIds.add(id); this._trim(this.sentIds);
    try { this.onSent?.([id]); } catch {}
  }
  // Record bot reply text BEFORE sending: the fromMe echo can race the
  // send ack, before noteSent(id) lands. Consumed once on echo.
  noteSentText(text) {
    const t = String(text || '').trim();
    if (!t) return;
    this.sentTexts.set(t, (this.sentTexts.get(t) || 0) + 1);
    if (this.sentTexts.size > 100) this.sentTexts.delete(this.sentTexts.keys().next().value);
  }
  admit({ id, body } = {}) {
    const text = String(body || '').trim();
    if (!DOT_CMD_RE.test(text)) return { ok: false, why: 'not-dot-command' };
    if (FOOTER_RE.test(text) || BUTTON_FOOTER_RE.test(text))
      return { ok: false, why: 'bot-footer' };
    if (id && this.sentIds.has(id)) return { ok: false, why: 'bot-sent-id' };
    const pending = this.sentTexts.get(text) || 0;
    if (pending > 0) {
      if (pending === 1) this.sentTexts.delete(text);
      else this.sentTexts.set(text, pending - 1);
      return { ok: false, why: 'bot-reply-echo' };
    }
    if (id) {
      if (this.seenIds.has(id)) return { ok: false, why: 'duplicate' };
      this.seenIds.add(id); this._trim(this.seenIds);
    }
    return { ok: true };
  }
}
