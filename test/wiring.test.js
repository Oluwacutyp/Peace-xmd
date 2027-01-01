// Owner audit: cultivation/story/fights feed the one economy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { cultPower, workMult, gangTithe } from '../src/wiring.js';
const A='a@s.whatsapp.net',B='b@s.whatsapp.net';
const seq=v=>{let i=0;return()=>v[Math.min(i++,v.length-1)];};
const make=rng=>new Peace({owner:'owner@s.whatsapp.net',rng,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const say=(p,text,from=A)=>p.handle({from,name:'Ada',chat:'g@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,mentions:[B]});

test('cultivation realm/qi raises clash power and work pay', async () => {
  const p=make(seq([0.5])); await say(p,'.ping'); const a=p.user(A,'Ada');
  const base=p.power(a).total;
  a.jianghu={realm:3,stage:5,qi:2000};
  assert.ok(p.power(a).total>base*1.2, `${p.power(a).total} vs ${base}`);
  assert.equal(cultPower(a).flat,20); assert.ok(Math.abs(workMult(a)-1.15)<1e-9);
  a.wallet=0; const r=await say(p,'.work');
  assert.match(r.text,/cultivation realm 3 \+15% pay/); assert.ok(a.wallet>0);
});
test('story choice pays loot, heat, gang rep, injury', async () => {
  const p=make(seq([0.5])); const a=p.user(A,'Ada'); a.wallet=0;
  await say(p,'.gang create Wolves');
  const r=await say(p,'.story 2'); // Save the granary: loot+gangRep
  assert.match(r.text,/20,000 loot/);
  assert.ok(p.db.gangs.wolves.rep>=1);
  const r2=await say(p,'.story restart'); const r3=await say(p,'.story 1'); // chase: heat+injury
  assert.match(r3.text,/heat/); assert.match(r3.text,/injury/);
  assert.ok(p.db.gangs.wolves.heat>=2);
});
test('fight loot tithes gang treasury; gangwar moves territory', async () => {
  const db={gangs:{w:{id:'w',name:'W',members:[A],treasury:0}}};
  const t=gangTithe(db,A,100000);
  assert.equal(t.tithe,5000); assert.equal(t.keep,95000);
  assert.equal(db.gangs.w.treasury,5000); assert.equal(db.gangs.w.territoryPts,1);
  const p=make(seq([0.95,0.05,0.5,0.5,0.5]));
  await say(p,'.ping'); await say(p,'.ping',B);
  const a=p.user(A,'Ada'),b=p.user(B,'Bola');
  a.created=b.created=Date.now()-72*3600e3;
  a.units={militant:50}; b.units={}; a.wallet=0; b.wallet=2000000;
  await say(p,'.gang create Wolves');
  const r=await say(p,'.clash @Bola');
  assert.match(r.text,/Gang tithe/); assert.ok(p.db.gangs.wolves.treasury>0);
});
