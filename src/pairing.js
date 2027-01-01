// Session pairing helper — normalize/validate the bot number, format the
// pairing code for humans, and report whether a saved session exists.
// Pure + offline-testable; whatsapp.js and scripts/pair.mjs share this.
import fs from 'node:fs';
import path from 'node:path';

const boundedStr = (v, n = 64) =>
  typeof v === 'string' ? v.slice(0, n) : typeof v === 'number' && Number.isFinite(v) ? String(v) : '';
export function normalizePhone(input) {
  // servercap18: unbounded input was regex-scanned whole on boot.
  const digits = boundedStr(input).replace(/\D/g, '').replace(/^00/, '');
  if (!/^\d{8,15}$/.test(digits)) return null;
  if (digits.startsWith('0')) return null; // local format — country code required
  return digits;
}

export function ownerJid(input) {
  const raw = boundedStr(input, 128).trim();
  if (!raw) return null;
  // LID owner ids pass through untouched: mangling a LID's digits into a
  // phone JID invents a person who never sends anything, so owner
  // recognition (and syndicate Boss adoption) silently never matches.
  // servercap18: 'abc@lid'/'x@y@lid' invented an owner LID that
  // never matches a real sender (owner recognition silently dead).
  if (raw.endsWith('@lid')) {
    const lid = raw.slice(0, -4).split(':')[0];
    return /^\d{3,20}$/.test(lid) ? `${lid}@lid` : null;
  }
  // Device-suffixed JIDs (234...:2@s.whatsapp.net): strip the device
  // BEFORE digit-normalizing, or it concatenates into a wrong number.
  const n = normalizePhone(raw.split('@')[0].split(':')[0]);
  return n ? `${n}@s.whatsapp.net` : null;
}

export function formatPairingCode(code) {
  // servercap18: a non-8 code was echoed unbounded into instructions.
  const clean = boundedStr(code, 32).replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : '';
}

export function pairingInstructions(number, code, opts = {}) {
  opts = opts && typeof opts === 'object' ? opts : {};
  const lines = [
    `📲 Pair Peace-xmd to +${normalizePhone(number) || 'your number'}`,
    formatPairingCode(code) ? `Pairing code: *${formatPairingCode(code)}*` : 'Pairing code appears in the logs.',
    'On that phone: WhatsApp → Settings → Linked devices → Link a device →',
    '“Link with phone number instead” → enter the code.',
  ];
  // A fresh request invalidates the previous random code, and WhatsApp
  // expires codes within minutes — relayed codes read "incorrect".
  // A custom code is re-registered identically on every refresh, so it
  // stays enterable; say so, and stamp when this one was issued.
  if (opts.customCode) lines.push(
    'Custom code: requested once per connection, enter it before restarting the bot.');
  else if (code) lines.push(
    // servercap18: corrupt opts.now threw RangeError on the pair door.
    `Issued ${new Date(Number.isFinite(opts.now) ? opts.now : Date.now()).toISOString()} — enter promptly; ` +
    'restarting the bot or requesting a new code invalidates this one.');
  lines.push('Use a dedicated number, not your main SIM — automation can flag numbers.');
  return lines.join('\n');
}

// Custom pairing code: Baileys accepts an optional 8-char code.
export function normalizeCustomCode(input) {
  const clean = boundedStr(input, 32).replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return clean.length === 8 ? clean : null;
}

// Boot pairing config. PEACE_PAIR_NUMBER + PEACE_PAIR_MODE=qr|code;
// legacy PEACE_PAIRING=<number> still means code mode. No number → QR.
export function resolvePairConfig(env = {}) {
  env = env && typeof env === 'object' ? env : {};
  const number = normalizePhone(env.PEACE_PAIR_NUMBER || env.PEACE_PAIRING);
  const rawMode = boundedStr(env.PEACE_PAIR_MODE, 16).toLowerCase();
  const mode = rawMode === 'qr' || rawMode === 'code' ? rawMode
    : (number ? 'code' : 'qr');
  const customCode = normalizeCustomCode(env.PEACE_PAIR_CUSTOM_CODE);
  // Rotation: every requestPairingCode invalidates the previous random
  // code, so 60s rotation made relayed codes read "incorrect" live.
  // Default 180s window; custom codes refresh at 60s (same string,
  // re-registered before WhatsApp expiry). Clamp 30s..600s.
  const rawRotate = Number(env.PEACE_PAIR_ROTATE_MS);
  const rotateMs = Number.isFinite(rawRotate) && rawRotate > 0
    ? Math.min(600000, Math.max(30000, rawRotate))
    : (customCode ? 60000 : 180000);
  return { number, mode: mode === 'code' && !number ? 'qr' : mode,
    customCode, rotateMs };
}

// CLI: npm run pair -- <number> [--code|--qr] [--custom-code XXXXYYYY]
export function parsePairArgs(argv = []) {
  // servercap18: non-string argv crashed the pair CLI; unknown
  // flags were silently ignored (a typo'd --qr paired by code).
  let number = null, mode = 'code', customCode = null;
  const args = Array.isArray(argv) ? argv.slice(0, 16) : [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (typeof a !== 'string') continue;
    if (a === '--code') mode = 'code';
    else if (a === '--qr') mode = 'qr';
    else if (a === '--custom-code') customCode = normalizeCustomCode(argv[++i]);
    else if (a.startsWith('--custom-code=')) customCode = normalizeCustomCode(a.slice(14));
    else if (a.startsWith('--')) { /* unknown flag: named by caller via mode staying, never a number */ }
    else if (!a.startsWith('--')) number = normalizePhone(a) || number;
  }
  return { number, mode, customCode };
}

