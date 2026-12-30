import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { normalizePhone, ownerJid, formatPairingCode, pairingInstructions,
  sessionStatus } from '../src/pairing.js';
import { parseVersion, isNewer, checkForUpdate, updateMessage } from '../src/update.js';

test('pairing: normalize/validate numbers', () => {
  assert.equal(normalizePhone('+234 801 234 5678'), '2348012345678');
  assert.equal(normalizePhone('002348012345678'), '2348012345678');
  assert.equal(normalizePhone('08012345678'), null); // local, no country code
  assert.equal(normalizePhone('123'), null);
  assert.equal(normalizePhone(''), null);
  assert.equal(ownerJid('2348012345678'), '2348012345678@s.whatsapp.net');
  assert.equal(ownerJid('2348012345678@s.whatsapp.net'), '2348012345678@s.whatsapp.net');
});

test('pairing: code format + instructions + session status', () => {
  assert.equal(formatPairingCode('abcd1234'), 'ABCD-1234');
  assert.match(pairingInstructions('2348012345678', 'abcd1234'), /ABCD-1234/);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-creds-'));
  assert.equal(sessionStatus(dir).paired, false);
  fs.writeFileSync(path.join(dir, 'creds.json'),
    JSON.stringify({ registered: true, me: { id: '2348:1@s.whatsapp.net' } }));
  assert.equal(sessionStatus(dir).paired, true);
});

test('update: semver compare', () => {
  assert.deepEqual(parseVersion('v2.3.0'), [2, 3, 0]);
  assert.equal(parseVersion('nope'), null);
  assert.equal(isNewer('2.3.0', '2.2.9'), true);
  assert.equal(isNewer('2.3.0', '2.3.0'), false);
  assert.equal(isNewer('2.2.0', '2.3.0'), false);
});

test('update: release check + fallback + offline silent', async () => {
  const rel = async () => ({ ok: true, json: async () =>
    ({ tag_name: 'v9.9.9', html_url: 'https://example.test/r', name: 'v9.9.9' }) });
  const info = await checkForUpdate('2.3.0', rel);
  assert.equal(info.updateAvailable, true);
  assert.match(updateMessage(info), /9\.9\.9/);

  let calls = 0;
  const fallback = async () => (++calls === 1
    ? { ok: false, json: async () => ({}) }
    : { ok: true, json: async () => ({ version: '2.3.0' }) });
  assert.equal((await checkForUpdate('2.3.0', fallback)).updateAvailable, false);

  const offline = async () => { throw new Error('down'); };
  assert.equal((await checkForUpdate('2.3.0', offline)).updateAvailable, false);
});

test('kango gaps: deploy configs, license, changelog, badges present', () => {
  const root = new URL('..', import.meta.url).pathname;
  for (const f of ['render.yaml', 'app.json', 'Procfile', 'railway.toml',
    'koyeb.yaml', 'LICENSE', 'CHANGELOG.md', '.github/workflows/release.yml',
    'scripts/pair.mjs'])
    assert.ok(fs.existsSync(path.join(root, f)), f);
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const needle of ['img.shields.io', 'render.com/deploy?repo=',
    'heroku.com/deploy?template=', 'railway.com/new/template',
    'app.koyeb.com/deploy', 'botkeep.cloud', 'npm run pair',
    'PEACE_UPDATE_NOTIFY'])
    assert.ok(readme.includes(needle), needle);
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.scripts.pair, 'node scripts/pair.mjs');
  assert.match(fs.readFileSync(path.join(root, 'LICENSE'), 'utf8'), /MIT License/);
});
