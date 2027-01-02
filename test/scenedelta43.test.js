// Scenedelta43 ship/rate/iq: verdict is a scene with why,
// stable for the same pair/subject/person (no reroll farm),
// band + distance named, commit doors + quick-menu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
let roll = 0;
const make = () => new Peace({ owner: 'owner@s.whatsapp.net',
  rng: () => (roll = (roll + 0.37) % 1),
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text, from = A, mentions = []) => p.handle({ from,
  name: from === A ? 'Ada' : 'Ben', chat: '', text, isGroup: false,
  isAdmin: true, botAdmin: true, mentions });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const doors = r => [...ids(r), ...rows(r)];
const setup = () => { const p = make(), a = p.user(A, 'Ada'), b = p.user(B, 'Ben');
  a.created = b.created = Date.now() - 72 * 3600e3; roll = 0; return { p, a, b }; };
const pct = t => Number(t.match(/(\d+)%/)?.[1]);

test('ship: pair verdict stable, band+why+distance, doors commit', async () => {
  const { p } = setup();
  let r = await dm(p, '.ship Ada + Ben');
  assert.match(r.text, /Ada/); assert.match(r.text, /Ben/);
  assert.ok(Number.isFinite(pct(r.text)), 'pct named');
  assert.match(r.text, /spark|friction|chemistry|pull/i, 'why named');
  assert.match(r.text, /again|same pair|stable|won't change|does not change/i, 'stability named');
  assert.ok(doors(r).length >= 3, 'doors');
  assert.ok(rows(r).length >= 3, 'quick-menu rows');
  const first = pct(r.text);
  r = await dm(p, '.ship Ben + Ada'); // order must not reroll
  assert.equal(pct(r.text), first, 'same pair, same verdict');
  r = await dm(p, '.ship'); // bare: wall teaches the form, doors work
  assert.match(r.text, /two|pair|tag|name/i);
  assert.ok(doors(r).length >= 2, 'bare doors');
  r = await dm(p, '.ship Ada + Ada'); // self-ship refused honestly
  assert.match(r.text, /yourself|same person|two different/i);
});

test('rate: subject verdict stable, band+why, bare wall doors', async () => {
  const { p } = setup();
  let r = await dm(p, '.rate jollof rice');
  const m = r.text.match(/(\d+(?:\.\d+)?)\/10/);
  assert.ok(m, 'score named');
  assert.match(r.text, /jollof/i);
  assert.match(r.text, /because|why|chaos|craft|presence|energy/i, 'why named');
  assert.ok(doors(r).length >= 3 && rows(r).length >= 3, 'doors+menu');
  const first = m[1];
  r = await dm(p, '.rate Jollof Rice');
  assert.equal(r.text.match(/(\d+(?:\.\d+)?)\/10/)[1], first, 'same subject, same score');
  r = await dm(p, '.rate');
  assert.match(r.text, /what|subject|name/i, 'bare asks for a subject');
  assert.ok(doors(r).some(x => x.startsWith('.rate ')), 'bare door rates something real');
});

test('iq: person verdict stable, band+distance, prove-it doors', async () => {
  const { p } = setup();
  let r = await dm(p, '.iq');
  const m = r.text.match(/IQ[^0-9]*(\d+)/i);
  assert.ok(m, 'iq named');
  assert.match(r.text, /Ada/);
  assert.match(r.text, /band|next|points? (to|from)|short of|above/i, 'band distance named');
  assert.ok(doors(r).some(x => ['.maths', '.trivia', '.math'].includes(x)), 'prove-it door');
  assert.ok(rows(r).length >= 3, 'quick-menu rows');
  const first = m[1];
  r = await dm(p, '.iq');
  assert.equal(r.text.match(/IQ[^0-9]*(\d+)/i)[1], first, 'no reroll farm');
  r = await dm(p, '.iq @Ben', A, [B]);
  assert.match(r.text, /@b|Ben/);
  assert.ok(doors(r).length >= 3, 'tagged doors');
});
