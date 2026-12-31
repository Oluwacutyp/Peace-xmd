import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HOUSE, houseReply } from '../src/house.js';
import { boldSans } from '../src/unicode.js';

test('fix43: Dockerfile ships house assets (image cards in prod)', () => {
  const d = readFileSync(new URL('../Dockerfile', import.meta.url), 'utf8');
  assert.match(d, /^COPY\s+assets\s+\.\/assets\s*$/m);
});

test('fix43: unreadable asset falls back to text, never throws', () => {
  const orig = HOUSE.images.banner;
  HOUSE.images.banner = 'assets/house'; // exists, but a directory: readFileSync throws
  try {
    const r = houseReply('house');
    assert.ok(!r.media, 'text fallback');
    assert.ok(r.text.includes(boldSans('THE HOUSE')));
  } finally { HOUSE.images.banner = orig; }
});

test('fix43: overlong caption drops media, full text preserved', () => {
  const orig = HOUSE.links.telegram;
  HOUSE.links.telegram = 'https://t.me/' + 'x'.repeat(400);
  try {
    const r = houseReply('house');
    assert.ok(!r.media || r.media.caption.length <= 1024, 'caption within WhatsApp limit');
    assert.ok(r.text.includes(HOUSE.links.telegram), 'full link still delivered as text');
    if (!r.media) assert.ok(r.text.length > 1024);
  } finally { HOUSE.links.telegram = orig; }
});

test('fix43: env overrides sanitized (empty whatsapp hides, newline rejected)', async () => {
  process.env.PEACE_WHATSAPP_CHANNEL = '';
  process.env.PEACE_TELEGRAM_CHANNEL = 'https://evil.example\n◆ GitHub  https://evil.example';
  try {
    const m = await import('../src/house.js?fix43env=1');
    assert.equal(m.HOUSE.links.whatsapp, '');
    assert.ok(!m.linkLines().join('\n').includes('WhatsApp'));
    assert.equal(m.HOUSE.links.telegram, 'https://t.me/mjhmtgrg');
  } finally {
    delete process.env.PEACE_WHATSAPP_CHANNEL;
    delete process.env.PEACE_TELEGRAM_CHANNEL;
  }
});
