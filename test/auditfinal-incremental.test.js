import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { sqliteMirror, sqliteLoad, sqliteAvailable } from '../src/auditrest.js';
import { novelCardFile, NOVEL_CARD_FAMILIES, novelSysLore }
  from '../src/novelcards.js';

test('incremental mirror rewrites only changed stores', () => {
  if (!sqliteAvailable()) return;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-inc-'));
  const file = path.join(dir, 'peace.json');
  const a = sqliteMirror(file, JSON.stringify(
    { settings: { x: 1 }, scopes: { arena: { users: {} } }, groups: {} }));
  assert.equal(a.ok, true); assert.equal(a.changed, 3);
  const b = sqliteMirror(file, JSON.stringify(
    { settings: { x: 1 }, scopes: { arena: { users: { u: 1 } } }, groups: {} }));
  assert.equal(b.changed, 1); assert.equal(b.skipped, 2);
  assert.deepEqual(sqliteLoad(file).scopes.arena.users, { u: 1 });
  const c = sqliteMirror(file, JSON.stringify({ settings: { x: 2 } }));
  assert.equal(c.changed, 1);
  assert.deepEqual(Object.keys(sqliteLoad(file)), ['settings']);
});

test('novel cards split: pure mapping + lore stable', () => {
  assert.equal(NOVEL_CARD_FAMILIES.length, 39);
  assert.equal(novelCardFile('pet adopt'), 'novelsystems/pet.jpg');
  assert.equal(novelCardFile('zzzz'), 'novelsystems/jianghu.jpg');
  const l1 = novelSysLore({ cmdName: 'sectexam', title: 'Sect Exam' });
  const l2 = novelSysLore({ cmdName: 'sectexam', title: 'Sect Exam' });
  assert.deepEqual(l1, l2);
  assert.ok(l1.story.length <= 180 && l1.art.startsWith('.imagine'));
});
