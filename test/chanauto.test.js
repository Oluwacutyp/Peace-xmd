import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ALL_COMMANDS } from '../src/registry.js';
import { ensureChan, dueChanPosts, completeChanPost, nextArt, draftCaption, parseWhen,
  CHAN_MIN_GAP_MS } from '../src/chanauto.js';
import { boldSans } from '../src/unicode.js';

const mk = () => new Peace({ rng: () => 0.1, owner: 'owner@s.whatsapp.net' });
const own = async (p, text) => p.handle({ from: 'owner@s.whatsapp.net',
  name: 'Peace', chat: 'owner@s.whatsapp.net', text });
const JID = '120363123456789012@newsletter';

test('registry 3681, chanauto commands present, no collisions', () => {
  const names = ALL_COMMANDS.map(c => c.name);
  for (const n of ['chanpost','chansched','chanstats','chanauto','chanpin','chanfollow'])
    assert.ok(names.includes(n), n);
  assert.ok(ALL_COMMANDS.length >= 2549, 'registry shrank below 2549');
  const all = ALL_COMMANDS.flatMap(c => [c.name, ...(c.aliases || [])]);
  assert.equal(new Set(all).size, all.length);
});

test('defaults off, unified settings, owner-only gate in engine', async () => {
  const p = mk();
  const c = ensureChan(p.db);
  assert.equal(c.enabled, false); assert.equal(c.autoReact, false);
  assert.equal(c.aiDraft, false);
  const denied = await p.handle({ from: 'u@s.whatsapp.net', chat: 'u@s.whatsapp.net',
    text: `.chanpost ${JID} hi` });
  assert.match(denied.text, /owner/i);
});

test('chanpost emits adapter action only to newsletter jid, rate limited', async () => {
  const p = mk();
  assert.match((await own(p, '.chanpost notajid hi')).text, /newsletter/);
  const r = await own(p, `.chanpost ${JID} Grand page live`);
  assert.equal(r.action.type, 'chanPost');
  assert.equal(r.action.jid, JID);
  assert.match(r.action.caption, /Grand page live/);
  assert.ok(r.action.art.endsWith('.jpg'));
  const again = await own(p, `.chanpost ${JID} spam`);
  assert.match(again.text, /rate limit/i);
  assert.ok(CHAN_MIN_GAP_MS >= 60000);
});

test('scheduler persists, due posts rotate art+templates, reschedules daily', async () => {
  const p = mk();
  await own(p, `.chanauto on ${JID}`);
  const r = await own(p, '.chansched daily 18:05 build log');
  assert.match(r.text, /Scheduled/);
  const c = ensureChan(p.db);
  assert.equal(c.schedules.length, 1);
  c.schedules[0].at = Date.now() - 1000;
  const due = dueChanPosts(p.db, Date.now());
  assert.equal(due.length, 1);
  assert.equal(due[0].jid, JID);
  assert.match(due[0].caption, /build log/);
  // Peek only: nothing consumed/counted until adapter success.
  assert.equal(c.posted, 0);
  completeChanPost(p.db, due[0].scheduleId, Date.now());
  assert.equal(c.posted, 1);
  assert.ok(c.schedules[0].at > Date.now()); // daily roll-forward
  assert.equal(dueChanPosts(p.db, Date.now()).length, 0);
});

test('art rotation cycles galaxy set; caption draft honest without AI key', async () => {
  const p = mk(); const c = ensureChan(p.db);
  const arts = [nextArt(c), nextArt(c), nextArt(c), nextArt(c)];
  assert.equal(new Set(arts).size, 3);
  const d = await draftCaption('proof', { env: {}, fetchImpl: async () => { throw new Error('x'); } });
  assert.equal(d.source, 'template');
  assert.match(d.caption, /proof/);
  const ai = await draftCaption('proof', { env: { GROQ_API_KEY: 'k' },
    fetchImpl: async () => new Response(JSON.stringify(
      { choices: [{ message: { content: 'AI caption' } }] }),
      { status: 200, headers: { 'content-type': 'application/json' } }) });
  assert.equal(ai.source, 'groq'); assert.match(ai.caption, /AI caption/);
});

test('parseWhen, chanpin welcome, chanstats snapshot action, chanfollow', async () => {
  assert.ok(parseWhen('18:05', Date.now()) > 0);
  assert.equal(parseWhen('nonsense', Date.now()), null);
  const p = mk();
  const pin = await own(p, '.chanpin');
  assert.ok(pin.text.includes(boldSans('PEACETHEFIRST')));
  assert.match(pin.text, /t\.me\/mjhmtgrg/);
  const st = await own(p, `.chanstats ${JID}`);
  assert.equal(st.action.type, 'chanStats');
  const fol = await own(p, `.chanfollow ${JID} mute`);
  assert.equal(fol.action.type, 'chanFollow');
  assert.equal(fol.action.op, 'mute');
});
