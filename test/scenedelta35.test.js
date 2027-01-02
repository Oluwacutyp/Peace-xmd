// Scene-delta35 profession/region/travel walls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A='a@s.whatsapp.net';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const dm=(p,text)=>p.handle({from:A,name:'Ada',chat:'',text,isGroup:false,isAdmin:true,botAdmin:true,mentions:[]});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
const rows=r=>(r.list?.sections||[]).flatMap(s=>s.rows||[]).map(x=>x.id);
const setup=()=>{const p=make(),a=p.user(A,'Ada');a.created=Date.now()-72*3600e3;const j=ensureJ(a);j.energy=100;j.region='qinghe';j.realm=0;j.stage=1;return{p,a,j};};

test('travel list/info exact cost+loot why, rows commit, no dead here-door',async()=>{
 const{p,j}=setup();j.energy=100;
 let r=await dm(p,'.travel');
 assert.match(r.text,/REGIONS/);assert.match(r.text,/5 energy/);
 assert.match(r.text,/explore/i);assert.match(r.text,/Qinghe/);
 assert.ok(rows(r).includes('.travel desert'),'rows commit travel');
 assert.ok(!rows(r).includes('.travel qinghe'),'no dead travel-to-here row');
 assert.ok(!ids(r).includes('.travel qinghe'),'no dead travel-to-here button');
 r=await dm(p,'.travel qinghe info');
 assert.match(r.text,/you are here/i);
 assert.ok(!ids(r).includes('.travel qinghe'),'info here: no dead travel');
 assert.ok(ids(r).includes('.explore'),'info here: explore door');
 r=await dm(p,'.travel desert info');
 assert.match(r.text,/ore/);assert.match(r.text,/5 energy/);
 assert.ok(ids(r).includes('.travel desert'));
 j.energy=3;
 r=await dm(p,'.travel desert info');
 assert.match(r.text,/2 more|3\/5|have 3/i);
 assert.ok(!ids(r).includes('.travel desert'),'no dead travel when short');
 r=await dm(p,'.travel boguszz');
 assert.match(r.text,/boguszz/);assert.ok(rows(r).length>0,'unknown lists doors');
});

test('travel same-region burns nothing; success exact energy left + working doors',async()=>{
 const{p,j}=setup();j.energy=100;
 let r=await dm(p,'.travel qinghe');
 assert.match(r.text,/already|you are here/i);assert.equal(j.energy,100);
 assert.equal(j.region,'qinghe');assert.ok(rows(r).length>0);
 r=await dm(p,'.travel bamboo');
 assert.match(r.text,/Windstride to \*Bamboo Sea\*/);
 assert.match(r.text,/95 energy|energy 95/i);
 assert.equal(j.energy,95);assert.equal(j.region,'bamboo');
 assert.ok(ids(r).includes('.explore'));assert.ok(rows(r).length>0);
 j.energy=6;
 r=await dm(p,'.travel desert');
 assert.equal(j.energy,1);
 assert.ok(!ids(r).includes('.explore'),'no dead explore at 1 energy');
 assert.ok(rows(r).length>0);
});

test('profession list/info/choose exact yield+lv distance, rows commit, no dead re-choose',async()=>{
 const{p,j}=setup();j.profession=null;j.profXp=80;j.energy=100;
 let r=await dm(p,'.profession');
 assert.match(r.text,/PROFESSIONS/);assert.match(r.text,/15 energy/);
 assert.ok(rows(r).some(x=>x.startsWith('.profession ')&&!x.endsWith(' info')),'rows commit choose');
 assert.ok(!ids(r).includes('.profession work'),'no dead work without profession');
 r=await dm(p,'.profession merchant info');
 assert.match(r.text,/60,000|₦60/);assert.ok(ids(r).includes('.profession merchant'));
 r=await dm(p,'.profession merchant');
 assert.match(r.text,/Profession: \*merchant\*/);
 assert.match(r.text,/20 .*Lv2|Lv2.*20|profXp|xp/i);
 assert.ok(ids(r).includes('.profession work'));assert.ok(rows(r).length>0);
 r=await dm(p,'.profession merchant');
 assert.match(r.text,/already/i);assert.equal(j.profession,'merchant');
 assert.ok(!ids(r).includes('.profession merchant'),'no dead re-choose');
 r=await dm(p,'.profession merchant info');
 assert.ok(!ids(r).includes('.profession merchant'),'info yours: no dead become');
 assert.ok(ids(r).includes('.profession work'));
 r=await dm(p,'.profession boguszz');
 assert.match(r.text,/boguszz/);assert.ok(rows(r).length>0,'unknown lists doors');
});

test('profession work no-profession/work success exact landing, no dead work door',async()=>{
 const{p,a,j}=setup();j.profession=null;j.energy=100;
 let r=await dm(p,'.profession work');
 assert.match(r.text,/profession|trade/i);assert.ok(rows(r).length>0);
 assert.ok(!ids(r).includes('.profession work'),'no dead work without profession');
 j.profession='merchant';j.profXp=80;j.energy=100;
 const wallet=a.wallet;
 r=await dm(p,'.profession work');
 assert.match(r.text,/merchant/i);assert.match(r.text,/85 energy|energy 85/i);
 assert.match(r.text,/Lv2/);assert.equal(j.profXp,100);
 assert.ok(a.wallet>wallet);assert.match(r.text,/wallet/i);
 assert.ok(ids(r).includes('.profession work'));assert.ok(rows(r).length>0);
 j.energy=20;
 r=await dm(p,'.profession work');
 assert.equal(j.energy,5);
 assert.ok(!ids(r).includes('.profession work'),'no dead work at 5 energy');
 assert.ok(rows(r).length>0);
});
