import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { scrubIncoherent, checkOutputCoherence } from '../src/coherence.js';
import { rssMbSafe, memLevel } from '../src/lowmem.js';

test('wiring: scrub removes hard leaks, keeps legit words', () => {
  const r = scrubIncoherent('Wallet [object Object] for 2348012345678@s.whatsapp.net null free');
  assert.ok(!r.text.includes('[object Object]'));
  assert.ok(!r.text.includes('@s.whatsapp.net'));
  assert.ok(r.text.includes('null free'));
  assert.ok(r.issues.includes('object_object_leak'));
  assert.ok(r.issues.includes('jid_leak'));
  assert.deepEqual(scrubIncoherent('👛 Wallet — Group realm').issues, []);
  assert.equal(scrubIncoherent(null).text, '');
});

test('wiring: rssMbSafe never invents', () => {
  assert.equal(rssMbSafe(() => { throw new Error('x'); }), null);
  assert.equal(rssMbSafe(() => ({ rss: NaN })), null);
  assert.equal(rssMbSafe(() => ({ rss: 400e6 })), 400);
  assert.equal(memLevel(rssMbSafe(() => { throw 1; })).level, 'unknown');
});

test('wiring: whatsapp send paths call lint + lowmem decisions', () => {
  const wa = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  for (const sym of ['scrubIncoherent(reply.text', 'conversionDecision(', 'vvRevealDecision(', 'nextDegrade(', 'cardFallback('])
    assert.ok(wa.includes(sym), sym + ' wired');
});
