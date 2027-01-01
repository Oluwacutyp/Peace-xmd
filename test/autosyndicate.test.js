import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0.9,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const say=(p,text,extra={})=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'g1@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,...extra});

test('automatic owner syndicate: exists without create, owner boss, present in claimed groups', async()=>{
 const p=make();
 const g=p.db.gangs?.peacethefirst;
 assert.ok(g,'owner syndicate auto-created at boot');
 assert.equal(g.leader,'owner@s.whatsapp.net');
 assert.ok(g.members.includes('owner@s.whatsapp.net'));
 assert.equal(g.ranks['owner@s.whatsapp.net'],'boss');
 // non-member in a claimed group sees the dossier (auto-present), no manual create
 let r=await say(p,'.clan');
 assert.match(r.text,/SYNDICATE DOSSIER: PEACETHEFIRST/);
 assert.match(r.text,/Present in 1 claimed group/);
 // second group claims presence too, still one syndicate
 r=await say(p,'.clan',{chat:'g2@g.us'});
 assert.match(r.text,/Present in 2 claimed groups/);
 assert.equal(Object.values(p.db.gangs).filter(x=>x.name==='Peacethefirst').length,1);
 // owner runs it from anywhere
 r=await say(p,'.clan ranks',{from:'owner@s.whatsapp.net',name:'Peace'});
 assert.match(r.text,/Boss.*\+20/s);
});

test('automatic owner syndicate adopts manual Peacethefirst, transfers boss to owner, keeps vault/members', async()=>{
 const p=make();
 // simulate live manual creation by bot account before this feature
 p.db.gangs.peacethefirst={id:'peacethefirst',name:'Peacethefirst',leader:'bot@s.whatsapp.net',members:['bot@s.whatsapp.net','a@s.whatsapp.net'],treasury:5000000,vaultDiamonds:5000,wins:3,losses:1,ranks:{'bot@s.whatsapp.net':'boss'}};
 let r=await say(p,'.clan');
 assert.match(r.text,/SYNDICATE DOSSIER: PEACETHEFIRST/);
 const g=p.db.gangs.peacethefirst;
 assert.equal(g.leader,'owner@s.whatsapp.net');
 assert.equal(g.ranks['owner@s.whatsapp.net'],'boss');
 assert.equal(g.ranks['bot@s.whatsapp.net'],'coboss');
 assert.ok(g.members.includes('a@s.whatsapp.net')&&g.members.includes('owner@s.whatsapp.net'));
 assert.equal(g.treasury,5000000); assert.equal(g.wins,3);
});

const OWNER='2348065574087@s.whatsapp.net', BOT='2348083508163@s.whatsapp.net', OLID='123456789012345@lid';
const makeOwner=(owner)=>new Peace({owner,rng:()=>0.9,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});

test('owner identity: LID and device-suffixed owner forms are not mangled into fake phone JIDs', async()=>{
 assert.equal(makeOwner(OLID).owner,OLID);
 assert.equal(makeOwner('2348065574087:2@s.whatsapp.net').owner,OWNER);
 assert.equal(makeOwner('2348065574087').owner,OWNER);
});

test('owner identity: adoption merges owner LID/phone duplicates, no phantom coboss', async()=>{
 const p=makeOwner(OWNER);
 p.db.identity[OLID]=OWNER;
 // live shape: gang founded under owner LID, bot also on roster
 p.db.gangs.peacethefirst={id:'peacethefirst',name:'Peacethefirst',leader:OLID,
  members:[OLID,BOT],treasury:2000000,vaultDiamonds:2000,wins:1,losses:0,
  ranks:{[OLID]:'boss',[BOT]:'operative'}};
 const r=await say(p,'.clan',{botJid:BOT});
 const g=p.db.gangs.peacethefirst;
 assert.equal(g.leader,OWNER);
 assert.deepEqual([...g.members].sort(),[BOT,OWNER].sort());
 assert.equal(g.ranks[OWNER],'boss');
 assert.equal(g.ranks[OLID],undefined,'owner LID twin must not linger as coboss');
 assert.doesNotMatch(r.text,/cutyp rebirth/);
});

