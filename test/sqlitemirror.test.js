import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { sqliteMirror, sqliteLoad, sqliteAvailable, sqlitePath } from '../src/auditrest.js';

const dir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'peace-sqlite-'));
const fileIn = d => path.join(d, 'peace.json');

test('deleted top-level store does not resurrect from mirror', () => {
  if (!sqliteAvailable()) return;
  const f = fileIn(dir());
  assert.equal(sqliteMirror(f, JSON.stringify({ scopes: { arena: { users: {} } }, novelWorld: { missions: [1] } })).ok, true);
  assert.equal(sqliteMirror(f, JSON.stringify({ scopes: { arena: { users: {} } } })).ok, true);
  const loaded = sqliteLoad(f);
  assert.deepEqual(Object.keys(loaded).sort(), ['scopes']);
});

test('corrupt row refuses whole mirror, never partial world', () => {
  if (!sqliteAvailable()) return;
  const f = fileIn(dir());
  sqliteMirror(f, JSON.stringify({ scopes: { arena: {} }, settings: { mode: 'public' } }));
  const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
  const db = new DatabaseSync(sqlitePath(f));
  db.prepare("UPDATE kv SET v='{\"mode\":' WHERE k='settings'").run();
  db.close();
  assert.equal(sqliteLoad(f), null);
});

test('tampered row value fails manifest checksum', () => {
  if (!sqliteAvailable()) return;
  const f = fileIn(dir());
  sqliteMirror(f, JSON.stringify({ scopes: { arena: { users: { a: { wallet: 5 } } } } }));
  const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
  const db = new DatabaseSync(sqlitePath(f));
  db.prepare("UPDATE kv SET v=? WHERE k='scopes'").run(JSON.stringify({ arena: { users: { a: { wallet: 999999 } } } }));
  db.close();
  assert.equal(sqliteLoad(f), null);
});

test('junk keys never load; roundtrip intact', () => {
  if (!sqliteAvailable()) return;
  const f = fileIn(dir());
  const payload = JSON.stringify({ scopes: { arena: {} }, settings: { mode: 'public' }, schemaVersion: 2 });
  assert.equal(sqliteMirror(f, payload).ok, true);
  assert.deepEqual(sqliteLoad(f), JSON.parse(payload));
  const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
  const db = new DatabaseSync(sqlitePath(f));
  db.prepare("INSERT INTO kv(k,v,at) VALUES('__proto__',?,0)").run(JSON.stringify({ polluted: true }));
  db.close();
  const loaded = sqliteLoad(f);
  assert.equal(loaded, null); // extra row breaks manifest: refuse, never merge junk
  assert.equal({}.polluted, undefined);
});
