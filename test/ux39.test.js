import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',OTHER='2348333333333@s.whatsapp.net',
 STRANGER='2348444444444@s.whatsapp.net',GROUP='g@g.us';
const mk=()=>new Peace({rng:()=>0.99,owner:OWNER});
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean);

test('clan invite/bunker never recruit or shelter a non-player',async()=>{
 const p=mk(); await say(p,'.gang create Night Owls');
 const inv=await say(p,'.clan invite @x',{mentions:[STRANGER]});
 assert.match(inv.text,/no account|not.*played|nothing/i,inv.text);
 assert.ok(!Object.values(p.db.gangs).some(g=>g.members.includes(STRANGER)),'stranger not recruited');
 const bunk=await say(p,'.bunker @x',{mentions:[STRANGER]});
 assert.match(bunk.text,/no account|not.*played|nothing/i,bunk.text);
 assert.ok(!Object.values(p.db.gangs).some(g=>(g.bunker?.guests||[]).some(x=>x.jid===STRANGER)),'stranger not sheltered');
 assert.equal(rec(p,STRANGER),undefined);
});

test('legacy clan roster rows never stub-create or pay a non-player',async()=>{
 const p=mk(); await say(p,'.gang create Night Owls');
 const g=Object.values(p.db.gangs).find(x=>x.members.includes(SELF));
 g.members.push(STRANGER,BOT); g.ranks[STRANGER]='operative'; g.ranks[BOT]='operative';
 g.treasury=1000000;
 const u=rec(p,SELF), w0=u.wallet;
 const share=await say(p,'.clan share 100000');
 assert.match(share.text,/share|each/i,share.text);
 assert.equal(rec(p,STRANGER),undefined,'share never stub-creates stranger (stealing fresh 100k start)');
 assert.equal(rec(p,BOT),undefined,'share never stub-creates Peace');
 assert.ok(u.wallet>w0,'real operative still paid');
 const wd=await say(p,'.clan withdraw 50000 @x',{mentions:[STRANGER]});
 assert.match(wd.text,/no account|not.*played|nothing/i,wd.text);
 assert.equal(rec(p,STRANGER),undefined,'withdraw never stub-creates');
});

test('real players still invite, shelter and share',async()=>{
 const p=mk(); await say(p,'.gang create Night Owls');
 await say(p,'.wallet',{from:OTHER,name:'Ola'});
 const inv=await say(p,'.clan invite @o',{mentions:[OTHER]});
 assert.match(inv.text,/recruited/i,inv.text);
 const g=Object.values(p.db.gangs).find(x=>x.members.includes(SELF));
 g.treasury=1000000; const o=rec(p,OTHER), w0=o.wallet;
 const share=await say(p,'.clan share 100000');
 assert.match(share.text,/each/i,share.text);
 assert.ok(o.wallet>w0,'real member paid');
});
