// Owner live 2026-12-31: typed ". myaccounts" (dot + space) — should
// work. Dot+space(s) before a KNOWN command/alias is a command;
// ". some sentence" in normal chat must not false-trigger.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const FROM = '2348065574087@s.whatsapp.net';
const mk = () => new Peace({ owner: FROM });
const run = (p, text, extra = {}) =>
  p.handle({ from: FROM, chat: FROM, text, ...extra });

test('dot + space before known command works', async () => {
  const p = mk();
  const r = await run(p, '. myaccounts');
  assert.ok(r?.text, 'reply expected');
  assert.match(r.text, /passport|accounts/i);
});

test('dot + multiple spaces + args works', async () => {
  const p = mk();
  const r = await run(p, '.  deposit 1000');
  assert.ok(r?.text);
  assert.doesNotMatch(r.text, /unknown/i);
  const r2 = await run(p, '. wallet');
  assert.match(r2.text, /wallet|₦/i);
});

test('leading space before dot works', async () => {
  const p = mk();
  const r = await run(p, '  .menu');
  assert.ok(r?.text);
  const r2 = await run(p, ' . ping');
  assert.ok(r2?.text);
});

test('dot+space alias and two-word forms work', async () => {
  const p = mk();
  const r = await run(p, '. bal');
  assert.ok(r?.text);
  const g = await run(p, '. list online',
    { chat: '120363430641940620@g.us', isGroup: true, isAdmin: true, botAdmin: true });
  assert.ok(g?.text, 'two-word . list online resolves');
  assert.doesNotMatch(g.text, /unknown/i);
});

test('normal sentences starting ". " do not false-trigger', async () => {
  const p = mk();
  assert.equal(await run(p, '. hello everyone how far'), null);
  assert.equal(await run(p, '. the meeting is tomorrow'), null);
  assert.equal(await run(p, '. ok no wahala'), null);
});

test('buttons decorated on dot+space replies', async () => {
  const p = mk();
  const r = await run(p, '. myaccounts');
  assert.ok(Array.isArray(r.buttons) && r.buttons.length > 0,
    'next-action buttons present');
});
