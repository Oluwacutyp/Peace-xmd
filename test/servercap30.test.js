import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',OTHER='2348333333333@s.whatsapp.net',
 STRANGER='2348444444444@s.whatsapp.net',GROUP='g@g.us';
const mk=()=>new Peace({rng:()=>0.99,owner:OWNER});
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean)
 || p.db.users?.[id];

test('legacy race/arena rows never seed or pay a non-player challenger',async()=>{
 const p=mk(); await say(p,'.wallet');
 const u=rec(p,SELF); u.wallet=500000; u.bank=0;
 const now=Date.now();
 p.db.vehicleRaces={r1:{id:'r1',from:STRANGER,to:SELF,wager:50000,state:'open',at:now,expiresAt:now+1800e3}};
 p.db.arenaChallenges={a1:{id:'a1',from:BOT,to:SELF,wager:40000,state:'open',at:now,expiresAt:now+3600e3}};
 const w0=u.wallet;
 const race=await say(p,'.vehicle accept');
 assert.match(race.text,/no open|expired|nothing/i,race.text);
 const arena=await say(p,'.arena accept');
 assert.match(arena.text,/no open|expired|nothing/i,arena.text);
 assert.equal(u.wallet,w0,'no matching wager taken for a non-player row');
 assert.equal(rec(p,STRANGER),undefined,'stranger challenger never seeded');
 assert.equal(rec(p,BOT),undefined,'Peace challenger never seeded');
 // expired legacy row refunds nobody into existence either
 p.db.vehicleRaces={r2:{id:'r2',from:STRANGER,to:SELF,wager:50000,state:'open',at:now-7200e3,expiresAt:now-3600e3}};
 await say(p,'.vehicle accept');
 assert.equal(rec(p,STRANGER),undefined,'expiry refund never seeds');
});

test('legacy orders/auction rows never seed or pay a non-player',async()=>{
 const p=mk(); await say(p,'.wallet');
 const u=rec(p,SELF); u.wallet=500000;
 p.db.workOrders=[{id:7,side:'sell',good:'ore',qty:2,price:10000,by:STRANGER,name:'Ghost',at:Date.now()},
  {id:8,side:'buy',good:'ore',qty:2,price:10000,by:BOT,name:'Peace',at:Date.now()}];
 const w0=u.wallet;
 const fill=await say(p,'.orders fill 7');
 assert.match(fill.text,/no such|nothing|no account/i,fill.text);
 const fill2=await say(p,'.orders fill 8');
 assert.match(fill2.text,/no such|nothing|no account/i,fill2.text);
 assert.equal(u.wallet,w0,'no fill paid a non-player poster');
 assert.equal(rec(p,STRANGER),undefined,'order poster never seeded');
 assert.equal(rec(p,BOT),undefined,'Peace poster never seeded');
 // auction: real consign, legacy bidder injected
 u.jianghu??={}; u.jianghu.cores=50;
 const cons=await say(p,'.auctionhouse consign cores 10 100000');
 assert.match(cons.text,/consigned/i,cons.text);
 const lot=p.db.novelWorld.lots.at(-1);
 lot.bidder=STRANGER; lot.bidderName='Ghost'; lot.price=120000;
 const w1=u.wallet;
 const close=await say(p,`.auctionhouse close ${lot.id}`);
 assert.doesNotMatch(close.text,/\*SOLD\*/,close.text);
 assert.equal(u.wallet,w1,'no sale net minted off a non-player bidder');
 assert.equal(rec(p,STRANGER),undefined,'auction bidder never seeded');
});

test('real players still settle escrow, orders and auction',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 const u=rec(p,SELF),o=rec(p,OTHER); u.wallet=500000; o.wallet=500000;
 const now=Date.now();
 p.db.arenaChallenges={a1:{id:'a1',from:OTHER,to:SELF,wager:10000,state:'open',at:now,expiresAt:now+3600e3}};
 const arena=await say(p,'.arena accept');
 assert.match(arena.text,/settled|wins/i,arena.text);
 p.db.workOrders=[{id:3,side:'sell',good:'ore',qty:1,price:5000,by:OTHER,name:'Ola',at:now}];
 const ow=o.wallet;
 const fill=await say(p,'.orders fill 3');
 assert.match(fill.text,/FILLED/i,fill.text);
 assert.equal(o.wallet,ow+5000,'real poster paid');
});
