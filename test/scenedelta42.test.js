// Scene-delta42 engine .math/.ans classic walls +
// truth/dare/wyr/8ball: exact seconds/waiting prize,
// commit doors, no silent reroll, settle buttons-only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A='a@s.whatsapp.net', B='b@s.whatsapp.net';
let queue=[];
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>queue.length?queue.shift():0,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const dm=(p,text,from=A,mentions=[])=>p.handle({from,name:from===A?'Ada':'Ben',chat:'',text,isGroup:false,isAdmin:true,botAdmin:true,mentions});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
const rows=r=>(r.list?.sections||[]).flatMap(s=>s.rows||[]).map(x=>x.id);
const doors=r=>[...ids(r),...rows(r)];
const setup=()=>{const p=make(),a=p.user(A,'Ada'),b=p.user(B,'Ben');a.created=b.created=Date.now()-72*3600e3;queue=[];return{p,a,b};};

test('math classic: tiers doors, live re-show no reroll, exact waiting',async()=>{
 const{p,a}=setup();a.wallet=7000;
 let r=await dm(p,'.math tiers');
 assert.match(r.text,/25,000/); // classic prize named
 assert.match(r.text,/1,000,000/); // impossible max incl speed
 assert.ok(doors(r).includes('.math easy'),'tier door commits');
 assert.ok(doors(r).includes('.math impossible'),'tier door commits');
 r=await dm(p,'.math banana');
 assert.match(r.text,/nothing started/i);
 assert.ok(doors(r).some(x=>x.startsWith('.math ')),'unknown tier doors');
 r=await dm(p,'.math');
 assert.match(r.text,/25,000/);assert.match(r.text,/90s/);
 const live=Object.values(p.db.math)[0];const ans=live.ans;
 r=await dm(p,'.math'); // bare while live re-shows, never rerolls
 assert.equal(Object.values(p.db.math)[0].ans,ans,'bare must not reroll');
 assert.match(r.text,/still live|already live/i);
 assert.match(r.text,/\d+s left/);assert.match(r.text,/25,000/);
 r=await dm(p,'.math hard'); // tier word while live re-shows too
 assert.equal(Object.values(p.db.math)[0].ans,ans,'tier must not reroll live round');
 assert.match(r.text,/still live|already live/i);
 r=await dm(p,'.math easy extra');
 assert.match(r.text,/nothing started/i);assert.match(r.text,/still live/i);
 assert.ok(doors(r).length,'extra doors');
});

test('ans: no-live/wrong/invalid/expired exact, win settle buttons-only',async()=>{
 const{p,a}=setup();a.wallet=1000;
 let r=await dm(p,'.ans 5');
 assert.match(r.text,/No live math/i);assert.match(r.text,/25,000/);
 assert.ok(doors(r).includes('.math'),'start door commits');
 assert.ok(doors(r).includes('.math impossible'),'tier door commits');
 await dm(p,'.math');
 const live=Object.values(p.db.math)[0];
 r=await dm(p,'.ans banana');
 assert.match(r.text,/Usage: \.ans/);assert.match(r.text,/\d+s left/);
 assert.match(r.text,/25,000/);
 r=await dm(p,'.ans '+(live.ans+1));
 assert.match(r.text,/Wrong/i);assert.match(r.text,/\d+s left/);
 assert.match(r.text,/25,000/);assert.ok(doors(r).length,'wrong doors');
 r=await dm(p,'.ans '+live.ans+' extra');
 assert.match(r.text,/not counted/i);assert.match(r.text,/\d+s left/);
 const before=a.wallet;
 r=await dm(p,'.ans '+live.ans);
 assert.match(r.text,/wins/);assert.match(r.text,/Wallet/);
 assert.ok(a.wallet>before,'prize paid');
 assert.ok(doors(r).includes('.math'),'rematch door commits');
 assert.equal(r.list,undefined,'settle buttons-only, deed narration rides');
 // expired: reveal + unclaimed + restart door, buttons-only
 await dm(p,'.math easy');
 const g=Object.values(p.db.math)[0];g.at=Date.now()-10*60e3;
 r=await dm(p,'.ans '+g.ans);
 assert.match(r.text,/Time's up|expired/i);
 assert.ok(r.text.includes(String(g.ans)),'expired answer revealed');
 assert.match(r.text,/15,000/); // prize that went unclaimed
 assert.ok(doors(r).includes('.math easy'),'restart door commits');
 assert.equal(r.list,undefined);
 // junk game shape: honest no-live, cleared
 p.db.math['']='junk';
 r=await dm(p,'.ans 5');
 assert.match(r.text,/No live math/i);
 assert.ok(doors(r).includes('.math'));
});

test('truth/dare/wyr/8ball: scene + commit doors, no flat usage',async()=>{
 const{p}=setup();
 let r=await dm(p,'.truth');
 assert.match(r.text,/Truth/);
 assert.ok(doors(r).includes('.truth'),'another-truth door commits');
 assert.ok(doors(r).includes('.dare'),'cross door commits');
 r=await dm(p,'.dare');
 assert.match(r.text,/Dare/);
 assert.ok(doors(r).includes('.dare'),'another-dare door commits');
 assert.ok(doors(r).includes('.truth'),'cross door commits');
 r=await dm(p,'.wyr');
 assert.match(r.text,/Would you rather/i);
 assert.ok(doors(r).includes('.wyr'),'another-wyr door commits');
 r=await dm(p,'.wyrvote banana');
 assert.match(r.text,/nothing counted/i);
 assert.ok(doors(r).includes('.wyr'),'fresh wyr door commits');
 r=await dm(p,'.8ball');
 assert.match(r.text,/Usage: \.8ball/);
 assert.ok(doors(r).includes('.truth'),'no-question doors commit');
 r=await dm(p,'.8ball will it rain');
 assert.match(r.text,/🎱/);
 assert.ok(doors(r).includes('.wyr'),'room-decides door commits');
});
