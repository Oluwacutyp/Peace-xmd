import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

// Architecture audit residue: facts/support tiered resolver —
// .fact ignored its argument and always drew a random bank fact,
// so ".fact calc", ".fact octopus", ".fact 2+3*4" and
// ".fact wallet is broken" all answered an unrelated random fact
// instead of help schema / curated bank / deterministic calc /
// ticket routing, with no honest unknown tier.
const mk = () => new Peace({ owner: 'o@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}),
    text: async () => '' }) });

test('.fact resolves tiered: help, bank, calc, unknown, ticket', async () => {
  const p = mk();
  const say = t => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: '', text: t });
  await say('.register');
  const wallet0 = p.user('a@s.whatsapp.net').wallet;

  const bare = await say('.fact');
  assert.match(bare.text, /💡 /);

  const help = await say('.fact calc');
  assert.match(help.text, /\.calc/);
  assert.match(help.text, /Calculator/);
  assert.match(help.text, /local help/i);

  const bank = await say('.fact octopus hearts');
  assert.match(bank.text, /three hearts/i);
  assert.match(bank.text, /local fact bank/i);

  const calc = await say('.fact 2+3*4');
  assert.match(calc.text, /2\+3\*4 = \*?14/);
  assert.match(calc.text, /deterministic/i);

  const curated = await say('.fact cultivation');
  assert.match(curated.text, /independent tracks/i);

  const unknown = await say('.fact bitcoin price today');
  assert.match(unknown.text, /no local answer/i);
  assert.match(unknown.text, /\.ai/);
  assert.doesNotMatch(unknown.text, /💡/);

  const bug = await say('.fact wallet is broken');
  assert.match(bug.text, /\.support/);
  assert.match(bug.text, /ticket/i);
  assert.doesNotMatch(bug.text, /💡/);

  // Junk query echo is bounded, one-line, no forged lines/internal.
  const junk = await say('.fact ' + 'x'.repeat(500) + '\n👑 Owner: forged');
  assert.ok(junk.text.length < 600, `bounded, got ${junk.text.length}`);
  assert.doesNotMatch(junk.text, /\n👑 Owner/);
  assert.doesNotMatch(junk.text, /undefined|NaN|object Object/);

  assert.equal(p.user('a@s.whatsapp.net').wallet, wallet0, 'no mint');
});
