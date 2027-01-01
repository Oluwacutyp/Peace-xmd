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
  // servercap16: bound the scan — a megabyte upstream message was
  // regex-scanned whole on the reply path.
  let m = '';
  try { m = String(e?.message || e || '').slice(0, 2000); } catch { m = ''; }
  // Music ladder verdicts name themselves (live .play Asake:
  // all-rung miss classified "internal" — generic break). Checked
  // before HTTP/timeout: the final message carries rung reasons
  // containing those words.
  if (/no full track/i.test(m))
    return { name: 'no-full-track', retryable: true,
      cause: 'no source had the full track (previews are never ' +
        'sent as the song) — ' + scrubForChat(m).slice(0, 220) };
  if (/preview\/short result rejected|duration unverified/i.test(m))
    return { name: 'preview-rejected', retryable: true,
      cause: 'only a short preview was found, and previews are ' +
        'never sent as the song' };
  if (/already fetching a song|music queue is full/i.test(m))
    return { name: 'music-queue', retryable: true,
      cause: scrubForChat(m).slice(0, 160) };
  if (/provisioning failed|no python3/i.test(m))
    return { name: 'downloader-unavailable', retryable: true,
      cause: 'the downloader engine could not be provisioned on this host' };
  if (/memory limit/i.test(m))
    return { name: 'memory-limit', retryable: true,
      cause: "the downloader hit this host's memory limit and was " +
        'stopped to keep the bot alive' };
  if (/LOGIN_REQUIRED|sign in to confirm|private or requires login/i.test(m))
    return { name: 'login-walled', retryable: true,
      cause: 'that source login-walled this host' };
  if (/DRM-protected|region-restricted|blocked automated access/i.test(m))
    return { name: 'source-blocked', retryable: false,
      cause: scrubForChat(m).slice(0, 160) };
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
    // servercap16: NaN cap made the ring unbounded (size > NaN is
    // false); NaN/Infinity ttl never expired. Clamp both.
    this.cap = typeof cap === 'number' && Number.isFinite(cap)
      ? Math.min(1000, Math.max(10, Math.floor(cap))) : 200;
    this.ttlMs = typeof ttlMs === 'number' && Number.isFinite(ttlMs)
      ? Math.min(86400000, Math.max(1000, Math.floor(ttlMs)))
      : 30 * 60000;
    this.map = new Map();
  }
  register({ text, from = '', chat = '', mentions = [] } = {}) {
    const now = Date.now();
    for (const [k, v] of this.map)
      if (now - v.at > this.ttlMs) this.map.delete(k);
    let code = supportCode();
    while (this.map.has(code)) code = supportCode();
    const boundId = v => typeof v === 'string' ? v.slice(0, 128) : '';
    this.map.set(code, { text: String(text || '').slice(0, 200),
      from: boundId(from), chat: boundId(chat), at: now,
      mentions: (Array.isArray(mentions) ? mentions : [])
        .filter(m => typeof m === 'string').map(m => m.slice(0, 128))
        .slice(0, 5) });
    while (this.map.size > this.cap)
      this.map.delete(this.map.keys().next().value);
    return code;
  }
  // Returns { entry } | { error: 'unknown'|'expired'|'not-yours' }.
  take(code, { from = '', chat = '' } = {}) {
    const key = String(code || '').toUpperCase().slice(0, 32);
    const entry = this.map.get(key);
    if (!entry) return { error: 'unknown' };
    if (!Number.isFinite(entry.at) || Date.now() - entry.at > this.ttlMs) {
      this.map.delete(key); return { error: 'expired' };
    }
    // servercap16: an empty tapper identity used to skip the binding
    // check entirely — anyone could spend a victim's retry/confirm
    // code. Binding is exact equality now.
    const boundId = v => typeof v === 'string' ? v.slice(0, 128) : '';
    if (boundId(entry.from) !== boundId(from) ||
        boundId(entry.chat) !== boundId(chat))
      return { error: 'not-yours' };
    this.map.delete(key);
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
  const cmd = (String(cmdText || '').slice(0, 200).trim().split(/\s+/)[0] || 'That').slice(0, 40);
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
