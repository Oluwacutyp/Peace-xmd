// Stephanie via Merlin: own savage stickers + narration depth.
// Savage pack from house art only, pack narration lines, quick
// list-menu on .stickerpack, extra words named nothing sent.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { PACKS, packById, packCard, packsCard } from '../src/stickerpacks.js';
import { normList, interactivePayload } from '../src/buttons.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text });

test('savage pack: own house art, bounded, narrated', () => {
  const savage = packById('savage');
  assert.ok(savage, 'savage pack exists');
  assert.equal(savage.stickers.length, 8);
  for (const st of savage.stickers) {
    assert.match(st.file, /^assets\/(cards|house|menu)\//, st.file);
    assert.ok(st.label.length <= 80 && st.emojis.length >= 1);
  }
  assert.match(packCard(savage), /No mercy, all galaxy/);
  assert.match(packsCard(), /Savage/);
  assert.match(packsCard(), /`\.stickerpack savage`/);
  for (const p of PACKS) assert.ok(p.description, p.id + ' narrated');
});

test('stickerpack doors: savage sends, list-menu rides, extra named', async () => {
  const p = mk();
  const send = await H(p, '.stickerpack savage');
  assert.deepEqual(send.action, { type: 'stickerpack', pack: 'savage' });
  const bare = await H(p, '.stickerpack');
  const list = normList(bare.list);
  assert.ok(list, 'list-menu');
  const ids = list.sections.flatMap(s => s.rows.map(r => r.id));
  assert.ok(ids.includes('.stickerpack savage') && ids.includes('.stickerpack mine'), ids.join(','));
  assert.ok(interactivePayload(bare), 'payload claims');
  for (const c of ['.stickerpack savage extra', '.stickerpack mine extra',
    '.stickerpack remove 1 extra', '.stickerpack add extra']) {
    const r = await H(p, c);
    assert.equal(r.action, undefined, c + ' sends nothing');
    assert.match(r.text, /Extra words/, c);
  }
  const bogus = await H(p, '.stickerpack nope');
  assert.match(bogus.text, /No pack "nope"/);
  assert.ok(normList(bogus.list), 'bogus still offers list');
});

test('clean doors unchanged', async () => {
  const p = mk();
  assert.deepEqual((await H(p, '.stickerpack orisha')).action,
    { type: 'stickerpack', pack: 'orisha' });
  assert.deepEqual((await H(p, '.stickerpack mine')).action,
    { type: 'stickerpackMine' });
  const list = await H(p, '.stickerpack list');
  assert.match(list.text, /Your pack is empty|Your sticker pack/);
});
