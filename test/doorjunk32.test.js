// Next91 probe: owner-settings exact shapes.
// Junk prefix (object/5000-char) crashed/walled every command
// (engine prefix.replace on a non-string); junk mode walled
// .stats/.ping and resolved raw; junk autobio (5000 chars +
// forged line) walled .autobio/.settings; junk aiProviders
// walled .aiprovider status. Writer shapes only: prefix 1-2
// non-space chars, mode public|self, autobio <=120 one line
// or null, aiProviders off|provider list. Real kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { migrateSettings, resolveSetting, variableValue,
  ownerVariable } from '../src/settings.js';
import { COMMANDS } from '../src/commands.js';
import { FEE_COMMANDS } from '../src/feegaps.js';
import { AIINTENT_COMMANDS } from '../src/aiintent.js';
const find = (list, n) => list.find(c => c.name === n);
const junkDb = () => ({ users: {}, groups: {}, banned: [],
  settings: { prefix: { x: 1 }, mode: 'm'.repeat(5000) + '\nforged mode',
    autobio: 'b'.repeat(5000) + '\nforged bio',
    aiProviders: 'p'.repeat(5000) + '\nforged providers' } });

test('doorjunk32: junk owner settings never wall/crash', () => {
  const db = junkDb();
  migrateSettings(db);
  assert.equal(resolveSetting(db, 'prefix').value, '.');
  assert.equal(resolveSetting(db, 'mode').value, 'public');
  assert.equal(variableValue(db, ownerVariable('prefix')), '.');
  assert.equal(variableValue(db, ownerVariable('mode')), 'public');
  assert.equal(variableValue(db, ownerVariable('autobio')), 'off');
  const ctx = { u: {}, args: [], arg: '', mentions: [],
    peace: { db }, from: 'a', chat: 'a', isGroup: false };
  for (const [list, name] of [[COMMANDS, 'stats'],
      [FEE_COMMANDS, 'settings'], [FEE_COMMANDS, 'autobio'],
      [AIINTENT_COMMANDS, 'aiprovider']]) {
    const r = find(list, name).run(ctx);
    assert.ok(r.text.length < 2000, name + ' wall: ' + r.text.length);
    assert.doesNotMatch(r.text, /forged|mmmm|bbbb|pppp/, name);
  }
  // Long-string prefix alone (no migrate) reads default too.
  const db2 = { settings: { prefix: 'x'.repeat(5000),
    mode: 'banana', autobio: { y: 2 } } };
  assert.equal(variableValue(db2, ownerVariable('prefix')), '.');
  assert.equal(resolveSetting(db2, 'mode').value, 'public');
  assert.equal(variableValue(db2, ownerVariable('autobio')), 'off');
});

test('doorjunk32: junk aiProviders status bounded', () => {
  const db = junkDb();
  const r = find(AIINTENT_COMMANDS, 'aiprovider').run(
    { args: [], peace: { db }, from: 'a' });
  assert.ok(r.text.length < 1000, 'wall: ' + r.text.length);
  assert.doesNotMatch(r.text, /forged|pppp/);
});

test('doorjunk32: real owner settings kept at face', () => {
  const db = { users: {}, groups: {}, banned: [],
    settings: { prefix: '!!', mode: 'self',
      autobio: 'Peace Galaxy — alive', aiProviders: 'gemini,groq' } };
  migrateSettings(db);
  assert.equal(db.settings.prefix, '!!');
  assert.equal(db.settings.mode, 'self');
  assert.equal(db.settings.autobio, 'Peace Galaxy — alive');
  assert.equal(db.settings.aiProviders, 'gemini,groq');
  assert.equal(resolveSetting(db, 'mode').value, 'self');
  const r = find(AIINTENT_COMMANDS, 'aiprovider').run(
    { args: [], peace: { db }, from: 'a' });
  assert.match(r.text, /gemini,groq/);
  const s = find(COMMANDS, 'stats').run(
    { args: [], peace: { db }, from: 'a' });
  assert.match(s.text, /Mode self/);
});
