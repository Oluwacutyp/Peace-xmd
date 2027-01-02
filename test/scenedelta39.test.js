// Scene-delta39 dice/slots/ttt/trivia walls: exact odds/prize/
// stake, wallet landing, net, no dead doors, no silent reroll.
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

test('dice: free roll named, extra word rolls nothing, doors work',async()=>{
 const{p,a}=setup();a.wallet=5000;queue=[0.99];
 let r=await dm(p,'.dice');
 assert.match(r.text,/6/);assert.match(r.text,/free|no stake|nothing wagered/i);
 assert.ok(doors(r).includes('.dice'),'roll-again door');
 assert.equal(a.wallet,5000);
 r=await dm(p,'.dice 5');
 assert.match(r.text,/nothing (rolled|changed)/i);
 assert.ok(doors(r).includes('.dice'));
});

test('slots: odds/EV, exact missing, net + wallet, no dead spin-again',async()=>{
 const{p,a}=setup();a.wallet=5000;
 let r=await dm(p,'.slots 20000'); // short 15000, button was dead 1000-ok but odds hidden
 assert.match(r.text,/15,000/);assert.match(r.text,/50×|50x/);assert.match(r.text,/0\.89|89%/);
 assert.equal(a.wallet,5000);assert.ok(doors(r).length>0);
 assert.ok(!doors(r).includes('.slots 20000'));
 r=await dm(p,'.slots 50'); // under minimum, exact missing 50
 assert.match(r.text,/100/);assert.match(r.text,/50/);assert.equal(a.wallet,5000);
 a.wallet=50;
 r=await dm(p,'.slots'); // bare under minimum: exact missing, earn door
 assert.match(r.text,/50/);assert.ok(doors(r).length>0);
 assert.ok(!doors(r).some(x=>/^\.slots /.test(x)),'no dead spin door');
 a.wallet=10000;queue=[0.99,0.99,0.99]; // triple 7 = 50x
 r=await dm(p,'.slots 1000');
 assert.match(r.text,/50,000/);assert.match(r.text,/\+₦49,000|profit ₦49,000/i);
 assert.match(r.text,/59,000/);assert.equal(a.wallet,59000);
 a.wallet=1000;queue=[0,0.2,0.4]; // cherry lemon diamond lose, all-in
 r=await dm(p,'.slots 1000');
 assert.match(r.text,/-₦1,000|lost ₦1,000/i);assert.equal(a.wallet,0);
 assert.ok(!doors(r).includes('.slots 1000'),'spin-again dead at wallet 0');
 assert.ok(doors(r).length>0,'earn door instead');
});

test('ttt solo + PvP: prize/stake/pot, wallet landing, working doors',async()=>{
 const{p,a,b}=setup();a.wallet=20000;b.wallet=20000;queue=[0];
 let r=await dm(p,'.ttt');
 assert.match(r.text,/10,000/); // solo win prize named at start
 assert.ok(doors(r).some(x=>/^\.ttt [1-9]$/.test(x)),'move rows select-and-apply');
 r=await dm(p,'.ttt 1'); // X corner, Devon rng0 -> cell2
 assert.match(r.text,/free|left/i);assert.ok(doors(r).length>0);
 // PvP wager
 const p2=setup();p2.a.wallet=20000;p2.b.wallet=3000;
 r=await dm(p2.p,'.ttt @b 5000',A,[B]);
 assert.match(r.text,/10,000/); // pot named
 assert.match(r.text,/15,000|20,000/); // wallet after escrow / now
 r=await dm(p2.p,'.ttt accept',B); // Ben short 2000
 assert.match(r.text,/2,000/);assert.equal(p2.a.wallet,20000);assert.equal(p2.b.wallet,3000);
 const p3=setup();p3.a.wallet=20000;p3.b.wallet=20000;
 await dm(p3.p,'.ttt @b 5000',A,[B]);
 r=await dm(p3.p,'.ttt accept',B);
 assert.match(r.text,/10,000/);assert.match(r.text,/15,000/); // pot + wallet left
 assert.ok(doors(r).some(x=>/^\.ttt [1-9]$/.test(x)));
 await dm(p3.p,'.ttt 1',A);await dm(p3.p,'.ttt 4',B);
 await dm(p3.p,'.ttt 2',A);await dm(p3.p,'.ttt 5',B);
 r=await dm(p3.p,'.ttt 3',A); // X wins top row
 assert.match(r.text,/25,000/);assert.match(r.text,/\+₦5,000|profit ₦5,000/i);
 assert.equal(p3.a.wallet,25000);assert.equal(p3.b.wallet,15000);
 assert.ok(doors(r).length>0);
 r=await dm(p3.p,'.ttt @b 99999',A,[B]); // exceeds wallet exact missing
 assert.match(r.text,/74,999/);assert.equal(p3.a.wallet,25000);
});

test('trivia: prize named, bare re-shows live question, streak + doors',async()=>{
 const{p,a}=setup();a.wallet=10000;
 let r=await dm(p,'.trivia');
 assert.match(r.text,/20,000/); // prize named before answering
 const q=p.db.games['']?.trivia||Object.values(p.db.games)[0]?.trivia;
 assert.ok(q,'question live');
 const qtext=q.q;
 r=await dm(p,'.trivia'); // bare must NOT reroll
 const q2=Object.values(p.db.games)[0]?.trivia;
 assert.equal(q2.q,qtext,'same question, no silent reroll');
 assert.match(r.text,/already live|still live/i);
 r=await dm(p,'.trivia z'); // unknown keeps question + choices
 assert.match(r.text,/still live/i);
 assert.ok((r.choices||[]).length===4||doors(r).length>0);
 const ans='abcd'[q.a];
 r=await dm(p,'.trivia '+ans);
 assert.match(r.text,/20,000/);assert.match(r.text,/30,000/);
 assert.match(r.text,/streak/i);assert.equal(a.wallet,30000);
 assert.ok(doors(r).includes('.trivia'),'next question door');
 r=await dm(p,'.trivia');
 const q3=Object.values(p.db.games)[0]?.trivia;
 const wrong='abcd'[(q3.a+1)%4];
 r=await dm(p,'.trivia '+wrong);
 assert.match(r.text,/streak/i);assert.equal(a.wallet,30000);
 assert.ok(doors(r).includes('.trivia'));
});
