// Scene-delta40 rps/guess/hangman/scramble walls: exact prize/
// stake/pot, wallet landing, no dead doors, no silent reroll.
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

test('rps: bare doors, exact shortfall, pot/profit/wallet, settle doors',async()=>{
 const{p,a,b}=setup();a.wallet=3000;b.wallet=20000;
 let r=await dm(p,'.rps');
 assert.match(r.text,/free|no stake/i);
 assert.deepEqual(ids(r).slice(0,3),['.rps rock','.rps paper','.rps scissors']);
 r=await dm(p,'.rps @b rock 5000',A,[B]); // short 2000
 assert.match(r.text,/2,000/);assert.match(r.text,/short/i);
 assert.equal(a.wallet,3000);assert.ok(doors(r).length>0);
 assert.ok(!doors(r).includes('.rps @b rock 5000'),'no dead challenge door');
 a.wallet=20000;
 r=await dm(p,'.rps @b rock 5000',A,[B]);
 assert.match(r.text,/10,000/); // pot
 assert.match(r.text,/15,000/); // wallet left after escrow
 assert.ok(doors(r).includes('.rps paper')||doors(r).includes('.rps decline'),'answer doors commit');
 assert.equal(a.wallet,15000);
 b.wallet=1000; // cannot cover: exact shortfall 4000
 r=await dm(p,'.rps paper',B);
 assert.match(r.text,/4,000/);assert.match(r.text,/short|cover/i);
 assert.equal(a.wallet,20000,'escrow refunded');assert.equal(b.wallet,1000);
 // settle win: paper beats rock
 a.wallet=20000;b.wallet=20000;
 await dm(p,'.rps @b rock 5000',A,[B]);
 r=await dm(p,'.rps paper',B);
 assert.match(r.text,/wins/);assert.match(r.text,/10,000/);
 assert.match(r.text,/25,000/); // winner wallet landing
 assert.match(r.text,/\+₦5,000|profit/i);
 assert.equal(b.wallet,25000);assert.equal(a.wallet,15000);
 assert.ok(doors(r).length>0,'settle doors');
 // solo free named + doors
 queue=[0]; // Devon rock, paper wins
 r=await dm(p,'.rps paper');
 assert.match(r.text,/Devon: rock/);assert.match(r.text,/free|no stake|wallet/i);
 assert.ok(doors(r).includes('.rps rock'));
});

test('guess: prize named, midpoint doors, remaining count, win doors',async()=>{
 const{p,a}=setup();a.wallet=7000;queue=[0.41]; // number 42
 let r=await dm(p,'.guess');
 assert.match(r.text,/5,000/); // prize named at start
 assert.ok(doors(r).some(x=>/^\.guess \d+$/.test(x)),'guess doors commit');
 r=await dm(p,'.guess 50');
 assert.match(r.text,/Lower/);assert.match(r.text,/49/); // numbers left in range
 assert.match(r.text,/5,000/);
 assert.ok(doors(r).some(x=>/^\.guess \d+$/.test(x)));
 r=await dm(p,'.guess abc');
 assert.match(r.text,/Usage: \.guess/);assert.ok(doors(r).length>0);
 r=await dm(p,'.guess 42');
 assert.match(r.text,/Correct in 2/);assert.match(r.text,/12,000/);
 assert.equal(a.wallet,12000);assert.ok(doors(r).includes('.guess'));
 r=await dm(p,'.guess quit');
 assert.match(r.text,/No guess game/);assert.ok(doors(r).includes('.guess'));
});

test('hangman: prize named, bare re-shows board, letter doors, win wallet',async()=>{
 const{p,a}=setup();a.wallet=1000;
 let r=await dm(p,'.hangman');
 assert.match(r.text,/15,000/); // prize named
 assert.match(r.text,/6/); // wrong budget
 assert.ok(doors(r).some(x=>/^\.hangman [a-z]$/.test(x)),'letter doors commit');
 const word=p.db.games[''].hang.word;
 r=await dm(p,'.hangman'); // bare re-shows, no reroll
 assert.equal(p.db.games[''].hang.word,word,'bare must not reroll');
 assert.match(r.text,/Hangman|wrong/i);assert.ok(doors(r).length>0);
 const wrong='abcdefghijklmnopqrstuvwxyz'.split('').find(c=>!word.includes(c));
 r=await dm(p,`.hangman ${wrong}`);
 assert.match(r.text,/wrong 1\/6/);assert.match(r.text,/15,000|5 (wrong|misses|left)/i);
 assert.ok(!doors(r).includes(`.hangman ${wrong}`),'tried letter not a door');
 for(const c of [...new Set(word)]) r=await dm(p,`.hangman ${c}`);
 assert.match(r.text,/win \+₦15,000/);assert.match(r.text,/16,000/);
 assert.equal(a.wallet,16000);assert.ok(doors(r).includes('.hangman'));
});

test('scramble: bare re-shows live round, tier doors, streak + settle doors',async()=>{
 const{p,a}=setup();a.wallet=2000;
 let r=await dm(p,'.scramble banana');
 assert.match(r.text,/Unknown tier/);assert.ok(doors(r).includes('.scramble easy'));
 r=await dm(p,'.scramble easy');
 assert.match(r.text,/Unscramble/);assert.match(r.text,/5,000/);assert.match(r.text,/15,000/);
 const live={...p.db.games[''].scramble};
 r=await dm(p,'.scramble'); // bare re-shows, was silent reroll
 assert.equal(p.db.games[''].scramble.word,live.word,'bare must not reroll');
 assert.ok(r.text.includes(live.mixed),'same mixed word shown');
 assert.match(r.text,/left|still live/i);
 r=await dm(p,'.scramble zzzzz');
 assert.match(r.text,/Not it/);assert.match(r.text,/left/);
 assert.ok(r.text.includes(live.mixed));
 r=await dm(p,`.scramble ${live.word}`);
 assert.match(r.text,/Correct/);assert.match(r.text,/streak|🔥/i);
 assert.ok(a.wallet>2000);assert.ok(doors(r).some(x=>x.startsWith('.scramble')),'next-round door');
});