// requestPairingCode with exponential backoff; honest error after attempts.
export async function requestPairingCodeWithRetry(sock, number, opts = {}) {
  opts = opts && typeof opts === 'object' ? opts : {};
  // servercap18: attempts=100000 hammered companion_hello 100k
  // times (the live rate-limit root cause); NaN threw undefined.
  const attempts = Number.isFinite(opts.attempts)
    ? Math.min(5, Math.max(1, Math.floor(opts.attempts))) : 3;
  const baseDelayMs = Number.isFinite(opts.baseDelayMs)
    ? Math.min(60000, Math.max(0, opts.baseDelayMs)) : 3000;
  const sleep = opts.sleep || (ms => new Promise(r => setTimeout(r, ms)));
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      return opts.customCode
        ? await sock.requestPairingCode(number, opts.customCode)
        : await sock.requestPairingCode(number);
    } catch (e) {
      lastErr = e;
      if (i < attempts - 1) await sleep(baseDelayMs * 2 ** i);
    }
  }
  throw lastErr;
}

export function sessionStatus(credsDir) {
  try {
    const creds = path.join(boundedStr(credsDir, 512) || '.creds', 'creds.json');
    if (!fs.existsSync(creds)) return { paired: false, reason: 'no creds.json yet' };
    // servercap18: a corrupt/huge creds.json was read+parsed whole
    // on the status door (OOM); me.id echoed unbounded.
    if (fs.statSync(creds).size > 1048576)
      return { paired: false, reason: 'creds.json too large — corrupt session' };
    const parsed = JSON.parse(fs.readFileSync(creds, 'utf8'));
    const reg = !!(parsed && typeof parsed === 'object' && parsed.registered);
    return { paired: reg, registered: reg,
      me: typeof parsed?.me?.id === 'string' ? parsed.me.id.slice(0, 64) : null };
  } catch (e) {
    return { paired: false, reason: `creds unreadable: ${String(e?.message || e).slice(0, 160)}` };
  }
}

// --- Pairing controller: ONE request per connection generation ---
// Live root cause (2026-12-31): requesting on a rotation timer (60s
// custom / 180s random) + 3x retry hammered companion_hello; every new
// request invalidates the previous registration and WhatsApp rate-limits
// the companion, so relayed codes read "incorrect" and eventually no
// code registers at all. A code is requested once when the first QR
// ref arrives (socket registered, pair-device received), then left
// alone. Only a new connection generation (reconnect/restart) or an
// explicit force may request again.
export class PairingController {
  constructor({ request, now = Date.now, failCooldownMs = 120000 } = {}) {
    this.request = request;
    this.now = typeof now === 'function' ? now : Date.now;
    // servercap18: NaN cooldown disabled the no-hammer law.
    this.failCooldownMs = Number.isFinite(failCooldownMs)
      ? Math.min(3600000, Math.max(0, failCooldownMs)) : 120000;
    this.generation = 0; this.inflight = null;
    this.code = null; this.codeAt = 0; this.failedAt = 0; this.lastError = null;
  }
  newGeneration() {
    this.generation++; this.inflight = null;
    this.code = null; this.codeAt = 0; this.failedAt = 0; this.lastError = null;
  }
  // Returns {code, fresh} | {code:null, error, cooldown} — never throws,
  // never re-requests while a code for this generation exists.
  async ensure(number, customCode, { force = false } = {}) {
    if (this.code && !force) return { code: this.code, fresh: false, at: this.codeAt };
    if (this.inflight) return this.inflight.then(r => ({ ...r, fresh: false }));
    if (!force && this.failedAt && this.now() - this.failedAt < this.failCooldownMs)
      return { code: null, error: this.lastError, cooldown: true };
    const gen = this.generation;
    this.inflight = (async () => {
      try {
        const code = await this.request(number, customCode);
        if (gen === this.generation) {
          this.code = code; this.codeAt = this.now(); this.failedAt = 0;
        }
        return { code, fresh: true, at: this.codeAt };
      } catch (e) {
        if (gen === this.generation) { this.failedAt = this.now(); this.lastError = e; }
        return { code: null, error: e, cooldown: false };
      } finally { if (gen === this.generation) this.inflight = null; }
    })();
    return this.inflight;
  }
}

// Stale unpaired creds: requestPairingCode stamps creds.me before the
// link completes. If a restart lands with me set but no pairingCode
// (or a different number), Baileys sends a LOGIN node for a device
// that never registered and pairing can never succeed. Clear the
// half-registration; keep keys/adv secret. Returns true if cleared.
export function sanitizeUnpairedCreds(creds, pairNumber) {
  if (!creds || creds.registered) return false;
  const meNum = boundedStr(creds.me?.id, 64).split('@')[0].split(':')[0];
  const stale = creds.me && (!creds.pairingCode ||
    (pairNumber && meNum && meNum !== pairNumber));
  if (!stale) return false;
  delete creds.me; delete creds.pairingCode;
  return true;
}
