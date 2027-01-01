import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';

// Hand-written inline receipt narration: bare status/info narrated,
// but sub-door deed receipts (pet adopt/feed, disciple stipend,
// hunger eat, sectexam attempt, fakerating) were bare.
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text) => p.handle({ from: 'u@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true });
const artBtn = r => (r.buttons || []).find(b => b && b.label === '🎨 Photoreal art');
const narrated = (r, t) => {
  assert.match(r.text, /\n🎙️ .{10,180}$/, t);
  const art = artBtn(r); assert.ok(art, t);
  assert.match(art.id, /^\.imagine photorealistic /, t);
  assert.ok(art.id.length <= 200, t);
  assert.ok((r.buttons || []).length <= 3, t);
};
const clean = (r, t) => {
  assert.ok(!r.text.includes('🎙️'), t);
  assert.ok(!artBtn(r), t);
};

test('inline deed receipts narrate + art, amounts unchanged', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u), n = ensureNovel(u);
  j.cores = 50; j.sect = 'azure'; n.discipleRank = 'Outer Disciple';
  n.beastCrystals = 5; n.meat = 3; u.wallet = 1000000;
  let r = await say(p, '.pet adopt Shadow');
  assert.match(r.text, /Shadow hatches/); narrated(r, 'adopt');
  assert.equal(j.cores, 40);
  r = await say(p, '.pet feed');
  assert.match(r.text, /devours a crystal: XP 40/); narrated(r, 'feed');
  r = await say(p, '.disciple stipend');
  assert.match(r.text, /Monthly stipend/); narrated(r, 'stipend');
  assert.equal(u.wallet, 1125000);
  r = await say(p, '.hunger eat');
  assert.match(r.text, /Feast/); narrated(r, 'eat');
  r = await say(p, '.fakerating 50');
  assert.match(r.text, /Public rating now reads 50/); narrated(r, 'fakerating');
  r = await say(p, '.sectexam start');
  assert.match(r.text, /DISCIPLE EXAM/); narrated(r, 'exam start');
  r = await say(p, '.sectexam attempt');
  assert.match(r.text, /Running score/); narrated(r, 'exam attempt');
});

test('refusals / read-only / bogus stay clean', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u), n = ensureNovel(u);
  j.cores = 50; j.sect = 'azure'; n.discipleRank = 'Outer Disciple';
  n.beastCrystals = 0; n.meat = 0; j.energy = 0;
  await say(p, '.pet adopt Shadow');
  await say(p, '.disciple stipend');
  await say(p, '.sectexam start');
  for (const t of ['.pet adopt Again', '.pet feed', '.pet evolve swift',
    '.disciple stipend', '.disciple promote', '.hunger eat',
    '.hunger buy 99', '.sectexam attempt', '.disciple rules',
    '.disciple bogus', '.pet evolve bogus']) {
    clean(await say(p, t), t);
  }
});

test('bare/info/generated narration unchanged, per-deed tales differ', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u), n = ensureNovel(u);
  j.cores = 50; n.beastCrystals = 5;
  assert.match((await say(p, '.disciple')).text, /🎙️ /);
  assert.match((await say(p, '.pet info')).text, /🎙️ \*\.pet\*/);
  const a = await say(p, '.pet adopt Shadow');
  const b = await say(p, '.pet feed');
  assert.notEqual(a.text.split('🎙️')[1], b.text.split('🎙️')[1]);
  assert.match(a.text, /adopt/); assert.match(b.text, /feed/);
});
