// Stephanie residual: slots caption + joint/register receipt narration.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const mk = (rng = () => 0.5) => { const p = new Peace({ rng,
  owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const H = (p, text, from = 'u@s.whatsapp.net', mentions = []) =>
  p.handle({ from, name: 'Peace', chat: 'g@g.us', text, isGroup: true,
    mentions });
const art = r => (r.buttons || []).find(b => b.label === '🎨 Photoreal art');
const fresh = (rng) => { const p = mk(rng);
  const u = p.user('u@s.whatsapp.net', 'Peace'); u.wallet = 5000000;
  const v = p.user('v@s.whatsapp.net', 'Vic'); v.wallet = 100000;
  const w = p.user('w@s.whatsapp.net', 'Wale'); w.wallet = 100000;
  return { p, u, v, w }; };
const narrated = (r, t) => {
  assert.equal((r.text.match(/🎙️/g) || []).length, 1, t);
  assert.ok(art(r), t);
  assert.match(art(r).id, /^\.imagine photorealistic Lagos Nigeria/, t);
  assert.ok(art(r).id.length <= 200, t);
  assert.ok(r.text.split('🎙️ ')[1].split('\n')[0].length <= 180, t);
};

test('slots win/lose caption and text narrate in sync, card kept', async () => {
  for (const [rng, re] of [[() => 0.5, /Won ₦800 \(8×\)\. Wallet: ₦5,000,700/],
      [() => 0, /Won ₦/], [(() => { const seq = [0, 0.2, 0.4]; let i = 0;
        return () => seq[i++ % seq.length]; })(),
      /Lost ₦100\. Wallet: ₦4,999,900/]]) {
    const { p } = fresh(rng);
    const r = await H(p, '.slots 100');
    assert.match(r.text, re);
    assert.ok(r.media, 'visual card kept');
    assert.equal(r.media.mimetype, 'image/svg+xml');
    assert.ok(String(r.media.buffer).includes('PEACE SLOTS'));
    assert.equal(r.media.caption, r.text, 'caption in sync with text');
    narrated(r, '.slots 100');
    assert.ok(r.buttons.some(b => /Spin again/.test(b.label) && b.id === '.slots 100'));
    assert.ok(r.buttons.some(b => b.id === '.forbes'));
  }
  const { p } = fresh();
  const alias = await H(p, '.slot 100');
  assert.equal(alias.media.caption, alias.text);
  narrated(alias, '.slot 100');
});

test('register and joint invite/decline/battle receipts narrate', async () => {
  { const { p } = fresh();
    const r = await H(p, '.register');
    assert.match(r.text, /✅ Registered, Peace\. Starter ₦100,000/);
    narrated(r, '.register');
    assert.ok(r.buttons.some(b => b.id === '.start'));
    assert.ok(r.buttons.some(b => b.id === '.daily'));
    assert.ok(r.buttons.some(b => b.id === '.shop')); }
  { const { p } = fresh();
    const inv = await H(p, '.joint @v @w', 'u@s.whatsapp.net',
      ['v@s.whatsapp.net', 'w@s.whatsapp.net']);
    assert.match(inv.text, /JOINT CLASH INVITE/);
    narrated(inv, '.joint invite');
    assert.equal(inv.buttons[0].id, '.joint accept');
    assert.equal(inv.buttons[1].id, '.joint decline');
    const dec = await H(p, '.joint decline', 'v@s.whatsapp.net');
    assert.match(dec.text, /declined the joint clash/);
    narrated(dec, '.joint decline'); }
  { const { p } = fresh();
    await H(p, '.joint @v @w', 'u@s.whatsapp.net',
      ['v@s.whatsapp.net', 'w@s.whatsapp.net']);
    const battle = await H(p, '.joint accept', 'v@s.whatsapp.net');
    assert.match(battle.text, /JOINT CLASH — (VICTORY|REPELLED)/);
    narrated(battle, '.joint accept'); }
});

test('refusals, usage, bare doors stay clean; no double narration', async () => {
  const cases = ['.slots bogus', '.slots 100 banana', '.slots 999999999',
    '.slots 50', '.register extra', '.joint', '.joint accept',
    '.joint decline', '.joint banana', '.joint @v',
    '.joint @u @w'];
  for (const t of cases) {
    const { p } = fresh();
    const mentions = t.includes('@v') ? ['v@s.whatsapp.net']
      : t.includes('@u') ? ['u@s.whatsapp.net', 'w@s.whatsapp.net'] : [];
    const r = await H(p, t, 'u@s.whatsapp.net', mentions);
    assert.ok(!art(r), t);
    assert.ok(!/🎙️/.test(r.text), t);
    if (r.media) assert.ok(!/🎙️/.test(r.media.caption || ''), t);
  }
  // Already-narrated buy stays single; slots amounts unchanged.
  const { p, u } = fresh();
  const buy = await H(p, '.buy pistol');
  assert.equal((buy.text.match(/🎙️/g) || []).length, 1);
  const before = u.wallet;
  const slots = await H(p, '.slots 100');
  assert.equal(u.wallet, before - 100 + 800);
  assert.equal((slots.media.caption.match(/🎙️/g) || []).length, 1);
});
