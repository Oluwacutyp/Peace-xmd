// Next48 probe (next47 residual: non-schema stored junk): a
// legacy group store { antiforeign:'off', antifake:'off' } read
// OFF at the .antiforeign door but the WhatsApp join guard used
// truthiness, so every joiner was removed for not starting with
// 'off' (antifake junk alone removed every non-234 joiner).
// .antifake/.antigm/.antigst/.amute doors said ON for junk while
// engine readers (=== true) said off, migrateSettings cleaned
// none of these non-schema keys, and accessPrefs junk
// { compact:'off', audioReply:'banana' } turned every access
// preference ON while resolveSetting returned the raw string.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { migrateSettings, resolveSetting } from '../src/settings.js';
import { accessPrefsOf } from '../src/discovery.js';

const G = '120363000000000000@g.us';
const ME = '2348065574087@s.whatsapp.net';
const mk = () => {
  const p = new Peace({ owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
  p.db.groups[G] = { antiforeign: 'off', antifake: 'off',
    antigm: 'off', antigst: 'banana', amute: 'off' };
  p.db.accessPrefs = { [ME]: { compact: 'off', largeText: 'off',
    audioReply: 'banana', reducedButtons: 'off',
    language: 'banana' } };
  return p;
};
const admin = (p, text) => p.handle({ from: ME, name: 'Peace',
  chat: G, text, isGroup: true, isAdmin: true, botAdmin: true });

test('joinguardjunk: junk join/access doors read off', async () => {
  const p = mk(); // no migrate: readers themselves must be safe
  for (const c of ['.antifake status', '.antigm status',
    '.antigst status', '.amute status']) {
    const r = await admin(p, c);
    assert.match(r.text, /off/i, `${c} said on for junk: ${r.text}`);
    assert.doesNotMatch(r.text, /\*ON\*|: on\b/i, c);
  }
  assert.match((await admin(p, '.antiforeign status')).text,
    /Anti-foreign: off/);
  assert.deepEqual(accessPrefsOf(p.db, ME),
    { compact: false, largeText: false, audioReply: false,
      reducedButtons: false, language: 'en' });
  assert.equal(resolveSetting(p.db, 'compact', { from: ME }).value,
    false);
  assert.equal(resolveSetting(p.db, 'language', { from: ME }).value,
    'en');
  const { joinCountryCode } = await import('../src/settings.js');
  assert.equal(joinCountryCode(p.db.groups[G]), null);
  assert.equal(joinCountryCode({ antiforeign: '234' }), '234');
  assert.equal(joinCountryCode({ antifake: true }), '234');
  assert.equal(joinCountryCode({ antiforeign: '1',
    antifake: true }), '1');
});

test('joinguardjunk: migrate drops junk, keeps real values', () => {
  const p = mk();
  p.db.groups['120363000000000001@g.us'] =
    { antiforeign: '234', antifake: true, antigst: true };
  p.db.accessPrefs['2348000000001@s.whatsapp.net'] =
    { compact: true, language: 'yo' };
  migrateSettings(p.db);
  const g = p.db.groups[G];
  for (const k of ['antiforeign', 'antifake', 'antigm', 'antigst',
    'amute'])
    assert.equal(g[k], undefined, `${k} junk kept: ${g[k]}`);
  const kept = p.db.groups['120363000000000001@g.us'];
  assert.equal(kept.antiforeign, '234');
  assert.equal(kept.antifake, true);
  assert.equal(kept.antigst, true);
  assert.deepEqual(p.db.accessPrefs[ME], {});
  assert.deepEqual(
    p.db.accessPrefs['2348000000001@s.whatsapp.net'],
    { compact: true, language: 'yo' });
});

test('joinguardjunk: real doors still turn on and off', async () => {
  const p = mk();
  assert.match((await admin(p, '.antiforeign 234')).text, /\+234/);
  assert.equal(p.db.groups[G].antiforeign, '234');
  assert.match((await admin(p, '.antifake on')).text, /\*ON\*/);
  assert.equal(p.db.groups[G].antifake, true);
  assert.match((await admin(p, '.antigst on')).text, /on/);
  assert.equal(p.db.groups[G].antigst, true);
  assert.match((await admin(p, '.antiforeign off')).text, /off/);
  assert.equal(p.db.groups[G].antiforeign, null);
});
