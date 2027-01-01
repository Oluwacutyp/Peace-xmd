// Sticker flow coherence: pack by command + bot stickers in flow.
// Before: .exif wrote the pack name into u.stickerPack, destroying
// the sticker array in DM/arena scope and never applying anywhere;
// remove/list read the realm record while adapter add/mine read
// arena, so group remove always said "no sticker" and numbers were
// invisible (no list door); bogus pack lost its pack buttons;
// usage omitted orisha; .ttp/.autosticker/.stickeralt Try lines
// were missing or literal garbage; .stickertelegram bare gave
// link guidance + unrelated sibling buttons.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { userPackAdd, userPackFiles, setStickerExif, stickerExif,
  packUser } from '../src/stickerpacks.js';
import { ALL_COMMANDS } from '../src/registry.js';

const wb = n => { const b = Buffer.alloc(30); b.write('RIFF', 0);
  b.write('WEBP', 8); b[20] = n; return b.toString('base64'); };
const make = () => new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404,
    json: async () => ({}), text: async () => '' }) });
const grp = p => t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text: t, isGroup: true, isAdmin: true, botAdmin: true });
const btnIds = r => (r.buttons || []).map(b => b.id || b);

test('exif names the pack without destroying stickers, legacy migrates', async () => {
  const p = make(); const say = grp(p);
  await say('.register');
  const arena = packUser(p.db, 'a@s.whatsapp.net');
  userPackAdd(arena, wb(1)); userPackAdd(arena, wb(2));
  const r = await say('.exif Peace|Galaxy');
  assert.match(r.text, /Sticker pack set: \*Peace\* by \*Galaxy\*/);
  assert.ok(btnIds(r).includes('.stickerpack mine'));
  assert.equal(arena.stickerPack.length, 2); // array intact
  assert.deepEqual(stickerExif(arena), { name: 'Peace', publisher: 'Galaxy' });
  // DM/arena scope was the destructive case:
  const dm = make();
  const sayDm = t => dm.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
    chat: 'a@s.whatsapp.net', text: t, isGroup: false });
  await sayDm('.register');
  const dmArena = packUser(dm.db, 'a@s.whatsapp.net');
  userPackAdd(dmArena, wb(1));
  await sayDm('.exif MyPack|Ada');
  assert.equal(dmArena.stickerPack.length, 1);
  assert.equal(stickerExif(dmArena).name, 'MyPack');
  // Legacy string record: name migrates, stickers can be added again.
  const legacy = { stickerPack: 'OldName', stickerAuthor: 'Ada' };
  assert.equal(stickerExif(legacy).name, 'OldName');
  assert.equal(userPackAdd(legacy, wb(3)).ok, true);
  assert.equal(legacy.stickerExifPack, 'OldName');
  assert.equal(userPackFiles(legacy).files.length, 1);
  setStickerExif(legacy, 'New\u202eName' + 'x'.repeat(200), 'Ada');
  assert.ok(stickerExif(legacy).name.length <= 60);
  assert.ok(!stickerExif(legacy).name.includes('\u202e'));
  // Adapter applies exif to the mine native pack.
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(wa, /name: stickerExif\(u\)\.name/);
  assert.match(wa, /publisher: stickerExif\(u\)\.publisher/);
});

test('list/remove read the arena record add wrote; buttons stay coherent', async () => {
  const p = make(); const say = grp(p);
  await say('.register');
  const arena = packUser(p.db, 'a@s.whatsapp.net');
  userPackAdd(arena, wb(1)); userPackAdd(arena, wb(2));
  let r = await say('.stickerpack list');
  assert.match(r.text, /1\. sticker 1/); assert.match(r.text, /2\. sticker 2/);
  assert.ok(btnIds(r).includes('.stickerpack mine'));
  r = await say('.stickerpack remove 1'); // group remove was always refused
  assert.match(r.text, /Removed\. Your pack: 1/);
  assert.equal(arena.stickerPack.length, 1);
  r = await say('.stickerpack remove 9');
  assert.match(r.text, /list.*shows the numbers/);
  assert.ok(btnIds(r).includes('.stickerpack list'));
  r = await say('.stickerpack bogus');
  // Designed pack set (exact) stays coherent incl. mine/list.
  assert.ok(btnIds(r).includes('.stickerpack peacethefirst'));
  assert.ok(btnIds(r).includes('.stickerpack mine'));
  r = await say('.stickerpack');
  assert.ok(btnIds(r).includes('.stickerpack mine'));
  const meta = ALL_COMMANDS.find(c => c.name === 'stickerpack');
  assert.match(meta.usage, /orisha/); assert.match(meta.usage, /list/);
});

test('sticker doors: Try examples concrete, no literal garbage', async () => {
  const p = make(); const say = grp(p);
  const cases = [['.ttp', '.ttp Peace'], ['.autosticker', '.autosticker on'],
    ['.autosticker bogus', '.autosticker off'],
    ['.stickeralt bogus', '.stickeralt circle']];
  for (const [cmd, want] of cases) {
    const r = await say(cmd);
    assert.ok(btnIds(r).includes(want), `${cmd} -> ${btnIds(r)}`);
    assert.doesNotMatch(r.text, /Try:.*(on\|off \(|circle\|full \()/);
  }
  const tg = await say('.stickertelegram');
  assert.match(tg.text, /pack name or a t\.me\/addstickers link/);
  assert.ok(btnIds(tg).includes('.stickerpack'));
  assert.doesNotMatch(tg.text, /Paste the link right after/);
});
