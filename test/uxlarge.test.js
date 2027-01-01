import test from 'node:test'; import assert from 'node:assert';
import { Peace } from '../src/engine.js';
const mk=()=>new Peace({owner:'2348065574087',fetchImpl:async()=>{throw new Error('offline')}});
const H=(p,text,extra={})=>p.handle({from:'2348065574087@s.whatsapp.net',name:'Peace',chat:'2348065574087@s.whatsapp.net',text,...extra});
const G={isGroup:true,chat:'120363@g.us',isAdmin:true,botAdmin:true};
const btns=r=>(r?.buttons||[]).map(b=>typeof b==='string'?{label:b,id:b}:b);
const ids=r=>btns(r).map(b=>b.id);

test('ux census: toggle usage expands alternatives, never literal pipe button',async()=>{
 const p=mk();
 for(const c of ['.mode','.anticall','.welcome']){
  const r=await H(p,c,c==='.welcome'?G:{});
  for(const b of btns(r)){assert.ok(!b.label.startsWith('.'),c+' raw '+b.label);assert.ok(!b.id.includes('|'),c+' pipe '+b.id)}
  assert.ok(ids(r).some(x=>x===c+' on'||x===c+' public'),c+' '+ids(r));
  assert.ok(ids(r).length>=3,c+' doors '+ids(r));
 }
});
test('ux census: poll sample is a labelled working button, usage text not a button',async()=>{
 const p=mk(); const r=await H(p,'.poll',G);
 for(const b of btns(r))assert.ok(!b.label.startsWith('.'),'raw '+b.label);
 assert.ok(ids(r).some(x=>x.startsWith('.poll Best food?')),'sample '+ids(r));
 assert.ok(!ids(r).some(x=>x.includes('Option1')||x.includes('--hide')),'usage-as-button '+ids(r));
 assert.ok(ids(r).length>=3,ids(r).join());
});
test('ux census: exact one-button replies top up with usable doors',async()=>{
 const p=mk();
 for(const c of ['.weather','.anime','.quote','.federation','.clan ranks']){
  const r=await H(p,c,c==='.federation'?G:{});
  assert.ok(ids(r).length>=3,c+' '+ids(r));
  for(const b of btns(r))assert.ok(!b.label.startsWith('.'),c+' raw '+b.label);
 }
});
test('ux census: sibling buttons that fail the gate never leak raw',async()=>{
 const p=mk(); const r=await H(p,'.ban'); // DM: group siblings unusable
 for(const b of btns(r)){assert.ok(!b.label.startsWith('.'),'raw '+b.label);
  assert.ok(!['.promote','.demote','.mute'].includes(b.id),'gated '+b.id)}
 assert.ok(ids(r).length>=2,ids(r).join());
});
test('ux census: gate refusal explains what/where/next, not bare',async()=>{
 const p=mk(); const r=await H(p,'.kick');
 assert.match(r.text,/Group only/); assert.match(r.text,/group/i);
 assert.ok(r.text.length>90,r.text);
 assert.ok(!ids(r).some(x=>x.startsWith('.kick')),ids(r).join());
 assert.ok(ids(r).length>=2,ids(r).join());
});
test('ux census: far unknown command still answers with doors',async()=>{
 const p=mk(); const r=await H(p,'.unknowncmdxyz');
 assert.ok(r&&r.text,'silence on unknown');
 assert.match(r.text,/Unknown command/);
 assert.ok(ids(r).includes('.menu'),ids(r).join());
});
test('ux census: thin economy success carries state + next step',async()=>{
 const p=mk(); const d=await H(p,'.daily');
 assert.match(d.text,/Daily/); assert.match(d.text,/Bank/);
 assert.match(d.text,/Next|▶/); assert.ok(d.text.length>70,d.text);
 const w=await H(p,'.work');
 assert.match(w.text,/Next|▶/); assert.ok(w.text.length>70,w.text);
});
test('ux census: stateful guess shows range state + exit door',async()=>{
 const p=mk(); const r=await H(p,'.guess');
 assert.match(r.text,/1–100|1-100/);
 assert.match(r.text,/exit|quit/i);
 assert.ok(ids(r).length===3,ids(r).join()); // cap-3 next-actions
 const q=await H(p,'.guess quit');
 assert.match(q.text,/exit|quit|ended|revealed/i);
});
test('ux census: mentions in text always carry mentions array',async()=>{
 const p=mk();
 const r=await H(p,'.rob',{...G,mentions:['2348011111111@s.whatsapp.net']});
 if(/@\d{7,}/.test(r.text))assert.ok((r.mentions||[]).length,'@tag without mentions: '+r.text);
});
test('ux census: support empty state has doors',async()=>{
 const p=mk(); const r=await H(p,'.tickets');
 assert.ok(ids(r).length>=2,ids(r).join());
});
