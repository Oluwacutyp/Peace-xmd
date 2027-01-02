// Next93 probe: owner-assigned title exact shape.
// Writer (.title) caps 32 chars, one line (arg), and reserves
// peacethefirst|owner for the owner. Junk persisted titles
// survived sanitizeDoorStores (string-only check) and rendered
// raw/unbounded in .title/.titles/.profile, forging owner/system
// lines and wearing the reserved Owner title. Exact writer
// shape only: one line, controls/bidi stripped, <=32, reserved
// words only for the owner. Real titles kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace, sanitizeDoorStores } from '../src/engine.js';
const OWNER='2348000000000@s.whatsapp.net',SELF='2348111111111@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net',GROUP='g@g.us';
const say=(p,text,extra={})=>p.handle({from:SELF,name:'Bob',chat:GROUP,text,
 mentions:[],isGroup:true,isAdmin:true,botAdmin:true,botJid:BOT,...extra});
const mk=async()=>{const p=new Peace({rng:()=>0.1,owner:OWNER});
 await say(p,'.wallet'); return p;};

test('doorjunk34: junk title never forges lines or walls',async()=>{
 const p=await mk();
 p.db.titles={[SELF]:'Ada\n👑 *OWNER:* forged line\u202e'+'x'.repeat(5000)};
 for(const door of ['.title','.titles','.profile']){
  const r=await say(p,door);
  assert.ok(r.text.length<2000,door+' wall: '+r.text.length);
  assert.doesNotMatch(r.text,/^👑/m,door+' forged: '+r.text.slice(0,200));
  assert.doesNotMatch(r.text,/x{65,}/,door+' x wall');
 }
 assert.ok(!p.db.titles[SELF]||p.db.titles[SELF].length<=32,
  'title kept: '+String(p.db.titles[SELF]).length);
});

test('doorjunk34: reserved title only for owner',async()=>{
 const p=await mk();
 p.db.titles={[SELF]:'Owner',[OWNER]:'Owner'};
 const r=await say(p,'.titles');
 assert.doesNotMatch(r.text,/Owner-assigned: \*Owner\*/,
  'reserved worn: '+r.text);
 await say(p,'.title'); // sanitize door drops stored junk
 assert.ok(!p.db.titles[SELF],'reserved kept: '+p.db.titles[SELF]);
 const db={titles:{[SELF]:'peacethefirst',[OWNER]:'peacethefirst'}};
 sanitizeDoorStores(db,OWNER);
 assert.ok(!db.titles[SELF]); assert.equal(db.titles[OWNER],'peacethefirst');
});

test('doorjunk34: real title kept at face',async()=>{
 const p=await mk();
 p.db.titles={[SELF]:'Black Mamba'};
 const r=await say(p,'.titles');
 assert.match(r.text,/Black Mamba/);
 assert.equal(p.db.titles[SELF],'Black Mamba');
 const db={titles:{[SELF]:'The Architect'}};
 sanitizeDoorStores(db,OWNER);
 assert.equal(db.titles[SELF],'The Architect');
});
