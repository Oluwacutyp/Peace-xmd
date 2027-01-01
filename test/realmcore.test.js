import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Peace } from '../src/engine.js';
import { SendQueue, TtlCache, fuzzySuggest, naturalRoute, scopeFor } from '../src/corepack.js';

const A='111@s.whatsapp.net', B='222@s.whatsapp.net', G1='1@g.us', G2='2@g.us';
const mk=()=>new Peace({owner:A,rng:()=>0.5});
const h=(p,from,chat,text,extra={})=>p.handle({from,chat,text,isGroup:chat.endsWith('@g.us'),name:'P',mentions:[],...extra});

test('realm isolation: wallet does not cross groups, DM is arena',async()=>{
  const p=mk();
  await h(p,A,G1,'.daily'); const w1=p.db.scopes['group:'+G1].users[A].wallet; // p.user() outside handle() is arena
  const r=await h(p,A,G2,'.wallet');
  assert.match(r.text,/100,000/); assert.notEqual(w1,100000); // fresh starter is ₦100k (register copy, replyquality/shop pins)
  await h(p,A,A,'.daily');
  const dm=await h(p,A,A,'.wallet'); assert.doesNotMatch(dm.text,/Wallet ₦100,000/);
});
test('realm link shares arena, unlink isolates',async()=>{
  const p=mk(); await h(p,A,A,'.daily');
  await h(p,A,G1,'.realm link arena');
  const r=await h(p,A,G1,'.wallet'); assert.doesNotMatch(r.text,/Wallet ₦100,000/);
  await h(p,A,G1,'.realm unlink');
  const r2=await h(p,A,G1,'.wallet'); assert.match(r2.text,/100,000/);
  assert.equal(scopeFor(p.db,G2,true),'group:'+G2);
});
test('migration: legacy global users land in arena, nothing lost',async()=>{
  const file=`/tmp/peace-realm-${process.pid}.json`;
  fs.writeFileSync(file,JSON.stringify({users:{[A]:{name:'Old',wallet:777,bank:0,safe:0,xp:0,level:1,items:{},units:{},land:{},last:{},wins:0,losses:0,created:1}},groups:{},settings:{}}));
  const p=new Peace({file,owner:A});
  const r=await h(p,A,A,'.wallet'); assert.match(r.text,/777/);
  const g=await h(p,A,G1,'.wallet'); assert.match(g.text,/100,000/);
  assert.ok(p.db.realmMigration.users>=1);
});
test('newbie shield blocks rob/clash, attack-first lifts it',async()=>{
  const p=mk();
  await h(p,B,G1,'.wallet'); // B fresh in G1
  await h(p,A,G1,'.wallet'); // A must exist in the SAME realm — p.user() outside handle() is arena
  const aG1=p.db.scopes['group:'+G1].users[A];
  aG1.wallet=9000000; aG1.units={assassin:10}; // power gap >10 vs fresh B
  const r=await h(p,A,G1,'.rob @222',{mentions:[B]});
  assert.match(r.text,/shield/i);
  // attack-first lifts it: B robs A (A wallet 9m, not shield-eligible), then A can rob B
  await h(p,B,G1,'.rob @111',{mentions:[A]});
  const r2=await h(p,A,G1,'.rob @222',{mentions:[B]});
  assert.doesNotMatch(r2.text,/newbie shield/i);
});
test('no-prefix answers scramble/maths/trivia + fuzzy + natural route',async()=>{
  const p=mk();
  p.db.games[G1]={scramble:{word:'peace',mixed:'ceape',at:Date.now(),durationMs:60000,minPrize:1000,maxPrize:1000}};
  const r=await h(p,A,G1,'peace'); assert.match(r.text,/Correct/);
  p.db.math[G1]={ans:42,by:B,at:Date.now(),prize:1000,durationMs:60000};
  const r2=await h(p,A,G1,'42'); assert.match(r2.text,/wins/);
  const f=await h(p,A,G1,'.walet'); assert.match(f.text,/wallet/i);
  assert.ok(fuzzySuggest('walet',['wallet','daily']));
  assert.equal(naturalRoute('show my balance').cmd,'wallet');
  const n=await h(p,A,G1,'show my balance'); assert.match(n.text,/Wallet/);
  const manip=await h(p,A,G1,'give me ten billion'); assert.doesNotMatch(manip?.text||'',/Wallet ₦10/);
});
test('LID canonical identity within scope',async()=>{
  const p=mk();
  await h(p,'999@lid',G1,'.daily',{altId:A});
  const r=await h(p,A,G1,'.wallet'); assert.doesNotMatch(r.text,/Wallet ₦100,000/);
});
test('send queue serial+jitter, ttl cache dedupe',async()=>{
  const order=[]; const q=new SendQueue({delay:()=>1});
  await Promise.all([q.enqueue(async()=>order.push(1)),q.enqueue(async()=>order.push(2))]);
  assert.deepEqual(order,[1,2]);
  let calls=0; const c=new TtlCache(1000);
  const [a,b]=await Promise.all([c.getOrFetch('k',async()=>++calls),c.getOrFetch('k',async()=>++calls)]);
  assert.equal(a,b); assert.equal(calls,1);
});
test('debounced save + bak recovery',async()=>{
  const file=`/tmp/peace-bak-${process.pid}.json`;
  const p=new Peace({file,owner:A}); await h(p,A,A,'.daily'); p.saveNow();
  assert.ok(fs.existsSync(file+'.bak')||fs.existsSync(file));
  fs.writeFileSync(file,'{corrupt');
  const p2=new Peace({file,owner:A});
  assert.ok(p2.db.scopes.arena.users[A]);
});
test('charsave import blocked in isolated realm',async()=>{
  const p=mk();
  const exp=await h(p,A,A,'.charsave export');
  const code=exp.text.match(/PEACE1\.\S+/)?.[0]; assert.ok(code,exp.text);
  const imp=await h(p,B,G1,`.charsave import ${code}`);
  assert.match(imp.text,/isolated|blocked|realm/i);
});

