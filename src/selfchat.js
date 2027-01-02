// Self-command mode — owner testing from the bot account's own
// self-chat ("Message yourself"). Live 2026-12-31: paired fine, owner
// personal number got replies, but self-chat .menu/.house/.careers
// got silence because the adapter dropped every fromMe message.
//
// .selfreply (owner 2026-12-31): a persisted toggle extending this to
// groups/DMs so Muse can test from the bot account in the group.
// Default OFF = the shape below. ON admits own dot commands in
// groups/DMs through the SAME loop guard — bot replies (sent ids,
// reply-text echo, house/button footer) never re-enter, so no loop.
//
// Safety shape (all must hold):
//  - fromMe AND (remoteJid/alt is the bot's OWN number/LID, OR
//    settings.selfreply is on and the chat is a group/DM — never
//    status/broadcast).
//  - Dot commands only. Plain self-chat notes/AI chat never trigger.
//  - Loop guard: bot-sent message ids (self-chat persisted across
//    restarts; group/DM in-memory — append backlog never commands),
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
  // a restart replay of our own reply cannot re-execute it; group/DM
  // sends under .selfreply stay in-memory — persisting every group
  // reply would save the whole db per message on a 256MB host, and
  // offline-append backlog never becomes commands anyway).
  noteSent(id, persist = true) {
    if (!id || this.sentIds.has(id)) return;
    this.sentIds.add(id); this._trim(this.sentIds);
    if (persist) try { this.onSent?.([id]); } catch {}
  }
  // Record bot reply text BEFORE sending: the fromMe echo can race the
  // send ack, before noteSent(id) lands. Consumed once on echo.
  noteSentText(text) {
    const t = String(text || '').trim();
    if (!t) return;
    this.sentTexts.set(t, (this.sentTexts.get(t) || 0) + 1);
    if (this.sentTexts.size > 100) this.sentTexts.delete(this.sentTexts.keys().next().value);
  }
  admit({ id, body, formOpen = false } = {}) {
    const text = String(body || '').trim();
    // Plain self text stays notes/AI chat — EXCEPT an open text
    // form for this person in this chat: its free-text/number
    // step is answered by plain typing, and dot-only admission
    // left step 3 dead in self-chat (owner live). Bot echo /
    // sent-id / footer / dedupe guards below still apply.
    if (!DOT_CMD_RE.test(text) && !formOpen)
      return { ok: false, why: 'not-dot-command' };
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

// .selfreply toggle (settings.selfreply, default off).
export const selfReplyEnabled = settings => settings?.selfreply === true;

// One admission decision for a fromMe message. Self-chat always
// eligible; groups/DMs only while the toggle is on; status and
// broadcast lists never. Everything admitted still passes the loop
// guard (dot-only, bot-sent ids, reply echo, footer, dedupe).
export function admitSelfMessage({ key, body, settings, user, guard, formOpen = false } = {}) {
  if (!key?.fromMe) return { ok: false, why: 'not-from-me' };
  const selfChat = isSelfChatKey(key, user);
  if (!selfChat) {
    if (!selfReplyEnabled(settings)) return { ok: false, why: 'selfreply-off' };
    const chat = String(key.remoteJid || '');
    if (!chat.endsWith('@g.us') && !chat.endsWith('@s.whatsapp.net')
        && !chat.endsWith('@lid') && !chat.endsWith('@newsletter'))
      return { ok: false, why: 'not-group-or-dm' };
  }
  const r = guard.admit({ id: key.id, body, formOpen });
  return { ...r, selfChat };
}

// A dot command never dies silently: engine gates returning null
// (stopped/banned/mode) read as "bot dead" to the tester. Plain
// chat keeps null (no reply is correct there).
export function ensureDotReply(body, reply) {
  if (reply) return reply;
  if (!/^[.!/#]\s*\w+/.test(String(body || '').trim())) return reply;
  return { text: '⚠️ That command hit a gate on my side (mode/ban/stop) — the bot is alive. Try .ping or .menu.',
    buttons: [{ label: '🏓 Ping', id: '.ping' }, { label: '🥷 Menu', id: '.menu' },
      { label: '🏠 House', id: '.house' }], mentions: [] };
}
