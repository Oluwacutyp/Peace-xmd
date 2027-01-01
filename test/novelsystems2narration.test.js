import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';

// Hand-written novelsystems narration: the ~214 non-delegating
// bodies had bare-counter status, no art door, and `.<cmd> info`
// Unknown-refused (panelbid silently fell through to status).
const mk = () => { const p = new Peace({ rng: () => 0.5, owner: 'owner@s.whatsapp.net' });
  p.db.realmLinks['g@g.us'] = 'arena'; return p; };
const say = (p, text) => p.handle({ from: 'u@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true });
const artBtn = r => (r.buttons || []).find(b => b && b.label === '🎨 Photoreal art');

test('bare status narrates + art door (hand-written, specials, unlisted)', async () => {
  const p = mk();
  for (const t of ['.disciple', '.ladders', '.panelbid']) {
    const r = await say(p, t);
    assert.match(r.text, /🎙️ /, t);
    const art = artBtn(r); assert.ok(art, t);
    assert.match(art.id, /^\.imagine photorealistic /, t);
    assert.ok(art.id.length <= 200, t);
  }
});

test('info door narrates + doors, binds/spends nothing; extra/bogus refused', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  const j = ensureJ(u); j.stones = 5000; const n = ensureNovel(u);
  await say(p, '.disciple');
  const before = JSON.stringify([u.wallet, j.stones, n.fame, n.discipleRank]);
  for (const t of ['.sectexam info', '.disciple info', '.panelbid info',
    '.absorbcore info', '.pet info', '.exam info']) {
    const r = await say(p, t);
    assert.match(r.text, /🎙️ \*\./, t);
    assert.ok(artBtn(r), t);
  }
  assert.match((await say(p, '.disciple info')).text, /Doors: .*\.disciple promote/);
  assert.equal(JSON.stringify([u.wallet, j.stones, n.fame, n.discipleRank]), before);
  assert.match((await say(p, '.sectexam info extra')).text, /Extra “extra”/);
  assert.match((await say(p, '.disciple bogus')).text, /Unknown “bogus”/);
});

test('existing info door and generated narration unchanged', async () => {
  const p = mk(); const u = p.user('u@s.whatsapp.net', 'Peace');
  ensureJ(u); ensureNovel(u);
  const wallet = u.wallet;
  // auctionhouse info is a paid tip door — never hijacked by narration.
  assert.match((await say(p, '.auctionhouse info')).text, /Information bought/);
  assert.equal(u.wallet, wallet - 20000);
  const gen = await say(p, '.forgerymark info');
  assert.match(gen.text, /FORGERY-AUCTION/); assert.ok(artBtn(gen));
  const a = await say(p, '.disciple info');
  const b = await say(p, '.ladders info');
  assert.notEqual(a.text, b.text);
});
