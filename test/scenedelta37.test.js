// Scene-delta37 story/duel/pass walls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
const A='a@s.whatsapp.net', B='b@s.whatsapp.net';
let queue=[];
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>queue.length?queue.shift():0,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const dm=(p,text,mentions=[])=>p.handle({from:A,name:'Ada',chat:'',text,isGroup:false,isAdmin:true,botAdmin:true,mentions});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
const rows=r=>(r.list?.sections||[]).flatMap(s=>s.rows||[]).map(x=>x.id);
const setup=()=>{const p=make(),a=p.user(A,'Ada');a.created=Date.now()-72*3600e3;const j=ensureJ(a);j.energy=100;j.region='qinghe';j.realm=0;j.stage=1;queue=[];return{p,a,j};};

test('story chapter previews consequences, outcome lands totals, finale cannot farm',async()=>{
 const{p,a,j}=setup();j.stones=7;a.wallet=50000;
 let r=await dm(p,'.story');
 assert.match(r.text,/Barefoot in Qinghe/);
 assert.match(r.text,/chaos \+1/);assert.match(r.text,/50,000/); // bounty consequence previewed
 assert.match(r.text,/20,000/);assert.match(r.text,/rep \+3/);
 assert.ok(rows(r).includes('.story 2'),'choice rows select-and-apply');
 r=await dm(p,'.story 2'); // save granary: rep+3 qi+15 loot 20000
 assert.match(r.text,/rep \+3 \(now 3\)/);assert.match(r.text,/70,000/);
 assert.match(r.text,/qi/i);assert.match(r.text,/pass/i);
 assert.equal(j.story,'granary');assert.equal(a.wallet,70000);
 r=await dm(p,'.story 9');
 assert.match(r.text,/nothing|Pick 1-2/i);assert.ok(rows(r).includes('.story 1'));
 // finale farm closed
 j.story='end1';const qi0=j.qi,bank0=j.bankedQi||0;
 r=await dm(p,'.story 1');assert.match(r.text,/wind/i);
 const qi1=j.qi,bank1=j.bankedQi||0;
 assert.ok(qi1+bank1>qi0+bank0,'first finale pays');
 r=await dm(p,'.story 1');
 assert.equal(j.qi,qi1);assert.equal(j.bankedQi||0,bank1);
 assert.match(r.text,/already|nothing|no more/i);
 assert.ok(!ids(r).includes('.story 1'),'no dead farm door');
});

test('story restart/unknown exact, nothing silently done',async()=>{
 const{p,j}=setup();j.story='kaifeng';j.flags={map:true,spy:true};j.stones=3;
 let r=await dm(p,'.story boguszz');
 assert.match(r.text,/boguszz/);assert.equal(j.story,'kaifeng');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.story restart');
 assert.equal(j.story,'prologue');assert.deepEqual(j.flags,{});
 assert.match(r.text,/2|flags|marks/i);assert.ok(rows(r).includes('.story 1'));
});

test('duel walls exact: bare/self teach, result roll/stake/landing, no dead rematch',async()=>{
 const{p,a,j}=setup();a.wallet=100000;
 const b=p.user(B,'Rival');b.created=Date.now()-72*3600e3;b.wallet=400000;ensureJ(b);
 let r=await dm(p,'.duel');
 assert.match(r.text,/15 energy/);assert.match(r.text,/5%/);assert.match(r.text,/200,000|200k/);
 assert.ok(!ids(r).includes('.duel'),'no dead bare duel door');
 assert.ok(rows(r).length>0);
 r=await dm(p,'.duel @Ada',[A]);
 assert.match(r.text,/yourself/i);assert.equal(j.energy,100);
 assert.ok(rows(r).length>0);
 queue=[0.99,0]; // Ada roll high, Rival low
 r=await dm(p,'.duel @Rival',[B]);
 assert.match(r.text,/DUEL/);assert.match(r.text,/20,000/); // 5% of 400k
 assert.match(r.text,/120,000/);assert.match(r.text,/380,000/);
 assert.match(r.text,/85 energy|energy 85/i);
 assert.equal(a.wallet,120000);assert.equal(b.wallet,380000);assert.equal(j.energy,85);
 assert.ok(!ids(r).includes('.duel'),'no dead bare rematch button');
 assert.ok(rows(r).length>0);
});

test('pass exact xp distance/reward waiting, claim landing, no dead claim',async()=>{
 const{p,a,j}=setup();j.passXp=250;j.passClaimed=1;a.wallet=10000;j.stones=5;
 let r=await dm(p,'.pass');
 assert.match(r.text,/Lv3/);assert.match(r.text,/50/); // xp to Lv4
 assert.match(r.text,/25 stones|\+25/);assert.match(r.text,/100,000/); // Lv2+Lv3 cash total
 assert.ok(ids(r).includes('.pass claim'),'bare pass claim button only when waiting');
 r=await dm(p,'.pass status');
 assert.ok(rows(r).includes('.pass claim'),'status claim row select-and-apply');
 r=await dm(p,'.pass claim'); // Lv2+Lv3: stones 10+15, cash 40k+60k
 assert.match(r.text,/\+25 stones/);assert.match(r.text,/100,000/);
 assert.match(r.text,/110,000/);assert.equal(a.wallet,110000);assert.equal(j.stones,30);
 r=await dm(p,'.pass');
 assert.ok(!rows(r).includes('.pass claim'),'no dead claim row');
 assert.ok(!ids(r).includes('.pass claim'),'no dead claim button');
 assert.match(r.text,/50/);
 r=await dm(p,'.pass claim');
 assert.match(r.text,/50/);assert.ok(rows(r).length>0);
 r=await dm(p,'.pass boguszz');
 assert.match(r.text,/boguszz/);assert.ok(ids(r).includes('.pass status'));
 r=await dm(p,'.pass vip');
 assert.match(r.text,/dormant/i);assert.ok(rows(r).length>0);
});
