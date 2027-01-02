// Scene-delta41 maths/connect4/hotpotato/wordle/riddle/
// emojiguess walls: exact prize/stake/shortfall/distance,
// commit doors, no dead doors, no silent reroll.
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

test('maths: tier doors, exact prize range, live re-show no reroll',async()=>{
 const{p,a}=setup();a.wallet=7000;
 let r=await dm(p,'.maths tiers');
 assert.match(r.text,/20,000/); // easy max incl speed
 assert.match(r.text,/1,000,000/); // impossible max incl speed
 assert.ok(doors(r).includes('.maths easy'),'tier door commits');
 assert.ok(doors(r).includes('.maths impossible'),'tier door commits');
 r=await dm(p,'.maths banana');
 assert.match(r.text,/Usage: \.maths/);assert.match(r.text,/nothing started/i);
 assert.ok(doors(r).some(x=>x.startsWith('.maths ')),'unknown tier doors');
 r=await dm(p,'.maths easy');
 assert.match(r.text,/MATH CHALLENGE/);assert.match(r.text,/15,000/);
 const live=Object.values(p.db.math)[0];const prompt=live.prompt;
 r=await dm(p,'.maths'); // bare while live re-shows, never rerolls
 assert.equal(Object.values(p.db.math)[0].prompt,prompt,'bare must not reroll');
 assert.match(r.text,/still live|already live/i);
 assert.match(r.text,/\d+s left/);assert.match(r.text,/15,000|20,000/);
 r=await dm(p,'.maths hard'); // tier word while live re-shows too
 assert.equal(Object.values(p.db.math)[0].prompt,prompt,'tier must not reroll live round');
 assert.match(r.text,/still live|already live/i);
 live.at=Date.now()-10*60e3; // expired: reveal + fresh round
 r=await dm(p,'.maths easy');
 assert.match(r.text,/Time's up|expired/i);
 assert.ok(r.text.includes(String(live.ans)),'expired answer revealed');
 assert.match(r.text,/MATH CHALLENGE/);
});

test('wordle: prize ladder, opener doors, bare re-show, settle doors',async()=>{
 const{p,a}=setup();a.wallet=1000;
 let r=await dm(p,'.wordle');
 assert.match(r.text,/30,000/);assert.match(r.text,/10,000/); // ladder ends
 assert.ok(doors(r).some(x=>/^\.wordle [a-z]{5}$/.test(x)),'opener guess doors commit');
 const word=p.db.games[''].wordle.word;
 r=await dm(p,'.wordle'); // bare re-shows board, no reroll
 assert.equal(p.db.games[''].wordle.word,word);
 assert.match(r.text,/6 tries|tries left/i);assert.match(r.text,/30,000/);
 r=await dm(p,'.wordle abc'); // invalid length: exact state
 assert.match(r.text,/5-letter|5 letters/i);assert.match(r.text,/30,000/);
 const wrong=['crane','slate','audio','raise','stare','least'].find(w=>w!==word);
 r=await dm(p,'.wordle '+wrong);
 assert.match(r.text,/26,000/); // prize if next guess lands
 assert.match(r.text,/5 tries left|tries left: 5/i);
 r=await dm(p,'.wordle '+word);
 assert.match(r.text,/in 2 — \+₦26,000! Wallet ₦27,000/);
 assert.ok(doors(r).includes('.wordle new'),'settle door commits');
 assert.equal(r.list,undefined,'settle buttons-only, deed narration rides');
 // loss: six wrong, word + unclaimed prize + doors
 await dm(p,'.wordle new');
 const w2=p.db.games[''].wordle.word;
 const pool=['crane','slate','audio','raise','stare','least','arise'].filter(w=>w!==w2);
 for(let i=0;i<6;i++) r=await dm(p,'.wordle '+pool[i]);
 assert.match(r.text,/Out of tries/);assert.ok(r.text.includes(w2.toUpperCase()));
 assert.match(r.text,/10,000/); // prize that went unclaimed
 assert.ok(doors(r).includes('.wordle new'));
 assert.equal(r.list,undefined);
});

test('riddle/emojiguess: exact prize floor/max, hint/wrong doors, settle',async()=>{
 const{p,a}=setup();a.wallet=2000;
 let r=await dm(p,'.riddle');
 assert.match(r.text,/25,000/);assert.match(r.text,/10,000/); // max/floor
 assert.ok(doors(r).includes('.riddle hint'),'hint door commits');
 assert.ok(doors(r).includes('.riddle new'),'reroll door commits');
 const ans=p.db.games[''].riddle.a[0];
 r=await dm(p,'.riddle'); // bare live re-show
 assert.equal(p.db.games[''].riddle.a[0],ans,'bare must not reroll');
 assert.match(r.text,/\d+s left/);assert.match(r.text,/25,000|24,|23,/);
 assert.ok(doors(r).includes('.riddle hint'));
 r=await dm(p,'.riddle hint');
 assert.match(r.text,/Hint:/);assert.match(r.text,/free|no cost/i);
 assert.match(r.text,/\d+s left/);
 r=await dm(p,'.riddle banana');
 assert.match(r.text,/Not it/);assert.match(r.text,/\d+s left/);
 assert.ok(doors(r).includes('.riddle hint'),'wrong keeps hint door');
 r=await dm(p,'.riddle '+ans);
 assert.match(r.text,/🎉 Correct!/);assert.ok(a.wallet>2000);
 assert.ok(doors(r).includes('.riddle'),'settle door commits');
 assert.equal(r.list,undefined,'settle buttons-only');
 r=await dm(p,'.emojiguess');
 assert.match(r.text,/25,000/);assert.match(r.text,/10,000/);
 assert.ok(doors(r).includes('.emojiguess hint'));
 // expired riddle reveals + start door
 await dm(p,'.riddle');
 const old=p.db.games[''].riddle;old.at=Date.now()-120e3;
 r=await dm(p,'.riddle banana');
 assert.match(r.text,/Time's up/);assert.ok(r.text.includes(old.a[0]));
 assert.ok(doors(r).includes('.riddle'),'expired start door');
});

test('connect4: exact shortfall, pot/profit, column + settle doors',async()=>{
 const{p,a,b}=setup();a.wallet=3000;b.wallet=20000;
 let r=await dm(p,'.connect4 @b 5000',A,[B]); // short 2000
 assert.match(r.text,/2,000/);assert.match(r.text,/short/i);
 assert.equal(p.db.games[''].c4,undefined,'no challenge on shortfall');
 assert.ok(doors(r).includes('.connect4 @b 3000'),'all-in door commits');
 a.wallet=20000;
 r=await dm(p,'.connect4 @b 5000',A,[B]);
 assert.match(r.text,/10,000/); // pot
 assert.match(r.text,/15,000/); // wallet left after escrow on accept
 assert.ok(doors(r).includes('.connect4 accept'),'accept door commits');
 assert.ok(doors(r).includes('.connect4 decline'),'decline door commits');
 r=await dm(p,'.connect4 decline',B);
 assert.match(r.text,/declined/i);assert.match(r.text,/no escrow|nothing moved/i);
 assert.ok(doors(r).length>0,'decline doors');
 // cover-fail names who is short and by how much
 await dm(p,'.connect4 @b 5000',A,[B]);b.wallet=1000;
 r=await dm(p,'.connect4 accept',B);
 assert.match(r.text,/4,000/);assert.match(r.text,/short|cover/i);
 assert.equal(a.wallet,20000);assert.equal(b.wallet,1000);
 // live board: column doors, win pot/profit/wallet
 b.wallet=20000;
 await dm(p,'.connect4 @b 5000',A,[B]);
 r=await dm(p,'.connect4 accept',B);
 assert.match(r.text,/10,000/);
 assert.ok(doors(r).includes('.connect4 4'),'column door commits');
 for(const[f,c]of[[A,1],[B,2],[A,1],[B,2],[A,1],[B,2]]) r=await dm(p,'.connect4 '+c,f);
 assert.ok(doors(r).includes('.connect4 1'),'open column door');
 r=await dm(p,'.connect4 1',A);
 assert.match(r.text,/CONNECT FOUR!/);assert.match(r.text,/10,000/);
 assert.match(r.text,/25,000/); // winner wallet landing
 assert.match(r.text,/\+₦5,000|profit/i);
 assert.equal(a.wallet,25000);assert.equal(b.wallet,15000);
 assert.equal(r.list,undefined,'settle buttons-only');
});

test('hotpotato: lobby doors honest, pass doors, boom settle',async()=>{
 const{p,a,b}=setup();a.wallet=1000;b.wallet=1000;
 let r=await dm(p,'.hotpotato');
 assert.match(r.text,/5,000/); // survivor prize named
 assert.ok(doors(r).includes('.hotpotato join'),'join door commits');
 r=await dm(p,'.hotpotato join');
 assert.match(r.text,/1 player/);assert.match(r.text,/1 more|need/i);
 assert.ok(!doors(r).includes('.hotpotato start'),'no dead start door at 1 player');
 r=await dm(p,'.hotpotato join',B);
 assert.ok(doors(r).includes('.hotpotato start'),'start door at 2 players');
 queue=[0,0]; // holder = first player (Ada)
 r=await dm(p,'.hotpotato start');
 assert.match(r.text,/HOT POTATO LIVE/);assert.match(r.text,/5,000/);
 assert.ok(doors(r).some(x=>x.startsWith('.hotpotato pass @')),'pass door commits');
 r=await dm(p,'.hotpotato pass'); // no target: players + pass doors
 assert.match(r.text,/player/i);
 assert.ok(doors(r).some(x=>x.startsWith('.hotpotato pass @')));
 r=await dm(p,'.hotpotato pass @b',A,[B]);
 assert.match(r.text,/Passed to/);
 r=await dm(p,'.hotpotato status');
 assert.match(r.text,/5,000/);assert.match(r.text,/@b/);
 r=await dm(p,'.hotpotato join'); // already live wall names holder
 assert.match(r.text,/already live/i);assert.match(r.text,/@b/);
 p.db.games[''].hotpotato.expiresAt=Date.now()-1;
 r=await dm(p,'.hotpotato status');
 assert.match(r.text,/BOOM!/);assert.match(r.text,/Survivors \+₦5,000 each/);
 assert.equal(a.wallet,6000);assert.equal(b.wallet,1000);
 assert.ok(doors(r).includes('.hotpotato join'),'boom settle door');
 assert.equal(r.list,undefined,'settle buttons-only');
});
