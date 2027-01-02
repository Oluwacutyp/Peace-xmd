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
const games=p=>p.db.games[GROUP];

test('PvP challenges never lock escrow against a stranger',async()=>{
 const p=mk(); await say(p,'.wallet'); const u=rec(p,SELF); const w0=u.wallet;
 for(const text of ['.rps @s rock 5000','.ttt @s 5000','.connect4 @s 5000']){
   const out=await say(p,text,{mentions:[STRANGER]});
   assert.match(out.text,/no account|never played|nothing/i,text+': '+out.text);
 }
 assert.equal(u.wallet,w0,'no escrow locked for a non-player');
 assert.equal(rec(p,STRANGER),undefined,'stranger never seeded');
 const g=games(p);
 assert.ok(!g?.rpsPvp && !g?.tttPvp && !g?.c4,'no dead challenge standing');
});

test('legacy PvP rows never seed or pay Peace or a stranger',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 const u=rec(p,SELF); const w0=u.wallet;
 await say(p,'.guess'); const g=games(p);
 // valid-shaped persisted rows naming a non-player (pass load cleaner)
 g.rpsPvp={from:BOT,to:SELF,choice:'rock',bet:9000,at:Date.now()};
 const d=await say(p,'.rps decline');
 assert.match(d.text,/declined|void|nothing/i,d.text);
 assert.equal(rec(p,BOT),undefined,'Peace never seeded or refunded');
 g.tttPvp={x:SELF,o:STRANGER,bet:9000,board:Array(9).fill(''),turn:SELF,state:'live'};
 const r=await say(p,'.ttt resign');
 assert.match(r.text,/resign|void|nothing/i,r.text);
 assert.equal(rec(p,STRANGER),undefined,'stranger never seeded or paid the pot');
 assert.equal(u.wallet,w0,'nothing minted or lost');
 g.c4={red:SELF,yellow:BOT,bet:9000,state:'live',
   board:Array.from({length:6},()=>Array(7).fill('')),turn:SELF};
 const cr=await say(p,'.connect4 resign');
 assert.match(cr.text,/resign|void|nothing/i,cr.text);
 assert.equal(rec(p,BOT),undefined,'Peace never seeded or paid the c4 pot');
 assert.equal(u.wallet,w0);
});

test('played PvP doors kept',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 const u=rec(p,SELF); const w0=u.wallet;
 const ch=await say(p,'.rps @o rock 1000',{mentions:[OTHER]});
 assert.match(ch.text,/challenge/i,ch.text);
 assert.equal(u.wallet,w0-1000,'escrow locked');
 const d=await say(p,'.rps decline',{from:OTHER,name:'Ola'});
 assert.match(d.text,/declined/i,d.text);
 assert.equal(u.wallet,w0,'escrow refunded');
 const t=await say(p,'.ttt @o 1000',{mentions:[OTHER]});
 assert.match(t.text,/challenge/i,t.text);
 const ta=await say(p,'.ttt accept',{from:OTHER,name:'Ola'});
 assert.match(ta.text,/LIVE/i,ta.text);
});
