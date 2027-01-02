// Scene-delta32 shadow/family/ability-list walls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A='a@s.whatsapp.net';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const dm=(p,text,mentions=[])=>p.handle({from:A,name:'Ada',chat:'',text,isGroup:false,isAdmin:true,botAdmin:true,mentions});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
const rows=r=>(r.list?.sections||[]).flatMap(s=>s.rows||[]).map(x=>x.id);
const setup=()=>{const p=make(),a=p.user(A,'Ada');a.created=Date.now()-72*3600e3;const j=ensureJ(a);j.energy=100;j.sect='azure';j.region='kaifeng';j.realm=0;j.stage=1;return{p,a,j};};

test('ability list/train/max exact, no dead book, no MAX burn',async()=>{
 const{p,j}=setup();j.stones=10;j.abilities={shadow:{level:2,sub:3}};j.books={shadow:0};
 let r=await dm(p,'.ability');
 assert.match(r.text,/power/i);assert.match(r.text,/30 more|40 stones/);
 assert.ok(!ids(r).includes('.ability book shadow'),'no dead book at 10 stones');
 assert.ok(rows(r).length>0);
 j.books.shadow=1;j.qi=0;
 r=await dm(p,'.ability train shadow');
 assert.match(r.text,/Lv2\.4/);assert.match(r.text,/books? (left )?0|0 books/i);
 assert.match(r.text,/qi/i);assert.ok(rows(r).length>0);
 j.abilities.shadow={level:8,sub:8};j.books.shadow=1;
 r=await dm(p,'.ability train shadow');
 assert.match(r.text,/MAX/);assert.equal(j.books.shadow,1,'MAX burns no book');
 assert.ok(!ids(r).includes('.ability train shadow'));
 j.stones=50;
 r=await dm(p,'.ability book fire');
 assert.match(r.text,/10.*left|left 10|stones 10/i);
 assert.ok(ids(r).includes('.ability train fire'));assert.ok(rows(r).length>0);
});

test('shadow list/spend/zero exact, no dead spend',async()=>{
 const{p,j}=setup();j.shadowPts=0;j.shadow={cloak:1};j.crystals=3;
 let r=await dm(p,'.shadow');
 assert.match(r.text,/\+15|15 power/);assert.match(r.text,/ash/i);
 assert.ok(!ids(r).includes('.shadow cloak'),'no dead spend at 0');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.shadow cloak');
 assert.match(r.text,/0|none/i);assert.match(r.text,/trial|ability|crystal/i);
 assert.ok(!ids(r).includes('.shadow cloak'));assert.equal(j.shadow.cloak,1);
 j.shadowPts=2;
 r=await dm(p,'.shadow ash');
 assert.match(r.text,/Shadow Ash/);assert.match(r.text,/1.*left|left 1|points 1/i);
 assert.match(r.text,/form|power/i);assert.ok(rows(r).length>0);
});

test('family list/found/join/knight exact, no re-found burn',async()=>{
 const{p,a,j}=setup();a.wallet=400000;j.family=null;j.rep=0;
 let r=await dm(p,'.family');
 assert.match(r.text,/1,000,000|₦1m/);assert.match(r.text,/rep/i);
 assert.ok(rows(r).length>0);
 r=await dm(p,'.family found Peace');
 assert.match(r.text,/600,000|more/);assert.equal(a.wallet,400000);
 assert.ok(!ids(r).includes('.family found Peace'),'no dead found');
 a.wallet=1500000;
 r=await dm(p,'.family found Peace');
 assert.match(r.text,/Peace/);assert.match(r.text,/500,000|left/i);
 assert.equal(j.rep,3);assert.ok(rows(r).length>0);
 r=await dm(p,'.family found Peace');
 assert.equal(a.wallet,500000,'re-found same name burns nothing');
 assert.match(r.text,/already/i);
 r=await dm(p,'.family join River');
 assert.match(r.text,/River/);assert.match(r.text,/Peace|left|was/i);
 assert.ok(rows(r).length>0);
 r=await dm(p,'.family knight');
 assert.match(r.text,/@|tag|mention/i);assert.ok(rows(r).length>0);
});

test('static: no flat shadow/family/ability shapes',()=>{
 const s=readFileSync(new URL('../src/jianghu.js',import.meta.url),'utf8');
 assert.doesNotMatch(s,/No shadow points\. Trials and ability level-ups grant them\.'/);
 assert.doesNotMatch(s,/Founding a family costs ₦1,000,000\.'/);
 assert.doesNotMatch(s,/SHADOW SKILL TREE\* — points \$\{j\.shadowPts\}\\n/);
});
