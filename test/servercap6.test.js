// Gaps-family getJSON/text: res.json()/text() buffered whole provider
// bodies before any verdict (96MB heap). Every gaps read must stop AT
// its cap mid-stream. Flood mock: 100 x 256KB chunks; json()/text()
// would consume all 100.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

function floodRes(counter) {
  const chunk = Buffer.alloc(256 * 1024, 120);
  return { ok: true, status: 200, headers: { get: () => null },
    body: (async function* () {
      for (let i = 0; i < 100; i++) { counter.n++; yield chunk; }
    })(),
    json: async () => { counter.n = 100; return {}; },
    text: async () => { counter.n = 100; return 'x'.repeat(1024); } };
}
const smallRes = obj => ({ ok: true, status: 200,
  headers: { get: () => null },
  body: (async function* () { yield Buffer.from(JSON.stringify(obj)); })(),
  json: async () => obj, text: async () => JSON.stringify(obj) });

const make = fetchImpl => new Peace({ owner: 'owner@s.whatsapp.net',
  rng: () => 0.5, fetchImpl });
const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true });

// one command per gaps getJSON copy + the text reads
const FLOOD_CMDS = ['.joke', '.hadith bukhari 1', '.airing',
  '.gitclone owner/repo', '.kitsune', '.img cat', '.gitstalk octocat',
  '.bible john 3:16', '.shorten https://example.com',
  '.shortlink https://example.com', '.fetchurl https://example.com'];

test('gaps json/text floods stop at cap, never buffer whole body', async () => {
  for (const c of FLOOD_CMDS) {
    const counter = { n: 0 };
    const p = make(async () => floodRes(counter));
    const r = await say(p, c);
    assert.ok(counter.n <= 12, `${c} consumed ${counter.n} chunks past cap`);
    assert.ok(r && typeof r.text === 'string', c);
  }
});

test('gaps normal json still parses', async () => {
  const p = make(async () => smallRes({ setup: 'Why?', delivery: 'Because.' }));
  const r = await say(p, '.joke');
  assert.match(r.text, /😂/);
});