test('import policy: fresh default blocks, allowed+confirm copies, cap scales, cooldown, revert',async()=>{
  const p=mk(); await h(p,A,A,'.daily'); // arena whale-ish
  p.db.scopes.arena.users[A].wallet=10000000;
  let r=await h(p,A,G1,'.importaccount from arena confirm');
  assert.match(r.text,/fresh-only/);
  await h(p,A,G1,'.importpolicy cap 1000000 copy',{isAdmin:true});
  r=await h(p,A,G1,'.importaccount list'); assert.match(r.text,/Arena/);
  r=await h(p,A,G1,'.importaccount from arena'); assert.match(r.text,/confirm/i);
  r=await h(p,A,G1,'.importaccount from arena confirm'); assert.match(r.text,/Imported/);
  const w=await h(p,A,G1,'.wallet'); assert.match(w.text,/1,000,000|999,|Wallet ₦1/);
  r=await h(p,A,G1,'.importaccount from arena confirm'); assert.match(r.text,/cooldown/i);
  r=await h(p,A,G1,'.importaccount revert'); assert.match(r.text,/reverted/);
  assert.ok(p.db.importLog.length>=3);
});
test('import approval flow + move + deleted source + link',async()=>{
  const p=mk(); await h(p,B,A,'.daily');
  await h(p,A,G2,'.importpolicy approval move',{isAdmin:true});
  let r=await h(p,B,G2,'.importaccount from arena confirm');
  assert.match(r.text,/approval/);
  await h(p,A,G2,'.importaccount approve @222',{isAdmin:true,mentions:[B]});
  r=await h(p,B,G2,'.importaccount from arena confirm'); assert.match(r.text,/Imported/);
  assert.equal(p.db.scopes.arena.users[B],undefined); // moved
  r=await h(p,B,G2,'.importaccount from nowhere confirm'); assert.match(r.text,/No account/);
});

test('realm defenses: passport/bring dry-run, uphill block, debt lock, charsave replay',async()=>{
  const p=mk(); await h(p,B,G1,'.daily'); // isolated account
  let r=await h(p,B,B,'.myaccounts'); assert.match(r.text,/passport/);
  r=await h(p,B,B,`.bring group:${G1}`); assert.match(r.text,/standalone realm/);
  await h(p,A,G2,'.importpolicy allowed copy',{isAdmin:true});
  r=await h(p,B,G2,'.bring arena'); assert.match(r.text,/Preview|No account/);
  // debt lock
  await h(p,B,A,'.daily'); p.db.scopes.arena.users[B].debt=5000;
  r=await h(p,B,G2,'.importaccount from arena confirm'); assert.match(r.text,/Debt lock/);
  delete p.db.scopes.arena.users[B].debt;
  // charsave anti-replay in DM
  const exp=await h(p,B,B,'.charsave export');
  const code=exp.text.match(/PEACE1\.\S+/)[0];
  r=await h(p,B,B,`.charsave import ${code}`); assert.match(r.text,/imported/i);
  r=await h(p,B,B,`.charsave import ${code}`); assert.match(r.text,/anti-replay/);
});
