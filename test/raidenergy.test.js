import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { maxEnergy, regenEnergy, tiredScale, burnForEnergy } from '../src/energy.js';
const mk = () => { const p = new Peace({ owner:'owner@s.whatsapp.net', rng:()=>0.5 });
  p.db.realmLinks['g@g.us']='arena'; return p; };
const say = (p,text) => p.handle({ from:'a@s.whatsapp.net', name:'Ada', chat:'g@g.us', text, isGroup:true });
const drained = p => { const u=p.user('a@s.whatsapp.net'); const j=ensureJ(u);
  j.energy=3; j.energyAt=Date.now(); u.wallet=1090461; return {u,j}; };

test('screenshot state: 3 energy raid attack lands tired, never dead-ends', async () => {
  const p = mk(); const {j} = drained(p);
  await say(p,'.raid start'); p.db.world.raid.hp=3050; p.db.world.raid.maxHp=3050;
  const r = await say(p,'.raid attack');
  assert.doesNotMatch(r.text,/Need 15 energy \(have 3\)\./);
  assert.match(r.text,/Tired strike/); assert.ok(p.db.world.raid.hp<3050);
  assert.equal(j.energy,0);
  const labels=(r.buttons||[]).map(b=>b.label||b).join(' ');
  assert.match(labels,/Rest/); assert.match(labels,/Cook|stew/i);
});
test('rest restores energy (was costing it), repeats never refused', async () => {
  const p = mk(); const {j} = drained(p);
  let r = await say(p,'.rest'); assert.match(r.text,/\+40 energy/); assert.equal(j.energy,43);
  r = await say(p,'.rest'); assert.match(r.text,/\+15 energy/); assert.equal(j.energy,58);
});
test('recovery burns connected resources: core/qi/feast via raid recover', async () => {
  const p = mk(); const {u,j} = drained(p); j.cores=2; j.qi=90;
  let r = await say(p,'.raid recover core'); assert.match(r.text,/\+15 energy/); assert.equal(j.cores,1);
  r = await say(p,'.raid recover qi'); assert.equal(j.qi,60); assert.equal(j.energy,33);
  const w=u.wallet; r = await say(p,'.raid recover feast');
  assert.match(r.text,/feast/); assert.ok(u.wallet<w); assert.equal(j.energy,83);
  r = await say(p,'.raid recover pill'); assert.match(r.text,/recover now|Rest/); // gate doors, not silence
});
test('regen 1/2min keeps remainder; cap scales with realm/body', () => {
  const j={energy:3,energyAt:1000,realm:0,stage:1,stats:{vit:5}};
  regenEnergy(j,1000+5*60000); assert.equal(j.energy,5); // 2 ticks, 1min remainder kept
  regenEnergy(j,1000+6*60000); assert.equal(j.energy,6);
  assert.equal(maxEnergy(j),100);
  assert.ok(maxEnergy({realm:3,stage:5,stats:{vit:15}})>150);
  assert.equal(tiredScale(0,15),0.4); assert.equal(tiredScale(15,15),1);
  const u={wallet:0}, jj={energy:90,realm:0,stage:1,stats:{vit:5},cores:1};
  assert.equal(burnForEnergy(u,jj,'core').gained,10); // capped, no overflow mint
});
test('cook buys missing herbs instead of dead-ending', async () => {
  const p = mk(); const {u,j} = drained(p); j.mats.herbs=0;
  const r = await say(p,'.cook');
  assert.match(r.text,/stew/i); assert.equal(j.energy,28); assert.ok(u.wallet<1090461);
});
