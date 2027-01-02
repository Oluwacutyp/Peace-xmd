// Next45 probe: .settings (owner bot-wide door) wrote every
// scope and called it bot-wide. In DM, group keys landed in
// db.groups[<owner DM jid>] — a phantom group no group reads
// (.settings warnLimit 5 / antilink kick changed nothing real).
// In a group they changed that group only. Personal keys changed
// the owner's personal prefs only. Bool writes rendered *true*.
// Single-key read lowercased camelCase keys and its Set line
// pointed back at .settings for group/personal keys. Bare board
// showed gcevents OFF though it defaults on, and never listed
// autostatus/econseason/pulsefx/sanctionfee.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text });
const G = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true,
  botAdmin: true });

test('ownsettingdoors: .settings writes owner keys only', async () => {
  const p = mk();
  for (const [cmd, door] of [
    ['.settings warnLimit 5', /\.gcsettings warnLimit/],
    ['.settings antilink kick', /\.gcsettings antilink/],
    ['.settings emphasis gaming', /\.gcsettings emphasis/],
    ['.settings focus military', /\.focus me/],
    ['.settings compact on', /\.access compact/],
    ['.settings language yo', /\.access language/],
  ]) {
    const r = await H(p, cmd);
    assert.match(r.text, /nothing changed/, `${cmd}: ${r.text}`);
    assert.match(r.text, door, `${cmd}: ${r.text}`);
    assert.doesNotMatch(r.text, /bot-wide\)/, cmd);
  }
  // No phantom DM group, no personal write snuck through.
  assert.equal(p.db.groups?.['2348065574087@s.whatsapp.net']
    ?.warnLimit, undefined);
  assert.equal(p.db.personalFocus?.['2348065574087@s.whatsapp.net'],
    undefined);
  assert.equal(p.db.accessPrefs?.['2348065574087@s.whatsapp.net']
    ?.compact, undefined);
  // In a group the same refusal holds — not "bot-wide" either.
  const g = await G(p, '.settings warnLimit 7');
  assert.match(g.text, /nothing changed/);
  assert.equal(p.db.groups?.['g@g.us']?.warnLimit, undefined);
  // Owner keys still write, bool renders on/off.
  assert.match((await H(p, '.settings anticall on')).text, /\*on\*/);
  assert.equal(p.db.settings.anticall, true);
  assert.match((await H(p, '.settings anticall off')).text, /\*off\*/);
  assert.equal(p.db.settings.anticall, false);
  // gcsettings refusal for a personal key names its real door.
  assert.match((await G(p, '.gcsettings focus military')).text,
    /\.focus me/);
});

test('ownsettingdoors: read names canonical key + real door', async () => {
  const p = mk();
  const r = await H(p, '.settings warnLimit');
  assert.match(r.text, /\(warnLimit, group\)/);
  assert.match(r.text, /Set: \.gcsettings warnLimit <value>/);
  assert.match((await H(p, '.settings compact')).text,
    /Set: \.access compact on\|off/);
  assert.match((await H(p, '.settings focus')).text,
    /Set: \.focus me <profile>/);
  assert.match((await H(p, '.settings anticall')).text,
    /\*off\*.*Set: \.settings anticall <value>/s);
});

test('ownsettingdoors: bare board shows effective owner state', async () => {
  const p = mk();
  const board = (await H(p, '.settings')).text;
  // Default-true keys read ON before anyone touches them.
  for (const k of ['gcevents', 'autoreply', 'econseason',
    'pulsefx', 'sanctionfee'])
    assert.match(board, new RegExp(`🟢 ${k}\\b`), k);
  for (const k of ['autostatus', 'anticall'])
    assert.match(board, new RegExp(`⚪ ${k}\\b`), k);
  await H(p, '.settings gcevents off');
  assert.match((await H(p, '.settings')).text, /⚪ gcevents\b/);
  assert.doesNotMatch(board, /undefined|null/);
});
