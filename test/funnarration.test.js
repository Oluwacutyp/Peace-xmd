// Stephanie residual: fun/game settle-receipt narration.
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
  return { p, u, v }; };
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

test('quiz/word game wins and losses narrate, amounts unchanged', async () => {
  { const { p } = fresh(); await H(p, '.wordle');
    const w = p.db.games['g@g.us'].wordle.word;
    const r = await H(p, '.wordle ' + w);
    assert.match(r.text, /in 1 — \+₦30,000! Wallet ₦5,030,000/);
    narrated(r, '.wordle win'); }
  for (const [c, key] of [['riddle', 'riddle'],
      ['emojiguess', 'emoji'], ['emojiquiz', 'emoji']]) {
    const { p } = fresh(); await H(p, '.' + c);
    const a = p.db.games['g@g.us'][key].a[0];
    const r = await H(p, '.' + c + ' ' + a);
    assert.match(r.text, /🎉 Correct! .* → \+₦25,000! Wallet ₦5,025,000/);
    narrated(r, '.' + c + ' win'); }
  { const { p } = fresh(); await H(p, '.guess');
    const r = await H(p, '.guess 51');
    assert.match(r.text, /Correct in 1 try!\* \+₦5,000\. Wallet ₦5,005,000/);
    narrated(r, '.guess win'); }
  { const { p } = fresh(); await H(p, '.trivia');
    const a = p.db.games['g@g.us'].trivia.a;
    const r = await H(p, '.trivia ' + 'abcd'[a]);
    assert.match(r.text, /✅ Correct! \+₦20,000\. Wallet ₦5,020,000/);
    narrated(r, '.trivia win'); }
  { const { p } = fresh(); await H(p, '.quiz');
    const a = p.db.games['g@g.us'].trivia.a;
    const r = await H(p, '.quiz ' + 'abcd'[(a + 1) % 4]);
    assert.match(r.text, /❌ Wrong\. Answer:/);
    narrated(r, '.quiz lose'); }
  { const { p } = fresh(); await H(p, '.scramble');
    const w = p.db.games['g@g.us'].scramble.word;
    const r = await H(p, '.scramble ' + w);
    assert.match(r.text, /solved in 0s → \+₦25,000! Wallet ₦5,025,000/);
    narrated(r, '.scramble win'); }
  { const { p } = fresh(); await H(p, '.hangman');
    const w = p.db.games['g@g.us'].hang.word; let r;
    for (const ch of [...new Set(w)]) r = await H(p, '.hangman ' + ch);
    assert.match(r.text, /you win \+₦15,000!/);
    narrated(r, '.hangman win'); }
});

test('pvp settles, potato boom and instant rolls narrate', async () => {
  { const { p } = fresh();
    const r = await H(p, '.rps rock');
    assert.match(r.text, /💀 Devon wins/); narrated(r, '.rps solo'); }
  { const { p } = fresh();
    await H(p, '.rps @v rock 1000', 'u@s.whatsapp.net',
      ['v@s.whatsapp.net']);
    const r = await H(p, '.rps scissors', 'v@s.whatsapp.net');
    assert.match(r.text, /🏆 \*@u wins\* ₦2,000!/);
    narrated(r, '.rps pvp'); }
  { const { p } = fresh();
    await H(p, '.connect4 @v 1000', 'u@s.whatsapp.net',
      ['v@s.whatsapp.net']);
    await H(p, '.connect4 accept', 'v@s.whatsapp.net');
    let r;
    for (const [f, c] of [['u', 1], ['v', 2], ['u', 1], ['v', 2],
        ['u', 1], ['v', 2], ['u', 1]])
      r = await H(p, '.connect4 ' + c, f + '@s.whatsapp.net');
    assert.match(r.text, /🏆 \*CONNECT FOUR!\* Peace wins ₦2,000!/);
    narrated(r, '.connect4 win');
    for (let c = 1; c <= 7; c++)
      assert.ok(r.buttons.some(b => b.id === '.connect4 ' + c),
        'column ' + c + ' kept'); }
  { const { p } = fresh();
    await H(p, '.hotpotato join');
    await H(p, '.hotpotato join', 'v@s.whatsapp.net');
    await H(p, '.hotpotato start');
    p.db.games['g@g.us'].hotpotato.expiresAt = Date.now() - 1;
    const r = await H(p, '.hotpotato status');
    assert.match(r.text, /💥🥔 \*BOOM!\*/);
    assert.match(r.text, /Survivors \+₦5,000 each/);
    narrated(r, '.hotpotato boom'); }
  for (const t of ['.dice', '.coinflip', '.cf']) {
    const { p } = fresh(); narrated(await H(p, t), t); }
});

test('starts, boards, hints, usage and refusals stay clean', async () => {
  const cases = ['.wordle', '.riddle', '.emojiguess', '.guess',
    '.trivia', '.scramble', '.hangman', '.ttt', '.gamestats',
    '.topgames', '.wordle zzzzz', '.guess quit', '.rps',
    '.rps banana', '.connect4', '.hotpotato', '.hotpotato join',
    '.8ball will it rain', '.truth', '.dare', '.wyrvote a'];
  for (const t of cases) {
    const { p } = fresh(); clean(await H(p, t), t); }
  { const { p } = fresh();
    clean(await H(p, '.ttt @v 1000', 'u@s.whatsapp.net',
      ['v@s.whatsapp.net']), '.ttt challenge');
    clean(await H(p, '.ttt accept', 'v@s.whatsapp.net'),
      '.ttt accept'); }
  { const { p } = fresh(); await H(p, '.riddle');
    clean(await H(p, '.riddle hint'), '.riddle hint');
    clean(await H(p, '.riddle banana'), '.riddle wrong'); }
  { const { p } = fresh();
    const r = await H(p, '.slots 100');
    assert.equal((r.text.match(/🎙️/g) || []).length, 1,
      'slots not double-narrated'); }
});
