// Scene-delta36 contracts/mercenary/explore walls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A='a@s.whatsapp.net';
let queue=[];
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>queue.length?queue.shift():0,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const dm=(p,text)=>p.handle({from:A,name:'Ada',chat:'',text,isGroup:false,isAdmin:true,botAdmin:true,mentions:[]});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
const rows=r=>(r.list?.sections||[]).flatMap(s=>s.rows||[]).map(x=>x.id);
const setup=()=>{const p=make(),a=p.user(A,'Ada');a.created=Date.now()-72*3600e3;const j=ensureJ(a);j.energy=100;j.region='qinghe';j.realm=0;j.stage=1;queue=[];return{p,a,j};};

test('contract board exact cost/foe/failure/consequence, rows all six, no dead take when short',async()=>{
 const{p,j}=setup();
 let r=await dm(p,'.contracts');
 assert.match(r.text,/MERCENARY BOARD/);assert.match(r.text,/20 energy/);
 assert.match(r.text,/98/);assert.match(r.text,/224/); // escort foe range
 assert.match(r.text,/40,000/); // failure bribes cap
 assert.match(r.text,/assassin/i);assert.match(r.text,/100,000/);assert.match(r.text,/chaos \+2/);
 assert.ok(rows(r).includes('.mercenary tomb'),'tomb row commits');
 assert.ok(rows(r).includes('.mercenary duel'),'duel row commits');
 assert.ok(rows(r).includes('.mercenary escort'));
 j.energy=10;
 r=await dm(p,'.contracts');
 assert.match(r.text,/10 more|have 10|10\/20/i);
 assert.ok(!rows(r).some(x=>x.startsWith('.mercenary')),'no dead take rows when short');
 assert.ok(!ids(r).some(x=>x.startsWith('.mercenary')),'no dead take buttons when short');
 assert.ok(rows(r).length>0);
});

test('mercenary bare/unknown/extra list working doors, nothing spent',async()=>{
 const{p,a,j}=setup();const wallet=a.wallet;
 let r=await dm(p,'.mercenary');
 assert.match(r.text,/20 energy/);assert.ok(rows(r).includes('.mercenary escort'));
 r=await dm(p,'.mercenary boguszz');
 assert.match(r.text,/boguszz/);assert.ok(rows(r).includes('.mercenary tomb'));
 r=await dm(p,'.mercenary escort extra');
 assert.match(r.text,/extra/i);assert.ok(rows(r).length>0);
 assert.equal(j.energy,100);assert.equal(a.wallet,wallet);
});

test('mercenary success/fail exact landing totals, energy left, no dead doors',async()=>{
 const{p,a,j}=setup();a.wallet=100000;j.rep=0;j.chaos=0;j.bounty=0;j.servants.push({name:'Seed Guard',power:400,level:1});queue=[0,0];
 let r=await dm(p,'.mercenary assassin');
 assert.match(r.text,/Contract complete/);
 assert.match(r.text,/600,000/);assert.match(r.text,/wallet/i);
 assert.match(r.text,/rep -4|rep.*-4/);assert.match(r.text,/chaos \+2/);
 assert.match(r.text,/bounty/i);assert.match(r.text,/80 energy|energy 80/i);
 assert.equal(j.energy,80);assert.ok(rows(r).length>0);
 // fail: weak body, tomb foe, low energy left
 j.skills={};j.stats={str:0,agi:0,vit:0,wil:0,luck:0};j.aura=0;j.energy=25;a.wallet=50000;
 queue=[0.99,0];
 r=await dm(p,'.mercenary tomb');
 assert.match(r.text,/Contract failed/);
 assert.match(r.text,/40,000/);assert.match(r.text,/wallet/i);
 assert.match(r.text,/5 energy|energy 5/i);
 assert.equal(j.energy,5);assert.equal(a.wallet,10000);
 assert.ok(!ids(r).includes('.cultivate'),'no dead cultivate at 5 energy');
 assert.ok(!rows(r).some(x=>x.startsWith('.mercenary')),'no dead retry when short');
 assert.ok(rows(r).length>0);
});

test('explore victory/roam/death exact landing, energy left, working doors',async()=>{
 const{p,a,j}=setup();j.energy=20;a.wallet=100000;j.stones=0;j.cores=0;j.qi=0;queue=[0.1,0,0];
 let r=await dm(p,'.explore');
 assert.match(r.text,/victory/);assert.match(r.text,/stones/i);
 assert.match(r.text,/wallet|125,000/);assert.match(r.text,/8 energy|energy 8/i);
 assert.equal(j.energy,8);
 assert.ok(!ids(r).includes('.explore'),'no dead explore at 8 energy');
 assert.ok(!ids(r).includes('.cultivate'),'no dead cultivate at 8 energy');
 assert.ok(rows(r).length>0);
 j.energy=100;j.mats.herbs=0;queue=[0.9,0];
 r=await dm(p,'.explore');
 assert.match(r.text,/Roaming/);assert.match(r.text,/88 energy|energy 88/i);
 assert.match(r.text,/qi/i);assert.ok(rows(r).length>0);
 // death: weak body, strong foe
 j.skills={};j.stats={str:0,agi:0,vit:0,wil:0,luck:0};j.aura=0;j.energy=50;queue=[0.1,0.99,0,0.5];
 r=await dm(p,'.explore');
 assert.match(r.text,/DEATH/);assert.match(r.text,/18 energy|energy 18/i);
 assert.equal(j.energy,18);assert.ok(rows(r).length>0);
});
