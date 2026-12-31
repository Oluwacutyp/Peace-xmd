// Session pairing helper — normalize/validate the bot number, format the
// pairing code for humans, and report whether a saved session exists.
// Pure + offline-testable; whatsapp.js and scripts/pair.mjs share this.
import fs from 'node:fs';
import path from 'node:path';

export function normalizePhone(input) {
  const digits = String(input || '').replace(/\D/g, '').replace(/^00/, '');
  if (!/^\d{8,15}$/.test(digits)) return null;
  if (digits.startsWith('0')) return null; // local format — country code required
  return digits;
}

export function ownerJid(input) {
  const n = normalizePhone(String(input || '').split('@')[0]);
  return n ? `${n}@s.whatsapp.net` : null;
}

export function formatPairingCode(code) {
  const clean = String(code || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;
}

export function pairingInstructions(number, code) {
  return [
    `📲 Pair Peace-xmd to +${number}`,
    code ? `Pairing code: *${formatPairingCode(code)}*` : 'Pairing code appears in the logs.',
    'On that phone: WhatsApp → Settings → Linked devices → Link a device →',
    '“Link with phone number instead” → enter the code.',
    'Use a dedicated number, not your main SIM — automation can flag numbers.',
  ].join('\n');
}

// Custom pairing code: Baileys accepts an optional 8-char code.
export function normalizeCustomCode(input) {
  const clean = String(input || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return clean.length === 8 ? clean : null;
}

// Boot pairing config. PEACE_PAIR_NUMBER + PEACE_PAIR_MODE=qr|code;
// legacy PEACE_PAIRING=<number> still means code mode. No number → QR.
export function resolvePairConfig(env = {}) {
  const number = normalizePhone(env.PEACE_PAIR_NUMBER || env.PEACE_PAIRING);
  const rawMode = String(env.PEACE_PAIR_MODE || '').toLowerCase();
  const mode = rawMode === 'qr' || rawMode === 'code' ? rawMode
    : (number ? 'code' : 'qr');
  return { number, mode: mode === 'code' && !number ? 'qr' : mode,
    customCode: normalizeCustomCode(env.PEACE_PAIR_CUSTOM_CODE) };
}

// CLI: npm run pair -- <number> [--code|--qr] [--custom-code XXXXYYYY]
export function parsePairArgs(argv = []) {
  let number = null, mode = 'code', customCode = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--code') mode = 'code';
    else if (a === '--qr') mode = 'qr';
    else if (a === '--custom-code') customCode = normalizeCustomCode(argv[++i]);
    else if (a.startsWith('--custom-code=')) customCode = normalizeCustomCode(a.slice(14));
    else if (!a.startsWith('--')) number = normalizePhone(a) || number;
  }
  return { number, mode, customCode };
}

// requestPairingCode with exponential backoff; honest error after attempts.
export async function requestPairingCodeWithRetry(sock, number, opts = {}) {
  const attempts = opts.attempts ?? 3;
  const baseDelayMs = opts.baseDelayMs ?? 3000;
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
    const creds = path.join(credsDir, 'creds.json');
    if (!fs.existsSync(creds)) return { paired: false, reason: 'no creds.json yet' };
    const parsed = JSON.parse(fs.readFileSync(creds, 'utf8'));
    return { paired: !!parsed.registered, registered: !!parsed.registered,
      me: parsed.me?.id || null };
  } catch (e) {
    return { paired: false, reason: `creds unreadable: ${e.message}` };
  }
}
