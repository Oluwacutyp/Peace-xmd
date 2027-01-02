import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A='2348111111111@s.whatsapp.net',B='2348333333333@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',STRANGER='2348444444444@s.whatsapp.net';
const mk=()=>new Peace({rng:()=>0.99});
const say=(p,text,extra={})=>p.handle({from:A,name:'Ade',chat:A,text,mentions:[],botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean)||p.db.users?.[id];

test('vehicle race never escrows against a non-player',async()=>{
 const p=mk(); await say(p,'.wallet');
 const u=rec(p,A); u.wallet=100000; u.cars={camry:1};
 const r=await say(p,'.vehicle race @x 5000',{mentions:[STRANGER]});
 assert.match(r.text,/no account|not.*played|nothing escrowed/i,r.text);
 assert.equal(u.wallet,100000,'no escrow taken for a non-player');
 assert.equal(rec(p,STRANGER),undefined);
});

test('arena challenge never escrows against a non-player',async()=>{
 const p=mk(); await say(p,'.wallet');
 const u=rec(p,A); u.wallet=100000;
 const r=await say(p,'.arena challenge @x 5000',{mentions:[STRANGER]});
 assert.match(r.text,/no account|not.*played|nothing escrowed/i,r.text);
 assert.equal(u.wallet,100000,'no escrow taken for a non-player');
 assert.equal(rec(p,STRANGER),undefined);
});

test('race and arena still open against a real player',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:B,name:'Bola',chat:B});
 const u=rec(p,A); u.wallet=100000; u.cars={camry:1};
 let r=await say(p,'.vehicle race @b 5000',{mentions:[B]});
 assert.match(r.text,/RACE CHALLENGE/i,r.text); assert.equal(u.wallet,95000);
 r=await say(p,'.arena challenge @b 5000',{mentions:[B]});
 assert.match(r.text,/ARENA CHALLENGE/i,r.text); assert.equal(u.wallet,90000);
});
