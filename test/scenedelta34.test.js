// Scene-delta34 path/attrs/shift/scene walls.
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

test('path list/info/choose exact bonus+switch, no dead re-choose',async()=>{
 const{p,j}=setup();j.path=null;j.stones=30;j.talent=null;
 let r=await dm(p,'.path');
 assert.match(r.text,/WIL|AGI|bonus|\+6/i);assert.match(r.text,/free|100 stones/i);
 assert.ok(rows(r).some(x=>x.startsWith('.path choose')),'choose rows commit');
 r=await dm(p,'.path choose');
 assert.match(r.text,/cultivator/i);assert.ok(rows(r).length>0);
 r=await dm(p,'.path bogus');
 assert.match(r.text,/bogus/);assert.ok(rows(r).length>0);
 r=await dm(p,'.path cultivator info');
 assert.match(r.text,/WIL \+6|\+6 WIL/i);assert.ok(ids(r).includes('.path choose cultivator'));
 r=await dm(p,'.path choose cultivator');
 assert.match(r.text,/Cultivator/);assert.match(r.text,/WIL \+6|\+6 WIL/i);
 assert.ok(rows(r).length>0);assert.equal(j.path,'cultivator');
 r=await dm(p,'.path choose cultivator');
 assert.match(r.text,/already/i);assert.equal(j.stones,30);
 assert.ok(!ids(r).includes('.path choose cultivator'),'no dead re-choose');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.path vampire info');
 assert.match(r.text,/100 stones/);assert.match(r.text,/70 more/);
 assert.ok(!ids(r).includes('.path choose vampire'),'no dead switch when short');
 j.stones=150;
 r=await dm(p,'.path choose vampire');
 assert.match(r.text,/Vampire/);assert.match(r.text,/50 stones left|stones 50/i);
 assert.equal(j.stones,50);assert.ok(rows(r).length>0);
});

test('attrs sheet scene: strongest/weakest, points, injury cost, working doors',async()=>{
 const{p,j}=setup();j.path='cultivator';j.statPoints=3;j.injury=2;
 j.stats={str:20,agi:5,vit:10,int:10,luck:10,per:10,cha:10,wil:10};
 let r=await dm(p,'.attrs');
 assert.match(r.text,/STR|strongest/i);assert.match(r.text,/AGI|weakest/i);
 assert.match(r.text,/3 stat points|stat points 3/i);
 assert.match(r.text,/injury/i);assert.match(r.text,/10%|-10|power/i);
 assert.ok(rows(r).some(x=>x.startsWith('.sysstats add')),'add rows commit');
 j.statPoints=0;j.injury=0;
 r=await dm(p,'.attrs');
 assert.ok(!rows(r).some(x=>x.startsWith('.sysstats add')),'no dead add at 0 points');
 assert.ok(rows(r).length>0);
});

test('shift no-job/success exact landing, no dead shift door',async()=>{
 const{p,a,j}=setup();j.job=null;j.energy=100;
 let r=await dm(p,'.shift');
 assert.match(r.text,/job/i);assert.ok(rows(r).length>0);
 assert.ok(!ids(r).includes('.shift'),'no dead shift without job');
 j.job='smith';j.jobs={smith:90};j.profession='blacksmith';j.energy=100;
 const wallet=a.wallet;
 r=await dm(p,'.shift');
 assert.match(r.text,/energy 85|85 energy/i);
 assert.match(r.text,/ore/i);assert.ok(a.wallet>wallet);
 assert.match(r.text,/xp/i);assert.match(r.text,/next|promotion|Journeyman/i);
 assert.ok(rows(r).length>0);
 j.energy=10;
 r=await dm(p,'.worktable');
 assert.match(r.text,/shift/i);assert.ok(rows(r).length>0);
 assert.ok(!ids(r).includes('.shift'),'no dead shift when energy short');
});

test('scene list/card exact station doors, no dead shift',async()=>{
 const{p,j}=setup();j.job=null;j.energy=100;
 let r=await dm(p,'.scene');
 assert.match(r.text,/forge|mine/i);assert.ok(rows(r).filter(x=>x.startsWith('.scene ')).length>=6);
 r=await dm(p,'.scene forge');
 assert.match(r.text,/Forge Apprentice|smith/i);
 assert.match(r.text,/15 energy|energy 15/i);
 assert.ok(!ids(r).includes('.shift'),'no dead shift without job');
 assert.ok(rows(r).length>0);
 j.job='smith';j.energy=10;
 r=await dm(p,'.scene forge');
 assert.ok(!ids(r).includes('.shift'),'no dead shift when short');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.scene bogus');
 assert.match(r.text,/bogus/);assert.ok(rows(r).length>0);
});
