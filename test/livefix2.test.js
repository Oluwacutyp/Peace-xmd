// Owner live 2026-12-31: (1) .daily cooldown card ended "▶ Try: .daily"
// — suggesting the command just ran. Never suggest same command on
// cooldown/refusal; Meanwhile = other actions. (2) .wallet card thin,
// withdraw-all button with empty bank.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const F = '2348065574087@s.whatsapp.net';
const mk = () => { const p = new Peace({ owner: F });
  return { p, run: t => p.handle({ from: F, chat: F, text: t }) }; };

test('cooldown card never suggests the command just ran', async () => {
  const { run } = mk();
  await run('.daily');
  const r = await run('.daily');
  assert.match(r.text, /Ready \d{1,2}:\d{2}:\d{2} (AM|PM) WAT\./);
  assert.doesNotMatch(r.text, /Try: \.daily\b/);
  const ids = r.buttons.map(x => x.id || x);
  assert.ok(!ids.includes('.daily'), 'no .daily button');
  for (const d of ['.work', '.shop', '.galaxy', '.nextmove'])
    assert.ok(ids.includes(d), `meanwhile door ${d}`);
});

test('thin refusal never suggests same bare command', async () => {
  const { run } = mk();
  const r = await run('.withdraw 10015100159');
  assert.doesNotMatch(r.text || '', /Try: \.withdraw\s*(\n|╰)/);
});

test('wallet is a rich card with complete amount buttons', async () => {
  const { p, run } = mk();
  const u = p.user(F); u.wallet = 610000; u.bank = 200000; u.level = 3; u.xp = 250;
  const r = await run('.wallet');
  assert.match(r.text, /┌─ム/);
  assert.match(r.text, /Wallet ₦610,000/);
  assert.match(r.text, /Bank ₦200,000/);
  assert.match(r.text, /Lv 3|Level 3/);
  assert.ok(r.buttons.some(b => /^\.deposit \d+$/.test(b.id || b)), 'deposit amount button');
  assert.ok(r.buttons.some(b => (b.id || b) === '.deposit all'));
  assert.ok(r.buttons.some(b => /^\.withdraw \d+$/.test(b.id || b)), 'withdraw amount button');
  assert.ok(r.buttons.some(b => (b.id || b) === '.withdraw all'));
});

test('wallet with empty bank offers no failing withdraw button', async () => {
  const { p, run } = mk();
  const u = p.user(F); u.wallet = 500000; u.bank = 0;
  const r = await run('.wallet');
  assert.ok(!r.buttons.some(b => (b.id || b).startsWith('.withdraw')),
    'no withdraw buttons when bank empty');
  assert.ok(r.buttons.some(b => (b.id || b).startsWith('.deposit')));
});

test('wallet carries rendered galaxy image card + dense text', async () => {
  const { p, run } = mk();
  const u = p.user(F); u.wallet = 610000; u.bank = 200000;
  u.land = { vi: 1 }; u.jianghu = { realm: 2, stage: 3, stones: 120, qi: 450, cores: 7, crystals: 2, bounty: 3, rep: 10 };
  const r = await run('.wallet');
  assert.equal(r.media?.mimetype, 'image/svg+xml');
  const svg = r.media.buffer.toString();
  assert.match(svg, /GALAXY WALLET/);
  assert.match(svg, /NET WORTH/);
  assert.match(r.text, /Pocket|Wallet/);
  assert.match(r.text, /purpose|rob|safe/i);
  assert.match(r.text, /Net worth.*₦/);
  assert.match(r.text, /\$/);
  assert.match(r.text, /stones/i);
  assert.ok(r.buttons.some(b => (b.id || b) === '.deposit all'));
  assert.ok(r.buttons.some(b => (b.id || b).startsWith('.withdraw')));
  assert.ok(r.buttons.some(b => (b.id || b) === '.galaxy'));
});

test('profile and forbes carry image cards, text still rich', async () => {
  const { run } = mk();
  const pr = await run('.profile');
  assert.equal(pr.media?.mimetype, 'image/svg+xml');
  assert.match(pr.text, /Level/);
  const lb = await run('.forbes');
  assert.equal(lb.media?.mimetype, 'image/svg+xml');
  assert.match(lb.text, /Leaderboard|Forbes/);
});
