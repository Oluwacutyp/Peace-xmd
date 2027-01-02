import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A='2348111111111@s.whatsapp.net',B='2348333333333@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net';
const mk=()=>new Peace({rng:()=>0.99});
const say=(p,text,extra={})=>p.handle({from:A,name:'Ade',chat:A,text,mentions:[],botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean)||p.db.users?.[id];

test('novel duel/bounty doors never escrow or open against Peace',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:BOT,name:'Peace',chat:BOT});
 await say(p,'.vendettaboard');
 const u=rec(p,A), j=ensureJ(u); j.stones=1000; j.mats.herbs=50; j.energy=100;
 let r=await say(p,'.vendettaboard post @peace 500',{mentions:[BOT]});
 assert.match(r.text,/Peace itself|nothing escrowed/i,r.text);
 assert.equal(j.stones,1000); assert.equal(p.db.novelWorld.bounties.length,0);
 r=await say(p,'.antiduel challenge @peace',{mentions:[BOT]});
 assert.match(r.text,/Peace itself|nothing challenged/i,r.text);
 assert.equal(Object.keys(p.db.novelWorld.antidoteDuels||{}).length,0);
 r=await say(p,'.poisonpatent duel challenge @peace',{mentions:[BOT]});
 assert.match(r.text,/Peace itself|nothing challenged/i,r.text);
 assert.equal(Object.keys(p.db.novelWorld.poisonDuels||{}).length,0);
});

test('heir duel failed accept keeps duel and escrow, funded accept resolves',async()=>{
 const p=new Peace({rng:()=>0.5,owner:'owner@s.whatsapp.net'});
 p.db.realmLinks['g@g.us']='arena';
 const sayG=(text,extra={})=>p.handle({from:'u@s.whatsapp.net',name:'Ade',chat:'g@g.us',text,isGroup:true,mentions:[],botJid:BOT,...extra});
 const sayB=(text,extra={})=>p.handle({from:'v@s.whatsapp.net',name:'Bola',chat:'g@g.us',text,isGroup:true,mentions:[],botJid:BOT,...extra});
 const rich=(id,name)=>{const u=p.user(id,name);u.wallet=5000000;const j=ensureJ(u);
   j.energy=10015;j.stones=500;j.mats.herbs=200;const n=ensureNovel(u);n.hunger=90;return{u,j,n};};
 const a=rich('u@s.whatsapp.net','Ade'), b=rich('v@s.whatsapp.net','Bola');
 a.j.realm=10; await sayG('.ascension claim');
 a.j.realm=9;a.j.stage=9;b.j.realm=9;
 await sayG('.higherworld travel jadeheaven'); await sayG('.immortalsect join jadecourt');
 await sayB('.higherworld travel starfall'); await sayB('.immortalsect join drownedstar');
 b.j.stones=0;
 let r=await sayG('.heirduel challenge @v 100',{mentions:['v@s.whatsapp.net']});
 assert.match(r.text,/HEIR DUEL CHALLENGED/,r.text); assert.equal(a.j.stones,400);
 const id=r.text.match(/accept (\d+)/)[1];
 r=await sayB(`.heirduel accept ${id}`);
 assert.match(r.text,/Matching the stake|duel stands/i,r.text);
 assert.equal(Object.keys(p.db.novelWorld.heirDuels).length,1,'duel survives failed accept');
 assert.equal(a.j.stones,400,'escrow intact');
 b.j.stones=500;
 r=await sayB(`.heirduel accept ${id}`);
 assert.match(r.text,/HEIR DUEL/i,r.text);
 assert.equal(Object.keys(p.db.novelWorld.heirDuels).length,0);
 assert.equal(a.j.stones+b.j.stones,1000,'both stakes settled, none minted/lost');
});

test('antiduel failed accept keeps duel; real bounty still posts',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:B,name:'Bola',chat:B});
 await say(p,'.antiduel');
 const u=rec(p,A), j=ensureJ(u); j.mats.herbs=50; j.energy=100; j.stones=1000;
 let r=await say(p,'.antiduel challenge @b',{mentions:[B]});
 assert.match(r.text,/ANTIDOTE DUEL CHALLENGED/,r.text);
 r=await say(p,'.antiduel accept',{from:B,name:'Bola',chat:B});
 assert.match(r.text,/herbs|duel stands/i,r.text);
 assert.equal(Object.keys(p.db.novelWorld.antidoteDuels).length,1,'duel survives failed accept');
 r=await say(p,'.vendettaboard post @b 500',{mentions:[B]});
 assert.match(r.text,/BOUNTY POSTED/,r.text); assert.equal(j.stones,500);
});
