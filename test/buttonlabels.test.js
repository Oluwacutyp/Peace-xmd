import test from 'node:test'; import assert from 'node:assert';
import { Peace } from '../src/engine.js';
const mk=()=>new Peace({owner:'2348065574087',fetchImpl:async()=>{throw new Error('offline')}});
const H=(p,text,extra={})=>p.handle({from:'2348065574087@s.whatsapp.net',chat:'2348065574087@s.whatsapp.net',text,...extra});
const btns=r=>(r.buttons||[]).map(b=>typeof b==='string'?{label:b,id:b}:b);

test('story choice buttons show choice text, payload stays command',async()=>{
 const p=mk(); const r=await H(p,'.story'); const b=btns(r);
 const s=b.filter(x=>/^\.story \d+$/.test(x.id));
 assert.ok(s.length>=2,JSON.stringify(b));
 for(const x of s){assert.ok(!/^\.story/.test(x.label),'raw label '+x.label);
  assert.ok(x.label.length>3&&x.label.length<=40,x.label)}
 assert.ok(s.some(x=>/give|swallow|follow|ask|run|take|hide|fight|help/i.test(x.label)),JSON.stringify(s));
});
test('nextmove buttons name the actual recommended moves',async()=>{
 const p=mk(); const r=await H(p,'.nextmove'); const b=btns(r);
 assert.ok(b.length>=2,JSON.stringify(b));
 for(const x of b)assert.ok(!x.label.startsWith('.'),'raw label '+x.label+' -> '+x.id);
 // top buttons are the moves themselves, not generic doors
 assert.ok(b.slice(0,3).some(x=>/sell|cultivat|explore|contract|story|breakthrough|raid|treasury|market/i.test(x.label)),JSON.stringify(b));
 assert.ok(!b.some(x=>x.id==='.nextmove'),'self button');
});
test('today/world/raid doors are descriptive, never raw',async()=>{
 const p=mk();
 for(const c of ['.today','.world','.raid','.wallet','.shop','.daily']){
  const b=btns(await H(p,c));
  for(const x of b)assert.ok(!x.label.startsWith('.'),c+' raw '+x.label+' -> '+x.id);
 }
 const t=btns(await H(p,'.today'));
 assert.ok(t.some(x=>/world|raid|galaxy/i.test(x.label)),JSON.stringify(t));
});
test('arg buttons get meaning labels (deposit all, raid attack, menu galaxy)',async()=>{
 const p=mk();
 const w=btns(await H(p,'.wallet'));
 const dep=w.find(x=>x.id==='.deposit all');
 if(dep)assert.match(dep.label,/deposit/i);
 const s=btns(await H(p,'.shop'));
 for(const x of s)assert.ok(!x.label.startsWith('.'),x.label);
});
