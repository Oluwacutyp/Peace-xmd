import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slotCardSvg, slotReply } from '../src/slotcard.js';
test('gold slot card: outcome wager wallet spin-again forbes in image', () => {
  const svg = slotCardSvg({ spin: ['💎','💎','💎'], bet: 10000, win: 200000, mult: 20, wallet: 500000, name: 'Peace' });
  for (const x of ['PEACE SLOTS','WON ₦200,000 (20×)','Wager ₦10,000','Wallet ₦500,000','Spin Again','Forbes','#D4AF37'])
    assert.ok(svg.includes(x), x);
  const r = slotReply({ spin: ['🍒','🍋','🔔'], bet: 1000, win: 0, mult: 0, wallet: 9000 });
  assert.equal(r.media.mimetype, 'image/svg+xml');
  assert.deepEqual(r.buttons, [{ label: '🎰 Spin again', id: '.slots 1000' },
    { label: '👑 Forbes', id: '.forbes' }]); // ids are tappable commands, not label text
  assert.ok(r.text.includes('Lost ₦1,000'));
});
