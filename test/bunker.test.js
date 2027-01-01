import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0.9,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const say=(p,text,extra={})=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'g1@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,...extra});

test('allied bunker: host pulls ally, slots/defenses, exit, eject, expiry', async()=>{
 const p=make();
 await say(p,'.gang create Night Owls');
 await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'});
 let r=await say(p,'.bunker'); assert.match(r.text,/BUNKER/i); assert.match(r.text,/Blast Defen[cs]es/i); assert.match(r.text,/Guest Slot/i); assert.ok(r.buttons.length>=2);
 r=await say(p,'.bunker @c',{mentions:['c@s.whatsapp.net']});
 assert.match(r.text,/ALLIED BUNKER SHIELD ACTIVATED/i); assert.match(r.text,/Chidi/);
 assert.match(r.text,/Host Bunker:/i); assert.match(r.text,/Guest Slot: 1\/1/i); assert.match(r.text,/\.exit bunker/);
 assert.ok(r.buttons.some(b=>JSON.stringify(b).includes('.exit bunker')));
 // second guest refused: tier-1 fortress = 1 guest slot
 r=await say(p,'.bunker @d',{mentions:['d@s.whatsapp.net']}); assert.match(r.text,/full|slot/i);
 // guest cannot be pulled elsewhere / host self-pull refused
 r=await say(p,'.bunker @a',{mentions:['a@s.whatsapp.net']}); assert.match(r.text,/yourself|already/i);
 // guest exits with screenshot command
 r=await say(p,'.exit bunker',{from:'c@s.whatsapp.net',name:'Chidi'}); assert.match(r.text,/left|exit/i);
 r=await say(p,'.exit bunker',{from:'c@s.whatsapp.net',name:'Chidi'}); assert.match(r.text,/not.*bunker|no bunker/i);
 // pull again, host ejects
 await say(p,'.bunker @c',{mentions:['c@s.whatsapp.net']});
 r=await say(p,'.bunker eject @c',{mentions:['c@s.whatsapp.net']}); assert.match(r.text,/eject|blast doors/i);
 // operative (non-officer) cannot host-pull
 await say(p,'.gang join night-owls',{from:'b@s.whatsapp.net',name:'Bola'});
 r=await say(p,'.bunker @c',{from:'b@s.whatsapp.net',name:'Bola',mentions:['c@s.whatsapp.net']}); assert.match(r.text,/Lieutenant|rank/i);
 // fortress tier raises slots + blast defenses
 p.db.gangs['night-owls'].fortressTier=25; p.db.gangs['night-owls'].treasury=5000000;
 r=await say(p,'.bunker repair'); assert.match(r.text,/5\/5/);
 r=await say(p,'.bunker'); assert.match(r.text,/Guest Slot: 0\/3/i); assert.match(r.text,/\(5\/5 Blast Defenses\)/i);
});

test('bunker raid protection: blast charge absorbs, loot cut, repair restores', async()=>{
 const p=make();
 await say(p,'.gang create Night Owls'); // host a
 await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'}); // guest c (leader)
 await say(p,'.gang create Red Wolves',{from:'e@s.whatsapp.net',name:'Efe'}); // raider e
 p.db.gangs['day-hawks'].treasury=10000000; p.db.gangs['day-hawks'].vaultDiamonds=10000;
 p.db.gangs['red-wolves'].armory=5000; p.db.gangs['red-wolves'].treasury=1000000;
 await say(p,'.bunker @c',{mentions:['c@s.whatsapp.net']});
 const before=p.db.gangs['day-hawks'].treasury;
 let r=await say(p,'.clan raid day-hawks',{from:'e@s.whatsapp.net',name:'Efe'});
 assert.match(r.text,/bunker|blast/i);
 const lost=before-p.db.gangs['day-hawks'].treasury;
 assert.ok(lost<=Math.floor((before*0.15+50000)*0.25)+1,`loot cut by bunker, lost ${lost}`);
 // blast charge consumed
 r=await say(p,'.bunker'); assert.match(r.text,/Blast Defen[cs]es: 2\/3|\(2\/3/i);
 // repair from host treasury
 p.db.gangs['night-owls'].treasury=5000000;
 r=await say(p,'.bunker repair'); assert.match(r.text,/repair|3\/3/i);
 r=await say(p,'.bunker'); assert.match(r.text,/3\/3/);
 // dossier shows bunker line
 r=await say(p,'.clan'); assert.match(r.text,/Bunker/i); assert.match(r.text,/Chidi|guest/i);
});

test('bunker rob protection + extend + expiry sweep', async()=>{
 const p=make();
 await say(p,'.gang create Night Owls');
 await say(p,'.gang create Day Hawks',{from:'c@s.whatsapp.net',name:'Chidi'});
 await say(p,'.wallet',{from:'e@s.whatsapp.net',name:'Efe'});
 p.withChatScope('g1@g.us',true,()=>{p.db.users['c@s.whatsapp.net'].wallet=1000000;Object.assign(p.db.users['e@s.whatsapp.net'],{wallet:1000000,level:50,units:{assassin:5}});});
 await say(p,'.bunker @c',{mentions:['c@s.whatsapp.net']});
 let r=await say(p,'.bunker extend'); assert.match(r.text,/extend|hours/i);
 const walletBefore=p.withChatScope('g1@g.us',true,()=>p.db.users['c@s.whatsapp.net'].wallet);
 r=await say(p,'.rob @c',{from:'e@s.whatsapp.net',name:'Efe',mentions:['c@s.whatsapp.net']});
 assert.match(r.text,/bunker|blast/i);
 const walletAfter=p.withChatScope('g1@g.us',true,()=>p.db.users['c@s.whatsapp.net'].wallet);
 assert.ok(walletAfter>=walletBefore*0.9,`rob loot mostly blocked ${walletBefore}->${walletAfter}`);
 // expiry: force past, status sweeps guest out
 p.db.gangs['night-owls'].bunker.guests[0].until=Date.now()-1000;
 r=await say(p,'.bunker'); assert.match(r.text,/Guest Slot: 0\//i);
});
