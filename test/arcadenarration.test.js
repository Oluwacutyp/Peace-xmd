// Stephanie residual: arcade settle-receipt narration.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const mk = (rng = () => 0.5) => { const p = new Peace({ rng,
  owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const H = (p, text, from = 'u@s.whatsapp.net', mentions = []) =>
  p.handle({ from, name: 'Peace', chat: 'g@g.us', text, isGroup: true,
    mentions });
const art = r => (r.buttons || []).find(b => b.label === '🎨 Photoreal art');
const fresh = () => { const p = mk();
  p.user('u@s.whatsapp.net', 'Peace').wallet = 5000000;
  p.user('v@s.whatsapp.net', 'Vic').wallet = 100000; return p; };
const narrated = (r, t) => {
  assert.equal((r.text.match(/🎙️/g) || []).length, 1, t);
  assert.ok(art(r), t);
  assert.match(art(r).id, /^\.imagine photorealistic Lagos Nigeria/, t);
  assert.ok(art(r).id.length <= 200, t);
  assert.ok(r.text.split('🎙️ ')[1].split('\n')[0].length <= 180, t);
};
const clean = (r, t) => {
  assert.ok(!r.text.includes('🎙️'), t);
  assert.ok(!art(r), t);
};

test('flag win and word-chain word narrate, amounts unchanged', async () => {
  { const p = fresh();
    clean(await H(p, '.guessflag'), '.guessflag start');
    clean(await H(p, '.hintflag'), '.hintflag');
    clean(await H(p, '.flagans Atlantis'), '.flagans wrong');
    const f = p.db.games['g@g.us'].flag;
    const r = await H(p, '.flagans ' + f[1]);
    assert.match(r.text, /correct — .* \+₦5,000/);
    assert.equal(p.db.users['u@s.whatsapp.net'].wallet, 5005000);
    narrated(r, '.flagans win'); }
  { const p = fresh();
    clean(await H(p, '.wcg start'), '.wcg start');
    const r = await H(p, '.wcg elephant');
    assert.match(r.text, /✅ \*elephant\* \(\+₦1,000\)/);
    assert.equal(p.db.users['u@s.whatsapp.net'].wallet, 5001000);
    narrated(r, '.wcg word');
    clean(await H(p, '.wcg zebra'), '.wcg wrong letter');
    narrated(await H(p, '.wordchain tiger'), '.wordchain alias');
    clean(await H(p, '.wcg stop'), '.wcg stop'); }
});

test('squid finale narrates, lobby and mid-game stay clean', async () => {
  { const p = fresh();
    clean(await H(p, '.squidgame start'), '.squidgame start');
    clean(await H(p, '.squidjoin', 'v@s.whatsapp.net'), '.squidjoin');
    clean(await H(p, '.squidgame play'), '.squidgame play');
    clean(await H(p, '.squidgame move'), '.squidgame move');
    clean(await H(p, '.squidgame flip'), '.squidgame flip');
    const r = await H(p, '.squidgame move', 'v@s.whatsapp.net');
    assert.match(r.text, /is the last one standing — ₦250,000 prize!/);
    assert.equal(p.db.users['u@s.whatsapp.net'].wallet, 5250000);
    narrated(r, '.squidgame winner'); }
  { const p = fresh();
    await H(p, '.sg start'); await H(p, '.sjoin', 'v@s.whatsapp.net');
    await H(p, '.sg play');
    const r = await H(p, '.sg next');
    assert.match(r.text, /💀 Nobody survived\. The house wins\./);
    narrated(r, '.sg nobody survived'); }
});

test('squid quiz/glass mid-game and refusals stay clean', async () => {
  const p = fresh();
  clean(await H(p, '.squidgame'), '.squidgame no game');
  await H(p, '.squidgame start');
  await H(p, '.squidjoin', 'v@s.whatsapp.net');
  await H(p, '.squidgame play');
  for (let i = 0; i < 5; i++) {
    await H(p, '.squidgame move');
    await H(p, '.squidgame move', 'v@s.whatsapp.net'); }
  clean(await H(p, '.squidgame next'), '.squidgame quiz round');
  const q = p.db.games['g@g.us'].squid.quiz;
  clean(await H(p, '.squidgame answer ' + q[1]), '.squidgame answer');
  clean(await H(p, '.squidgame answer banana', 'v@s.whatsapp.net'),
    '.squidgame wrong answer');
  const r = await H(p, '.squidgame next');
  assert.match(r.text, /is the last one standing/);
  narrated(r, '.squidgame quiz finale');
  clean(await H(p, '.flagans Nigeria'), '.flagans no game');
});
