// Real error system (Batch 1 item 9): named failure + plain cause
// + retry-same-action button + support context code. The retry
// button carries a single-use code bound to the person and chat
// that failed; tapping it re-dispatches the original command
// through the full gate chain (permission/state re-checked at tap
// time, never inherited from failure time), and the journal
// idempotency check refuses re-applying a completed economy/
// destructive action. No env names, provider payloads, query ids
// or raw upstream text ever reach the chat (scrubbed here, the
// last line before render).
//
// Counter-design: retry replay duplicating economy actions (single-
// use + journal done-check), retry hijack by another member
// (person+chat binding), destructive retry without re-checking
// permission (full re-dispatch), unbounded retry store (ring+TTL).
import { randomBytes } from 'node:crypto';
import { scrubEnvLeak } from './replyquality.js';

export function classifyFailure(e) {
  const m = String(e?.message || e || '');
  if (e?.code === 'queue_full' || /queue_full/.test(m))
    return { name: 'queue-full', retryable: true,
      cause: 'too many replies are already queued — the bot is ' +
        'shedding load instead of piling up' };
  if (/abort|timed? ?out|timeout/i.test(m))
    return { name: 'timeout', retryable: true,
      cause: 'that took too long and was cut off — the bot is still alive' };
  if (/source returned \d+|HTTP \d{3}|status code \d{3}/i.test(m))
    return { name: 'source-refused', retryable: true,
      cause: 'that source refused the request just now' };
  if (/fetch failed|ENOTFOUND|ECONN|EAI_AGAIN|socket|network|getaddrinfo/i.test(m))
    return { name: 'unreachable', retryable: true,
      cause: "I couldn't reach that source" };
  if (/unexpected token|not valid json|json.*pars|pars.*json/i.test(m))
    return { name: 'unreadable', retryable: true,
      cause: 'that source sent back something unreadable' };
  if (/too-large|too large/i.test(m))
    return { name: 'too-large', retryable: false,
      cause: 'that file is too large for WhatsApp' };
  if (/not-authorized|forbidden|403/i.test(m))
    return { name: 'permission', retryable: false,
      cause: 'WhatsApp refused that — I may need to be an admin here' };
  return { name: 'internal', retryable: true,
    cause: 'something broke on my side handling that' };
}

const B32 = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const supportCode = () =>
  'PX-' + [...randomBytes(6)].map(b => B32[b % B32.length]).join('');

// Bounded single-use retry store. Codes expire; a code belongs to
// one person in one chat and is consumed by the first tap attempt
// that matches its binding (a hijack attempt does NOT consume it).
export class RetryRegistry {
  constructor(cap = 200, ttlMs = 30 * 60000) {
    this.cap = Math.min(1000, Math.max(10, cap));
    this.ttlMs = ttlMs;
    this.map = new Map();
  }
  register({ text, from = '', chat = '', mentions = [] } = {}) {
    const now = Date.now();
    for (const [k, v] of this.map)
      if (now - v.at > this.ttlMs) this.map.delete(k);
    let code = supportCode();
    while (this.map.has(code)) code = supportCode();
    this.map.set(code, { text: String(text || '').slice(0, 200),
      from, chat, at: now,
      mentions: (Array.isArray(mentions) ? mentions : []).slice(0, 5) });
    while (this.map.size > this.cap)
      this.map.delete(this.map.keys().next().value);
    return code;
  }
  // Returns { entry } | { error: 'unknown'|'expired'|'not-yours' }.
  take(code, { from = '', chat = '' } = {}) {
    const entry = this.map.get(String(code || '').toUpperCase());
    if (!entry) return { error: 'unknown' };
    if (Date.now() - entry.at > this.ttlMs) {
      this.map.delete(code); return { error: 'expired' };
    }
    if (entry.from && from && entry.from !== from)
      return { error: 'not-yours' };
    if (entry.chat && chat && entry.chat !== chat)
      return { error: 'not-yours' };
    this.map.delete(String(code).toUpperCase());
    return { entry };
  }
  get size() { return this.map.size; }
}

// Scrub anything that must never render: env names/values, secret
// tokens, URLs with query strings, long digit runs (query ids).
export function scrubForChat(text) {
  return scrubEnvLeak(String(text ?? ''))
    .replace(/https?:\/\/\S+/g, '[link]')
    .replace(/\b\d{12,}\b/g, '[id]')
    .slice(0, 500);
}

// The one error reply shape. Buttons ≤3, retry first, no upsell.
export function errorReply({ cmdText = '', error = null, from = '',
  chat = '', registry = null } = {}) {
  const f = classifyFailure(error);
  const cmd = String(cmdText || '').trim().split(/\s+/)[0] || 'That';
  const code = registry && f.retryable
    ? registry.register({ text: cmdText, from, chat }) : supportCode();
  const buttons = [];
  if (registry && f.retryable)
    buttons.push({ label: '🔁 Try again', id: `.retry ${code}` });
  buttons.push({ label: '🥷 Menu', id: '.menu' });
  return {
    text: scrubForChat(
      `⚠️ *${cmd}* failed (${f.name}) — ${f.cause}. ` +
      `Nothing was charged or changed.\n` +
      `Support code: ${code} — quote it if you report this.`),
    buttons, mentions: [], exactButtons: true,
    supportCode: code, failure: f.name,
  };
}
