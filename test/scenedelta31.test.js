// Scene-delta31 cells/crystalshop/soulforge walls: exact distance,
// why, earn doors that work now, commit buttons/quick-menu, no dead.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A='a@s.whatsapp.net';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const dm=(p,text)=>p.handle({from:A,name:'Ada',chat:'',text,isGroup:false,isAdmin:true,botAdmin:true,mentions:[]});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
const rows=r=>(r.list?.sections||[]).flatMap(s=>s.rows||[]).map(x=>x.id);
const setup=()=>{const p=make(),a=p.user(A,'Ada');a.created=Date.now()-72*3600e3;const j=ensureJ(a);j.energy=100;j.sect='azure';j.region='kaifeng';j.realm=0;j.stage=1;return{p,a,j};};

test('cells list/absorb-zero/success exact, no dead absorb',async()=>{
 const{p,j}=setup();j.cells=0;j.crystals=1;j.blood=80;
 let r=await dm(p,'.cells');
 assert.match(r.text,/STR\+2/);assert.match(r.text,/VIT\+2/);assert.match(r.text,/\+30/);
 assert.match(r.text,/permanent/i);assert.match(r.text,/2 crystals|1 more/);
 assert.ok(!ids(r).includes('.cells absorb'),'no dead absorb at 0');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.cells absorb');
 assert.match(r.text,/0|none/i);assert.match(r.text,/herbalist|Mutant|trial/i);
 assert.ok(!ids(r).includes('.cells absorb'));
 j.cells=2;j.blood=90;const str=j.stats.str;
 r=await dm(p,'.cells absorb');
 assert.match(r.text,/Mutant cell absorbed/);assert.match(r.text,/100\/100|cap|wasted/i);
 assert.match(r.text,/1.*left|left 1/i);assert.equal(j.stats.str,str+2);
 assert.ok(ids(r).includes('.cells absorb'),'absorb again commits');
 assert.ok(rows(r).length>0);
});

test('crystalshop list/short/success exact, no dead buy',async()=>{
 const{p,j}=setup();j.crystals=1;j.cells=0;j.pills=0;
 let r=await dm(p,'.crystalshop');
 assert.match(r.text,/Mutant Cell/);assert.match(r.text,/Beast Weapon/);
 assert.match(r.text,/1 more|4 more/);assert.match(r.text,/miner|trial/i);
 assert.ok(!ids(r).includes('.crystalshop cell'),'no dead buy at 1');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.crystalshop beastweapon');
 assert.match(r.text,/5 crystals/);assert.match(r.text,/4 more/);
 assert.ok(!ids(r).includes('.crystalshop beastweapon'));
 assert.equal(j.crystals,1);
 j.crystals=3;
 r=await dm(p,'.crystalshop cell');
 assert.match(r.text,/Mutant Cell/);assert.match(r.text,/1.*left|left 1|crystals 1/i);
 assert.equal(j.cells,1);assert.ok(ids(r).includes('.cells absorb'));
 assert.ok(rows(r).length>0);
});

test('soulforge list/no-weapon/bind/strike exact, no dead doors',async()=>{
 const{p,j}=setup();j.weapon=null;j.soulbound=null;j.cores=30;j.energy=100;
 let r=await dm(p,'.soulforge');
 assert.match(r.text,/20 cores/);assert.match(r.text,/Soul Strike/);assert.match(r.text,/15 energy/);
 assert.ok(!ids(r).includes('.soulforge bind'),'no dead bind no weapon');
 assert.ok(!ids(r).includes('.soulforge strike'),'no dead strike unbound');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.soulforge bind');
 assert.match(r.text,/weapon/i);assert.match(r.text,/forge|crystal/i);
 assert.ok(!ids(r).includes('.soulforge bind'));
 r=await dm(p,'.soulforge strike');
 assert.match(r.text,/bind/i);assert.ok(!ids(r).includes('.soulforge strike'));
 j.weapon={name:'Iron Sword',power:100,grade:'mortal'};
 r=await dm(p,'.soulforge bind');
 assert.match(r.text,/soul-bound/);assert.match(r.text,/10.*left|left 10|cores 10/i);
 assert.match(r.text,/50|half/i);assert.ok(ids(r).includes('.soulforge strike'));
 assert.ok(rows(r).length>0);
 // re-bind must not re-burn 20 cores
 r=await dm(p,'.soulforge bind');
 assert.equal(j.cores,10,'re-bind burns nothing');
 assert.match(r.text,/already/i);
 r=await dm(p,'.soulforge strike');
 assert.match(r.text,/SOUL STRIKE/);assert.match(r.text,/\+30 qi/);
 assert.match(r.text,/85|energy/i);assert.ok(rows(r).length>0);
});

test('static: no flat cells/crystal/soulforge shapes',()=>{
 const s=readFileSync(new URL('../src/jianghu.js',import.meta.url),'utf8');
 assert.doesNotMatch(s,/No mutant cells\. Awaken/);
 assert.doesNotMatch(s,/Need \$\{cost\} crystals \(have/);
 assert.doesNotMatch(s,/No soul-bound weapon\. \.soulforge bind/);
 assert.doesNotMatch(s,/blood\/energy restored/);
});
