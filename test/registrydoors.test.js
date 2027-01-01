// Next41 census probe: bare replies + button taps for all 3,691
// primaries (11,096 taps) — .getcmd said "Unknown command" for every
// one of the 42 economy primaries (ping/wallet/slots/…) and for
// .menu, because allCommands() returned COMMANDS without the
// economy registry; its bare Try ".getcmd Peace" looped to the same
// unknown. .help menu likewise. Slots Spin again/Forbes button ids
// were label text ("🎰 Spin again: .slots 1000"), not commands —
// tapping them sent dead text. Registry doors must tell the truth.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text, extra = {}) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text, ...extra });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);

test('registrydoors: getcmd/help know economy primaries and menu', async () => {
  for (const name of ['wallet', 'ping', 'slots', 'daily', 'menu', 'help']) {
    const r = await H(mk(), `.getcmd ${name}`);
    assert.doesNotMatch(r.text, /Unknown command/, `.getcmd ${name}: ${r.text}`);
    assert.match(r.text, new RegExp(`\\.${name}\\b`), r.text);
  }
  const bare = await H(mk(), '.getcmd');
  const tryId = ids(bare).find(id => id.startsWith('.getcmd '));
  assert.ok(tryId, `bare getcmd Try button: ${ids(bare)}`);
  assert.doesNotMatch((await H(mk(), tryId)).text, /Unknown command/);
  const help = await H(mk(), '.help menu');
  assert.doesNotMatch(help.text, /No command/, help.text);
  assert.match(help.text, /\.menu/);
  assert.match((await H(mk(), '.getcmd nosuchcmdxyz')).text, /Unknown command/);
});

test('registrydoors: guide/menu2 count primaries once, economy listed', async () => {
  const guide = await H(mk(), '.guide');
  assert.match(guide.text, new RegExp(`${ALL_COMMANDS.length} commands`), guide.text.slice(0, 300));
  assert.match(guide.text, /\.menu economy — 75 commands/); // 33 + 42 economy primaries
  const menu2 = await H(mk(), '.menu2');
  assert.match(menu2.text, new RegExp(`${ALL_COMMANDS.length} commands`), menu2.text.slice(0, 300));
  assert.match(menu2.text, /\*economy\* \(75\)/);
});

test('registrydoors: slots buttons are tappable commands', async () => {
  const p = mk();
  const r = await H(p, '.slots 100');
  const spin = ids(r).find(id => id.startsWith('.slots'));
  assert.equal(spin, '.slots 100', ids(r));
  assert.ok(ids(r).includes('.forbes'), ids(r));
  for (const id of ids(r)) assert.ok(id.startsWith('.'), `dead button id: ${id}`);
  const again = await H(p, spin);
  assert.match(again.text, /Wallet: ₦/, again.text);
});
