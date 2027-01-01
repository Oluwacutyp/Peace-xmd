// Stephanie residual: jianghu deed-receipt narration + art doors.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const H = (p, text) => p.handle({ from: 'u@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true });
const art = r => (r.buttons || []).find(b => b.label === '🎨 Photoreal art');

test('jianghu deed receipts narrate + bounded art door, amounts kept', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.energy = 100; j.sect = 'azure'; j.stones = 100000;
  for (const t of ['.cultivate', '.explore', '.sect errand', '.rest']) {
    const r = await H(p, t);
    assert.match(r.text, /🎙️ /, t);
    assert.ok(art(r), t);
    assert.match(art(r).id, /^\.imagine photorealistic wuxia cultivator, /);
    assert.ok(art(r).id.length <= 200, t);
    assert.ok(r.text.split('🎙️ ')[1].length <= 180, t);
  }
  const c = await H(p, '.cultivate');
  assert.match(c.text, /\+25 qi/);
});

test('refusals, usage, read-only hubs stay clean', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.energy = 0; j.qi = 100000;
  for (const t of ['.cultivate', '.breakthrough', '.sect boguszz',
      '.forge boguszz', '.profession boguszz', '.galaxy', '.cultivator',
      '.contracts', '.quests', '.hit']) {
    const r = await H(p, t);
    assert.ok(!art(r), t);
    assert.ok(!/🎙️ The mountain clerks|🎙️ Lanterns sway|🎙️ They say|🎙️ In the Galaxy|🎙️ A bell rings|🎙️ Old hands/.test(r.text), t);
  }
});

test('already-narrated surfaces not double-narrated', async () => {
  const p = mk();
  const list = await H(p, '.sect');
  assert.equal((list.text.match(/🎙️/g) || []).length, 8);
  assert.ok(!art(list));
  const joined = await H(p, '.sect join azure');
  assert.match(joined.text, /🎙️ Dawn drills on a cliff/);
  assert.equal((joined.text.match(/🎙️/g) || []).length, 1);
});
