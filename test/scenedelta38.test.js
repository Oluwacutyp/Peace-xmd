// Scene-delta38 arcade walls: hub/mines/wheel/blackjack exact
// odds, wallet landing, net, no dead fixed-bet doors.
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
const setup=()=>{const p=make(),a=p.user(A,'Ada');a.created=Date.now()-72*3600e3;const j=ensureJ(a);j.energy=100;queue=[];return{p,a,j};};

test('arcade hub + bet walls: wallet, odds, exact missing, no dead 10000 doors',async()=>{
 const{p,a}=setup();a.wallet=5000;
 let r=await dm(p,'.arcade');
 assert.match(r.text,/5,000/);assert.match(r.text,/100/); // wallet + min bet
 assert.match(r.text,/0\.94|94%/); // wheel EV named
 assert.match(r.text,/2\.5/); // blackjack natural payout
 assert.ok(!ids(r).includes('.mines 10000')&&!rows(r).includes('.mines 10000'),'no dead fixed bet');
 assert.ok(rows(r).includes('.mines 5000'),'affordable bet row select-and-apply');
 r=await dm(p,'.wheel');
 assert.match(r.text,/100/);assert.match(r.text,/5,000/);
 assert.ok(rows(r).length>0);assert.ok(!rows(r).includes('.wheel 10000'));
 r=await dm(p,'.wheel 20000'); // short by 15000
 assert.match(r.text,/15,000/);assert.equal(a.wallet,5000);
 assert.ok(rows(r).length>0);
 r=await dm(p,'.blackjack 50'); // under minimum
 assert.match(r.text,/100/);assert.match(r.text,/50/);assert.equal(a.wallet,5000);
 a.wallet=50;
 r=await dm(p,'.arcade');
 assert.ok(!rows(r).some(x=>/^\.(mines|wheel|blackjack) /.test(x)),'no bet door under minimum wallet');
 assert.ok(rows(r).length>0,'earn door instead');
 r=await dm(p,'.mines pick 3'); // no live game
 assert.match(r.text,/no live|No live/i);assert.ok(rows(r).length>0);
 r=await dm(p,'.hit');
 assert.match(r.text,/no blackjack|No blackjack/i);assert.ok(rows(r).length>0);
});

test('mines lifecycle: risk, cashout value, profit, boom wallet landing',async()=>{
 const{p,a}=setup();a.wallet=30000;queue=[]; // bombs 2,3,4 at rng 0
 let r=await dm(p,'.mines 10000 3');
 assert.match(r.text,/20,000/); // wallet left
 assert.match(r.text,/12%/); // 3/25 first-pick bomb risk
 assert.match(r.text,/10,000/); // cash out now = bet back
 assert.ok(rows(r).includes('.mines cashout'));
 r=await dm(p,'.mines 5000'); // already live, nothing bet
 assert.match(r.text,/already live/i);assert.equal(a.wallet,20000);
 assert.ok(rows(r).includes('.mines cashout'));
 r=await dm(p,'.mines pick 1'); // safe, mult 1.02
 assert.match(r.text,/10,200/);assert.match(r.text,/200/); // cashout + profit
 assert.match(r.text,/12\.5%|3 of 24|3\/24/); // next bomb risk
 assert.ok(rows(r).includes('.mines cashout'));
 r=await dm(p,'.mines pick 1'); // already picked, game survives
 assert.match(r.text,/already|fresh/i);assert.ok(rows(r).includes('.mines cashout'));
 r=await dm(p,'.mines cashout');
 assert.match(r.text,/10,200/);assert.match(r.text,/\+₦200|profit ₦200/i);
 assert.match(r.text,/30,200/);assert.equal(a.wallet,30200);
 assert.ok(!rows(r).includes('.mines cashout'),'no dead cashout');
 queue=[];
 r=await dm(p,'.mines 10000 3');
 r=await dm(p,'.mines pick 2'); // boom
 assert.match(r.text,/BOOM/);assert.match(r.text,/20,200/); // wallet landing
 assert.equal(a.wallet,20200);
 assert.ok(rows(r).length>0);
});

test('wheel odds + result net/wallet landing, no dead respin',async()=>{
 const{p,a}=setup();a.wallet=20000;
 queue=[0.99]; // jackpot slice 5x
 let r=await dm(p,'.wheel 10000');
 assert.match(r.text,/JACKPOT/);assert.match(r.text,/50,000/);
 assert.match(r.text,/\+₦40,000|profit ₦40,000/i);assert.match(r.text,/60,000/);
 assert.equal(a.wallet,60000);
 queue=[0]; // bust
 r=await dm(p,'.wheel 10000');
 assert.match(r.text,/Bust/);assert.match(r.text,/-₦10,000|lost ₦10,000/i);
 assert.match(r.text,/50,000/);assert.equal(a.wallet,50000);
 r=await dm(p,'.wheel boguszz');
 assert.match(r.text,/boguszz/);assert.match(r.text,/0\.94|94%|2 of 8|2\/8/);
 assert.equal(a.wallet,50000);assert.ok(rows(r).length>0);
});

test('blackjack payouts, hand distance, bust/stand wallet landing',async()=>{
 const{p,a}=setup();a.wallet=30000;
 queue=[0,0.99,0.32,0.4]; // A K natural
 let r=await dm(p,'.blackjack 10000');
 assert.match(r.text,/BLACKJACK/);assert.match(r.text,/25,000/);
 assert.match(r.text,/\+₦15,000|profit ₦15,000/i);assert.match(r.text,/45,000/);
 assert.equal(a.wallet,45000);
 queue=[0.7,0.4,0.62,0.32]; // 10,6=16 vs dealer 9
 r=await dm(p,'.blackjack 10000');
 assert.match(r.text,/16/);assert.match(r.text,/5 (to|from) 21|5 short/i);
 assert.ok(rows(r).includes('.hit')&&rows(r).includes('.stand'));
 r=await dm(p,'.blackjack 5000'); // already live
 assert.match(r.text,/already live/i);assert.equal(a.wallet,35000);
 assert.ok(rows(r).includes('.hit'));
 queue=[0.99]; // hit K -> 26 bust
 r=await dm(p,'.hit');
 assert.match(r.text,/bust/i);assert.match(r.text,/35,000/); // wallet landing
 assert.equal(a.wallet,35000);assert.ok(rows(r).length>0);
 queue=[0.7,0.62,0.7,0.4]; // 19 vs dealer 16
 r=await dm(p,'.blackjack 10000');
 queue=[0.99]; // dealer draws K, busts
 r=await dm(p,'.stand');
 assert.match(r.text,/20,000/);assert.match(r.text,/\+₦10,000|profit ₦10,000/i);
 assert.match(r.text,/45,000/);assert.equal(a.wallet,45000);
 r=await dm(p,'.stand'); // no live game
 assert.match(r.text,/no blackjack|No blackjack/i);assert.ok(rows(r).length>0);
});