test('owner identity: LID owner env resolves to phone once identity is learned', async()=>{
 const p=makeOwner(OLID);
 p.db.gangs.peacethefirst={id:'peacethefirst',name:'Peacethefirst',leader:BOT,
  members:[BOT],treasury:0,vaultDiamonds:0,wins:0,losses:0,ranks:{[BOT]:'boss'}};
 // owner speaks in group: participant=LID, participantAlt=phone
 const r=await say(p,'.clan',{from:OLID,altId:OWNER,name:'Peace',botJid:BOT});
 const g=p.db.gangs.peacethefirst;
 assert.equal(p.owner,OWNER);
 assert.equal(g.leader,OWNER);
 assert.equal(g.ranks[OWNER],'boss');
 assert.match(r.text,/Syndicate Boss:\* Peace/);
});

test('owner identity: selfreply bot pushName never renames the owner record / boss display', async()=>{
 const p=makeOwner(OWNER);
 let r=await say(p,'.clan',{from:OWNER,name:'Peace',botJid:BOT});
 assert.match(r.text,/Syndicate Boss:\* Peace/);
 // selfreply: adapter runs bot-account command as owner, pushName is bot's
 r=await say(p,'.clan',{from:OWNER,name:'cutyp rebirth',botJid:BOT,selfCmd:true});
 assert.match(r.text,/Syndicate Boss:\* Peace/);
 assert.doesNotMatch(r.text,/cutyp rebirth/);
});

test('owner identity: PEACE_OWNER mistakenly set to bot number seats sudo owner as boss, not bot', async()=>{
 const p=makeOwner(BOT);
 p.db.sudo=[OWNER];
 p.db.gangs.peacethefirst={id:'peacethefirst',name:'Peacethefirst',leader:BOT,
  members:[BOT],treasury:0,vaultDiamonds:0,wins:0,losses:0,ranks:{[BOT]:'boss'}};
 const r=await say(p,'.clan',{from:OWNER,name:'Peace',botJid:BOT});
 const g=p.db.gangs.peacethefirst;
 assert.equal(g.leader,OWNER);
 assert.equal(g.ranks[OWNER],'boss');
 assert.match(r.text,/Syndicate Boss:\* Peace/);
});

test('owner identity: PEACE_OWNER=bot, no sudo, polluted bot record — boss displays Peacethefirst, never bot name', async()=>{
 const p=makeOwner(BOT); // host misconfig: owner env is the bot number, no sudo set
 p.db.gangs.peacethefirst={id:'peacethefirst',name:'Peacethefirst',leader:BOT,
  members:[BOT],treasury:0,vaultDiamonds:0,wins:0,losses:0,ranks:{[BOT]:'boss'}};
 // bot account user record carries its WhatsApp pushName (live shape)
 p.db.scopes.arena.users[BOT]={wallet:0,bank:0,name:'cutyp rebirth'};
 // selfreply .clan in group: from=owner(=bot), name suppressed
 let r=await say(p,'.clan',{from:BOT,name:'',botJid:BOT,selfCmd:true});
 assert.match(r.text,/Syndicate Boss:\* Peacethefirst/);
 assert.doesNotMatch(r.text,/cutyp rebirth/);
 r=await say(p,'.clan roster',{from:BOT,name:'',botJid:BOT,selfCmd:true});
 assert.match(r.text,/Peacethefirst — Boss/);
 assert.doesNotMatch(r.text,/cutyp rebirth/);
});

test('owner identity: polluted owner record name never displays as boss; explicit owner name wins', async()=>{
 const p=makeOwner(OWNER);
 p.db.scopes.arena.users[OWNER]={wallet:0,bank:0,name:'cutyp rebirth'}; // pre-fix selfreply pollution
 let r=await say(p,'.clan',{botJid:BOT});
 assert.match(r.text,/Syndicate Boss:\* Peacethefirst/);
 assert.doesNotMatch(r.text,/cutyp rebirth/);
 // genuine owner message records real name and it takes over
 r=await say(p,'.clan',{from:OWNER,name:'Peace',botJid:BOT});
 assert.match(r.text,/Syndicate Boss:\* Peace/);
});
