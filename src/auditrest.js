// Audit remainder: SQLite persistence mirror, event consequence
// subscribers, layered asset composition, AI patch pipeline gates.
// Zero new deps: node:sqlite (Node 22+) when present, JSON stays
// canonical fallback — 256MB host never carries a native module.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { onEvent } from './auditnext.js';
const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
let DatabaseSync=null;
try{ ({DatabaseSync}=createRequire(import.meta.url)('node:sqlite')); }catch{}
export const sqliteAvailable=()=>!!DatabaseSync;
export const sqlitePath=file=>file?file.replace(/\.json$/i,'')+'.sqlite':null;
// Mirror: one kv row per top-level store + meta, single transaction.
// Bounded: payload is the already-compacted JSON string.
export function sqliteMirror(file,payload){
  if(!DatabaseSync||!file)return {ok:false,why:'sqlite unavailable'};
  let db; try{
    db=new DatabaseSync(sqlitePath(file));
    db.exec('PRAGMA journal_mode=WAL;CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY,v TEXT,at INTEGER);CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY,v TEXT)');
    const parsed=JSON.parse(payload); const at=Date.now();
    const put=db.prepare('INSERT INTO kv(k,v,at) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v,at=excluded.at');
    db.exec('BEGIN');
    for(const [k,v] of Object.entries(parsed)) put.run(k,JSON.stringify(v),at);
    db.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').run('savedAt',String(at));
    db.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').run('bytes',String(payload.length));
    db.exec('COMMIT'); db.close();
    return {ok:true,at,bytes:payload.length};
  }catch(e){ try{db?.exec('ROLLBACK');db?.close();}catch{} return {ok:false,why:e.message}; }
}
export function sqliteLoad(file){
  if(!DatabaseSync||!file||!fs.existsSync(sqlitePath(file)))return null;
  let db; try{
    db=new DatabaseSync(sqlitePath(file),{readOnly:true});
    const rows=db.prepare('SELECT k,v FROM kv').all(); db.close();
    if(!rows.length)return null;
    const out={}; for(const r of rows){ try{out[r.k]=JSON.parse(r.v);}catch{} }
    return plain(out)&&Object.keys(out).length?out:null;
  }catch{ try{db?.close();}catch{} return null; }
}
export function persistenceReport(file,stats={}){
  const sq=file?sqlitePath(file):null;
  const sqBytes=sq&&fs.existsSync(sq)?fs.statSync(sq).size:0;
  const jsonBytes=file&&fs.existsSync(file)?fs.statSync(file).size:0;
  return `💾 *Persistence*\nJSON canonical: ${jsonBytes}B · SQLite mirror: ${DatabaseSync?(sqBytes?sqBytes+'B':'not written yet'):'unavailable on this Node (JSON+.bak carry it)'}\nSaves ${stats.saves||0} · errors ${stats.errors||0} · last ${stats.ms||0}ms/${stats.bytes||0}B\nLoad order: JSON → .bak → SQLite mirror. Corrupt JSON never means lost world.`;
}
// Event consequences: subscribers that DO something bounded —
// journal highlight ring + per-world counters. Idempotent via
// emitEvent correlation dedupe upstream.
let wired=false;
export function wireEventConsequences(){
  if(wired)return; wired=true;
  const bump=(ev,db)=>{ if(!plain(db.eventStats))db.eventStats={};
    const w=ev.worldId||'arena'; if(!plain(db.eventStats[w]))db.eventStats[w]={};
    db.eventStats[w][ev.type]=(db.eventStats[w][ev.type]||0)+1;
    if(!Array.isArray(db.highlights))db.highlights=[];
    db.highlights.push({type:ev.type,worldId:w,detail:String(ev.detail||'').slice(0,80),at:Date.now()});
    if(db.highlights.length>50)db.highlights.splice(0,db.highlights.length-50);
    return `${ev.type} counted in ${w}`; };
  for(const t of ['economy.earn','economy.spend','cultivation.breakthrough','combat.result','clan.war','market.trade','quest.complete','favor.grant','favor.revoke','migration.import','automation.status','support.ticket'])
    onEvent(t,bump);
}
// Layered assets: base identity → condition → equipment/title →
// realm aura. Composition is data, renderer decides surface.
export function assetLayers(u,scope='arena'){
  if(!plain(u))return [];
  const layers=[{layer:'base',label:u.name||'Player',seed:u.visualSeed||0}];
  for(const inst of [...(u.carInstances||[]),...(u.landInstances||[])].slice(0,20))
    layers.push({layer:'asset',label:inst.catalogId,condition:inst.condition??100,seed:inst.visualSeed||0,instanceId:inst.instanceId});
  if(u.title)layers.push({layer:'title',label:String(u.title)});
  if(u.patron)layers.push({layer:'patron',label:String(u.patron)});
  layers.push({layer:'realm',label:scope});
  return layers;
}
export function assetLayersText(u,scope){
  const ls=assetLayers(u,scope);
  return '🧩 *Layered assets* (base → asset/condition → title/patron → realm)\n'+
    ls.map(l=>`• ${l.layer}: ${l.label}${l.condition!==undefined?` · condition ${l.condition}%`:''}`).join('\n')+
    '\nEach layer renders independently — condition/title/realm change without touching identity.';
}
// AI patch pipeline: draft → owner approve → branch-ready packet.
// Generated code is NEVER executed/deployed by Peace; packet is
// the handoff a human/team lane applies with tests.
export function patchPacket(t){
  if(!plain(t)||!t.patchDraft)return {ok:false,why:'No patch draft on this ticket.'};
  if(t.patchStatus!=='approved-manual')return {ok:false,why:`Owner gate first: .ticket approve ${t.id} (status ${t.patchStatus||'draft'})`};
  return {ok:true,text:`🧠 *Patch packet #${t.id}* (approved, manual apply)\nBranch: peace/ticket-${t.id}\n${String(t.patchDraft).slice(0,2500)}\nGate: failing-first test → neighbours → census → deploy → phone tap. Peace never auto-executes generated code.`};
}
