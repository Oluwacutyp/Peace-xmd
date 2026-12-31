import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ytdlpArgs } from '../src/download.js';
import { compactReplacer, rehydrate } from '../src/savecodec.js';
import { ensureNovel } from '../src/novelsystems.js';
import { COMMANDS } from '../src/commands.js';

test('yt-dlp target cannot be read as options', () => {
  const a = ytdlpArgs('--exec=touch /tmp/x', 'video');
  assert.equal(a[a.length - 2], '--');
  assert.equal(a[a.length - 1], '--exec=touch /tmp/x');
});

test('savecodec strips novel defaults, keeps progress, rehydrates', () => {
  const u = {}; ensureNovel(u);
  u.jianghu.novel.fame = 777;
  u.jianghu.novel.soul.essence = 5;
  const db = { scopes: { g: { users: { u1: u } } } };
  const raw = JSON.stringify(db);
  const compact = JSON.stringify(db, compactReplacer);
  assert.ok(compact.length < raw.length / 10, `${compact.length} vs ${raw.length}`);
  const loaded = JSON.parse(compact);
  rehydrate(loaded);
  const n = loaded.scopes.g.users.u1.jianghu.novel;
  assert.equal(n.fame, 777);
  assert.equal(n.soul.essence, 5);
  assert.equal(n.hunger, 100);
  assert.ok(Object.keys(n).length > 9000);
});

test('runjs/runpy are true-owner only like eval/shell', () => {
  for (const name of ['runjs', 'runpy', 'eval', 'shell']) {
    const c = COMMANDS.find(x => x.name === name);
    assert.ok(c, name);
    assert.equal(c.trueOwnerOnly, true, name);
  }
});
