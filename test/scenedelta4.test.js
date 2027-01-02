// Scenedelta4: help teaches aiming (tag / reply / name) and ends
// with growth doors explaining why — not a flat command receipt.
// Quick-menu rows select-and-apply beyond shop.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const OWNER = 'owner@s.whatsapp.net';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
const make = () => new Peace({ owner: OWNER,
  fetchImpl: async () => ({ ok: false, status: 404,
    json: async () => ({}), text: async () => '' }) });
const say = (p, text, extra = {}) => p.handle({ from: A, name: 'Ada',
  chat: '', text, isGroup: false, isAdmin: true, botAdmin: true,
  mentions: [], ...extra });
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []);
const rowIds = r => rows(r).map(x => x.id);

test('scenedelta4: bare help teaches tag/reply/name aiming + growth why', async () => {
  const p = make();
  await say(p, '.wallet');
  const u = p.user(A, 'Ada'); u.wallet = 0; u.bank = 0;
  const r = await say(p, '.help');
  // Aiming: all three person forms + media reply, concrete examples.
  assert.match(r.text, /\.rob @name|tag/i);
  assert.match(r.text, /reply to their message/i);
  assert.match(r.text, /\.clash Ada|by name/i);
  assert.match(r.text, /reply to (an? )?(image|photo|media)/i);
  // Growth doors explain why, not just names.
  assert.match(r.text, /daily.*(refill|reward|claim)/i);
  assert.match(r.text, /work.*(wage|earn|pay)/i);
  // Quick-menu select-and-apply: daily/work rows commit, with why.
  assert.ok(rowIds(r).includes('.daily'), JSON.stringify(rowIds(r)));
  assert.ok(rowIds(r).includes('.work'), JSON.stringify(rowIds(r)));
  const daily = rows(r).find(x => x.id === '.daily');
  assert.match(daily.description || '', /refill|reward|claim|pocket/i);
  for (const l of r.text.split('\n'))
    assert.ok([...l].length <= 60, 'crammed help line: ' + l);
});

test('scenedelta4: .help rob teaches its own tag/reply/name forms', async () => {
  const p = make();
  await say(p, '.wallet'); await say(p, '.help rob');
  const r = await say(p, '.help rob');
  assert.match(r.text, /\.rob @name/);
  assert.match(r.text, /reply to their message with \.rob/i);
  assert.match(r.text, /\.rob Ada|by name/i);
  // Why-next growth door: earn/bank before risking, explained.
  assert.match(r.text, /bank|deposit/i);
  assert.match(r.text, /protect|safe|robber/i);
  assert.ok(rowIds(r).includes('.deposit all') ||
    rowIds(r).includes('.daily') || rowIds(r).includes('.work'),
    'quick-menu apply row: ' + JSON.stringify(rowIds(r)));
  assert.doesNotMatch(r.text, /Example: \.rob\n|Cooldown\/cost: shown/);
});

test('scenedelta4: .help sticker teaches reply-to-media, pack door', async () => {
  const p = make();
  await say(p, '.wallet');
  const r = await say(p, '.help sticker');
  assert.match(r.text, /reply to (an? )?(image|photo|video|media)/i);
  assert.match(r.text, /\.sticker/);
  assert.match(r.text, /pack|save|collect/i);
  assert.ok(rowIds(r).length >= 2, 'quick-menu rows present');
});

test('scenedelta4: .help wallet no fake aiming, deposit apply door', async () => {
  const p = make();
  await say(p, '.wallet');
  const u = p.user(A, 'Ada'); u.wallet = 250000; u.bank = 0;
  const r = await say(p, '.help wallet');
  assert.doesNotMatch(r.text, /reply to their message with \.wallet/i);
  assert.match(r.text, /pocket.*robbable|robbable.*pocket|protect/i);
  assert.ok(rowIds(r).includes('.deposit all'),
    'deposit-all select-and-apply: ' + JSON.stringify(rowIds(r)));
  const dep = rows(r).find(x => x.id === '.deposit all');
  assert.match(dep.description || '', /protect|safe|vault|bank/i);
});
