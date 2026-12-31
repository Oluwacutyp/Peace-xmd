#!/usr/bin/env node
// Session pairing helper:
//   npm run pair -- 2348xxxxxxxxx --code [--custom-code PEACE123]
//   npm run pair -- 2348xxxxxxxxx --qr
// Validates the number, reports any existing session, then starts the bot
// in the chosen mode (default: pair code, no QR scan needed).
// PEACE_OWNER defaults to the same number; override by exporting it first.
import { spawn } from 'node:child_process';
import readline from 'node:readline';
import { normalizePhone, ownerJid, pairingInstructions, sessionStatus, parsePairArgs }
  from '../src/pairing.js';

const args = parsePairArgs(process.argv.slice(2));
let number = args.number || normalizePhone(process.env.PEACE_PAIR_NUMBER || process.env.PEACE_PAIRING);
if (!number) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise(r =>
    rl.question('Bot WhatsApp number with country code (e.g. 2348xxxxxxxxx): ', r));
  rl.close();
  number = normalizePhone(answer);
}
if (!number) {
  console.error('❌ Invalid number — use full international format, digits only, no leading 0.');
  process.exit(1);
}

const credsDir = process.env.PEACE_CREDS || '.creds';
const status = sessionStatus(credsDir);
if (status.paired) {
  console.log(`✅ Existing paired session found (${status.me || 'registered'}) in ${credsDir}.`);
  console.log('Starting normally — delete the creds folder only if you want to re-pair.');
} else if (args.mode === 'qr') {
  console.log('📲 QR mode: scan the QR printed below — WhatsApp → Settings →',
    'Linked devices → Link a device.');
} else {
  console.log(pairingInstructions(number, args.customCode));
}

const child = spawn(process.execPath, ['src/whatsapp.js'], {
  stdio: 'inherit',
  env: { ...process.env, PEACE_PAIR_NUMBER: number, PEACE_PAIR_MODE: args.mode,
    ...(args.customCode ? { PEACE_PAIR_CUSTOM_CODE: args.customCode } : {}),
    PEACE_OWNER: process.env.PEACE_OWNER || ownerJid(number) },
});
child.on('exit', code => process.exit(code ?? 0));
