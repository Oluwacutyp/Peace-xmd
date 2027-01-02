// Next66 probe: partial/junk jianghu rendered undefined/
// banana/NaN at raw-reader doors, junk activeQuest rendered
// "[undefined] undefined", junk friends rendered phantom
// @banana. ensureJ/sanitizeJ repair only doors that call
// them; .profile and the jianghu hub state line read
// u.jianghu raw, so a partial {} (written by another door
// or legacy save) showed "Galaxy realm undefined stage
// undefined · rep undefined" and junk realm/stage/rep
// showed banana with Power ATK NaN. One reader extended in
// sanitizeUserState plus door guards: junk defaults/clamps,
// real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';

const OWN = '2348065574087@s.whatsapp.net';
const B = '2349000000001@s.whatsapp.net';
const seedU = over => ({ scopes: { arena: { users: {
  [OWN]: { name: 'Peace', wallet: 5000000, bank: 1000000, ...over },
  [B]: { name: 'Bola', wallet: 5000 } } } } });
const boot = db => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-doorjunk7-'));
  const file = path.join(dir, 'peace.json');
  fs.writeFileSync(file, JSON.stringify(db));
  return new Peace({ file, owner: '2348065574087',
    fetchImpl: async () => { throw new Error('offline'); } });
};
const H = (p, text) => p.handle({ from: OWN, name: 'Peace', chat: OWN,
  text, mentions: [], isGroup: false, isAdmin: true });
const clean = r => assert.doesNotMatch(r.text,
  /undefined|NaN|banana|failed \(internal\)/);

test('doorjunk7: partial/junk jianghu never undefined or NaN', async () => {
  for (const j of [{}, { quest: { id: 'banana' } },
      { realm: 'banana', stage: 'banana', rep: 'banana',
        qi: 'banana', stones: 'banana', cores: 'banana' },
      { realm: 999, stage: 999, rep: 999 }]) {
    const p = boot(seedU({ jianghu: j }));
    clean(await H(p, '.profile'));
    clean(await H(p, '.jianghu'));
  }
  const p = boot(seedU({ jianghu: 'banana' }));
  clean(await H(p, '.profile'));
  // Real record kept.
  const q = boot(seedU({ jianghu: { realm: 3, stage: 5, rep: 42,
    qi: 100, stones: 7, cores: 2 } }));
  const r = await H(q, '.profile'); clean(r);
  assert.match(r.text, /realm 3 stage 5 · rep 42/);
});

test('doorjunk7: junk activeQuest never undefined', async () => {
  for (const aq of ['banana', { id: 'banana', progress: 'banana' },
      { title: 123 }, {}]) {
    const p = boot(seedU({ jianghu: { realm: 1, stage: 1, rep: 0,
      activeQuest: aq } }));
    clean(await H(p, '.quest'));
  }
});

test('doorjunk7: junk friends never phantom', async () => {
  const p = boot(seedU({ friends: ['banana', 'banana@g.us', 123, null, B] }));
  const r = await H(p, '.friends'); clean(r);
  assert.match(r.text, /@Bola/);
  const q = boot(seedU({ friends: 'banana' }));
  clean(await H(q, '.friends'));
});
