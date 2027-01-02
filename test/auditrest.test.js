import test from 'node:test'; import assert from 'node:assert';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
import { sqliteLoad, assetLayers, patchPacket } from '../src/auditrest.js';
const tmp=()=>path.join(fs.mkdtempSync(path.join(os.tmpdir(),'peace-')),'peace.json');
test('sqlite mirror recovers when json+bak corrupt',async()=>{
  const f=tmp(); const p=new Peace({file:f}); p.db.settings.marker='alive'; p.saveNow();
  await new Promise(r=>setImmediate(r)); // mirror rides setImmediate off the save path
  assert.equal(p._sqlite.ok,true); assert.equal(sqliteLoad(f).settings.marker,'alive');
  fs.writeFileSync(f,'{corrupt'); fs.writeFileSync(f+'.bak','{corrupt');
  const q=new Peace({file:f}); assert.equal(q.db.settings.marker,'alive'); });
test('emit wiring consequences count + highlight, dedupe',()=>{
  const p=new Peace({}); p.emit('economy.earn',{actor:'a',amount:5,detail:'daily',correlationId:'x1'});
  p.emit('economy.earn',{actor:'a',amount:5,detail:'daily',correlationId:'x1'});
  assert.equal(p.db.eventStats.arena['economy.earn'],1);
  assert.equal(p.db.highlights.length,1); });
test('layered assets + patch packet gate',()=>{
  const ls=assetLayers({name:'P',title:'Sovereign',carInstances:[{catalogId:'gt',condition:80,visualSeed:7,instanceId:'c1'}]},'arena');
  assert.deepEqual(ls.map(l=>l.layer),['base','asset','equipment','title','patron','realm']);
  assert.equal(patchPacket({id:1,patchDraft:'x',patchStatus:'awaiting-owner'}).ok,false);
  assert.match(patchPacket({id:1,patchDraft:'x',patchStatus:'approved-manual'}).text,/never auto-executes/); });
test('realm persistence/assets doors live',async()=>{
  const p=new Peace({file:tmp()}); p.saveNow();
  const r=await p.handle({from:'2348000000001@s.whatsapp.net',chat:'2348000000001@s.whatsapp.net',text:'.realm persistence',name:'T'});
  assert.match(JSON.stringify(r),/World saving/);
  const a=await p.handle({from:'2348000000001@s.whatsapp.net',chat:'2348000000001@s.whatsapp.net',text:'.realm assets',name:'T'});
  assert.match(JSON.stringify(a),/Layered assets/); });
test('central recordEvent consequence mapping, no double count',async()=>{
  const p=new Peace({}); const {recordEvent}=await import('../src/smdpack.js');
  recordEvent(p.db,{type:'rob.loot',from:'a',amount:100});
  recordEvent(p.db,{type:'economy.earn',from:'a',amount:5});
  // Both earns count once each: rob.loot via central mapping,
  // typed economy.earn via subscribers (auditfinal13 — typed
  // recordEvent sites previously counted zero).
  assert.equal(p.db.eventStats.arena['economy.earn'],2); });
