// Next46 probe: direct AUTO toggle doors read stored truthiness,
// so .gcevents bare/junk said "off" while the board, .getvar and
// the welcome reader (settings.gcevents !== false) all say ON by
// default — and its button offered ".gcevents on". Legacy junk
// strings ("off"/"banana") stored by old doors read ON in direct
// doors and the board while .getvar showed the raw string. And
// 13 setting keys with no direct door (.econseason, .pulsefx,
// .sanctionfee, .statusReactMode, .warnLimit, .compact, ...)
// answered Unknown command / did-you-mean nonsense instead of
// naming the door that owns them.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { migrateSettings } from '../src/settings.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text });

test('settingnamedoors: AUTO doors show effective value', async () => {
  const p = mk();
  const bare = await H(p, '.gcevents');
  assert.match(bare.text, /master switch: on/, bare.text);
  assert.ok(bare.buttons.some(b =>
    (b.id || b) === '.gcevents off'), JSON.stringify(bare.buttons));
  assert.match((await H(p, '.gcevents banana')).text,
    /is on — nothing changed/);
  await H(p, '.gcevents off');
  assert.match((await H(p, '.gcevents')).text, /master switch: off/);
  // Default-off doors unchanged.
  assert.match((await H(p, '.autoread')).text, /: off/);
});

test('settingnamedoors: legacy junk reads as default everywhere', async () => {
  const p = mk();
  p.db.settings = { gcevents: 'off', autoread: 'off',
    stealth: 'banana', anticall: 'off', selfreply: 'off' };
  migrateSettings(p.db); // as at load/restart
  assert.match((await H(p, '.anticall')).text, /Anti-call: \*off\*/);
  assert.match((await H(p, '.selfreply')).text, /Self-reply: off/);
  assert.match((await H(p, '.gcevents')).text, /master switch: on/);
  assert.match((await H(p, '.autoread')).text, /: off/);
  assert.match((await H(p, '.stealth')).text, /: off/);
  assert.match((await H(p, '.getvar autoread')).text,
    /autoread = false/);
  assert.match((await H(p, '.getvar gcevents')).text,
    /gcevents = true/);
  const board = (await H(p, '.settings')).text;
  assert.match(board, /⚪ autoread\b/);
  assert.match(board, /🟢 gcevents\b/);
});

test('settingnamedoors: setting name names its real door', async () => {
  const p = mk();
  for (const [cmd, door] of [
    ['.econseason off', /\.settings econseason <value>/],
    ['.pulsefx', /\.settings pulsefx <value>/],
    ['.sanctionfee', /\.settings sanctionfee <value>/],
    ['.statusreactmode', /\.settings statusReactMode <value>/],
    ['.statusreactemoji', /\.settings statusReactEmoji <value>/],
    ['.warnlimit', /\.gcsettings warnLimit <value>/],
    ['.assistantmemory', /\.gcsettings assistantMemory <value>/],
    ['.compact on', /\.access compact on\|off/],
    ['.language', /\.access language <code>/],
  ]) {
    const r = await H(p, cmd);
    assert.match(r.text, door, `${cmd}: ${r.text}`);
    assert.doesNotMatch(r.text, /Unknown command/, cmd);
    assert.match(r.text, /nothing changed/, cmd);
  }
  // Guidance never writes: econseason still default-on unset.
  assert.equal(p.db.settings?.econseason, undefined);
  // A real unknown still gets did-you-mean.
  assert.match((await H(p, '.zzqqxx')).text, /Unknown command/);
});
