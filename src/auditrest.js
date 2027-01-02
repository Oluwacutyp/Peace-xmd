// Audit remainder: SQLite persistence mirror, event consequence
// subscribers, layered asset composition, AI patch pipeline gates.
// Zero new deps: node:sqlite (Node 22+) when present, JSON stays
// canonical fallback — 256MB host never carries a native module.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { onEvent, scheduleConsequence, worldFx } from './auditnext.js';
const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
let DatabaseSync=null;
try{ ({DatabaseSync}=createRequire(import.meta.url)('node:sqlite')); }catch{}
export const sqliteAvailable=()=>!!DatabaseSync;
export const sqlitePath=file=>file?file.replace(/\.json$/i,'')+'.sqlite':null;
// Mirror: one kv row per top-level store + meta, single transaction.
// Bounded: payload is the already-compacted JSON string. The mirror
// is an exact image, never an accumulation: stores deleted from the
// world are deleted here too (a stale row resurrecting novelWorld
// after migration would undo it), and a sha256 manifest in meta
// lets load refuse a corrupt/tampered/extra row whole instead of
// silently merging a partial world over defaults.
const sha256=v=>createHash('sha256').update(v).digest('hex');
const JUNK_KEY=k=>!k||k.length>128||k==='__proto__'||k==='constructor'||k==='prototype';
export function sqliteMirror(file,payload){
  if(!DatabaseSync||!file)return {ok:false,why:'sqlite unavailable'};
  let db; try{
    const parsed=JSON.parse(payload);
    if(!plain(parsed))return {ok:false,why:'payload not a plain object'};
    db=new DatabaseSync(sqlitePath(file));
    db.exec('PRAGMA journal_mode=WAL;CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY,v TEXT,at INTEGER);CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY,v TEXT)');
    const at=Date.now(); const manifest={};
    const put=db.prepare('INSERT INTO kv(k,v,at) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v,at=excluded.at');
    // Incremental mirror (audit): per-key digest in meta; only
    // changed top-level stores are rewritten. A wallet tick no
    // longer rewrites every store on the 256MB host. Manifest +
    // recovery semantics unchanged (sqliteLoad verifies manifest).
    let prevHashes={};
    try{ prevHashes=JSON.parse(db.prepare("SELECT v FROM meta WHERE k='hashes'").get()?.v||'{}'); }catch{}
    if(!plain(prevHashes)) prevHashes={};
    const hashes={}; let changed=0, skipped=0;
    db.exec('BEGIN');
    const keep=new Set();
    for(const [k,v] of Object.entries(parsed)){ if(JUNK_KEY(k))continue;
      const text=JSON.stringify(v); if(text===undefined)continue;
      keep.add(k); manifest[k]=sha256(text); hashes[k]=manifest[k];
      if(prevHashes[k]===manifest[k]){ skipped++; continue; }
      put.run(k,text,at); changed++; }
    for(const r of db.prepare('SELECT k FROM kv').all())
      if(!keep.has(r.k))db.prepare('DELETE FROM kv WHERE k=?').run(r.k);
    const meta=db.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v');
    meta.run('hashes',JSON.stringify(hashes));
    meta.run('savedAt',String(at)); meta.run('bytes',String(payload.length));
    meta.run('manifest',JSON.stringify(manifest));
    meta.run('payloadSha256',sha256(payload));
    db.exec('COMMIT'); db.close();
    return {ok:true,at,bytes:payload.length,keys:keep.size,changed,skipped};
  }catch(e){ try{db?.exec('ROLLBACK');db?.close();}catch{} return {ok:false,why:e.message}; }
}
export function sqliteLoad(file){
  if(!DatabaseSync||!file||!fs.existsSync(sqlitePath(file)))return null;
  let db; try{
    db=new DatabaseSync(sqlitePath(file),{readOnly:true});
    const rows=db.prepare('SELECT k,v FROM kv').all();
    let manifest=null;
    try{ const m=db.prepare("SELECT v FROM meta WHERE k='manifest'").get();
      if(m)manifest=JSON.parse(m.v); }catch{}
    db.close();
    if(!rows.length||rows.length>1024)return null;
    // Manifest mirrors (current): exact key set + per-row checksum,
    // or refuse whole. Legacy mirrors (pre-manifest): every row must
    // still parse with a safe key — partial worlds never merge.
    if(manifest!==null&&!plain(manifest))return null;
    if(manifest&&Object.keys(manifest).length!==rows.length)return null;
    const out={};
    for(const r of rows){
      if(JUNK_KEY(r.k)||typeof r.v!=='string')return null;
      if(manifest&&manifest[r.k]!==sha256(r.v))return null;
      out[r.k]=JSON.parse(r.v);
    }
    return plain(out)&&Object.keys(out).length?out:null;
  }catch{ try{db?.close();}catch{} return null; }
}
export const humanBytes=n=>{const v=Number(n)||0;
  return v<1024?`${v} B`:v<1048576?`${(v/1024).toFixed(1)} KB`
    :`${(v/1048576).toFixed(2)} MB`;};
// Human first (tapfix3): raw byte counts + engine internals are
// owner diagnostics. Non-owners get health in plain words only.
export function persistenceReport(file,stats={},isOwner=false){
  const sq=file?sqlitePath(file):null;
  const sqBytes=sq&&fs.existsSync(sq)?fs.statSync(sq).size:0;
  const jsonBytes=file&&fs.existsSync(file)?fs.statSync(file).size:0;
  const healthy=!(stats.errors>0);
  if(!isOwner)return `💾 *World saving* — ${healthy?'healthy ✅':'recovering ⚠️'}\n`+
    `Your character, wallet and realm are saved automatically with a backup copy kept. `+
    `Last save took ${stats.ms||0} ms. Nothing for you to do — play on: .home · .wallet`;
  return `💾 *Persistence* — ${healthy?'healthy ✅':'errors seen ⚠️'}\n`+
    `World file ${humanBytes(jsonBytes)} · backup mirror ${DatabaseSync?(sqBytes?humanBytes(sqBytes):'not written yet'):'unavailable on this Node (backup file carries it)'}\n`+
    `Saves ${stats.saves||0} · errors ${stats.errors||0} · last save ${stats.ms||0} ms (${humanBytes(stats.bytes)})\n`+
    `Recovery order: main file → backup → mirror. A corrupt file never means a lost world.`;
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
  // Domain consequence, not just counters: a trade heats THIS
  // world's market (shop prices read it, +10% cap) and schedules
  // its own decay as a delayed consequence in the same world.
  // Quest/faction/supply consequences (auditfinal13, restored in
  // push-retry reconcile — auto-merge dropped it): bounded world
  // counters other systems read, never duplicate rewards.
  const domain=(kind,fn)=>onEvent(kind,(ev,db)=>{ const fx=worldFx(db,ev.worldId||'arena');
    if(!fx)return null; return fn(fx,ev,db); });
  domain('quest.complete',(fx,ev)=>{ fx.factionTrust=Math.min(1e6,(fx.factionTrust||0)+1);
    return `faction trust +1 in ${ev.worldId}`; });
  domain('combat.result',(fx,ev)=>{ fx.factionTrust=Math.max(0,(fx.factionTrust||0)-1);
    return `faction trust -1 in ${ev.worldId}`; });
  domain('economy.spend',(fx,ev)=>{ fx.districtSupply=Math.max(0,(fx.districtSupply||0)-Math.min(100,Math.abs(ev.amount||0)/10000));
    return `district supply shifts in ${ev.worldId}`; });
  onEvent('market.trade', (ev, db) => {
    const heat = Math.min(5000, Math.abs(ev.amount || 0) / 100);
    if (!heat) return null;
    const fx = worldFx(db, ev.worldId || 'arena');
    if (fx) fx.marketHeat = Math.min(1e6, (fx.marketHeat || 0) + heat);
    scheduleConsequence(db, { worldId: ev.worldId || 'arena',
      kind: 'marketHeat', amount: -heat, detail: 'market cools',
      dueAt: Date.now() + 3600000, causeEventId: ev.correlationId || '',
      idempotencyKey: `heat-decay:${ev.correlationId || ev.at}` });
    return `market heat +${Math.round(heat)} in ${ev.worldId || 'arena'}`;
  });
}
// Layered assets: base identity → condition → equipment/title →
// realm aura. Composition is data, renderer decides surface.
export function assetLayers(u,scope='arena'){
  if(!plain(u))return [];
  const layers=[{layer:'base',label:u.name||'Player',seed:u.visualSeed||0}];
  for(const inst of [...(u.carInstances||[]),...(u.landInstances||[])].slice(0,20))
    layers.push({layer:'asset',label:inst.catalogId,condition:inst.condition??100,seed:inst.visualSeed||0,instanceId:inst.instanceId});
  const assets=layers.filter(l=>l.layer==='asset');
  if(!assets.length)layers.push({layer:'asset',label:'none yet — .cars · .land to own one'});
  const gear=[u.weapon,u.armor,u.equipment?.weapon,u.equipment?.armor]
    .filter(Boolean).map(String);
  layers.push({layer:'equipment',label:gear.length?gear.join(' · ')
    :'none yet — .shop weapons · .armoury'});
  layers.push({layer:'title',label:u.title?String(u.title)
    :'none yet — earn one: .titles · .leaderboard'});
  layers.push({layer:'patron',label:u.patron?String(u.patron)
    :'none yet — .orisha bond <name>'});
  layers.push({layer:'realm',label:scope});
  return layers;
}
// Realm label human, never a raw scope/JID (retap header/body
// mismatch: header omitted equipment, body rows were raw
// lowercase layer names under a different chain).
export const realmLabel = scope => scope === 'arena' ? 'Arena'
  : String(scope || '').startsWith('community:')
    ? 'Community ' + String(scope).slice(10)
    : 'this group realm';
const LAYER_LABEL = { base: '🧬 Base', asset: '🚗 Asset',
  equipment: '🛡️ Equipment', title: '👑 Title',
  patron: '🪘 Patron', realm: '🌌 Realm' };
export function assetLayersText(u,scope){
  const ls=assetLayers(u,scope);
  return '🧩 *Layered assets* — base → asset → equipment → title → patron → realm\n'+
    ls.map(l=>`• ${LAYER_LABEL[l.layer]||l.layer}: `+
      `${l.layer==='realm'?realmLabel(l.label):l.label}`+
      `${l.condition!==undefined?` · condition ${l.condition}%`:''}`).join('\n')+
    '\nEach layer renders independently — condition/title/realm change without touching identity.';
}
// Doors match the missing layers the body names, not a fixed
// Cars/Land/Menu trio regardless of state (retap buttons).
export function assetDoors(u){
  const ls=assetLayers(u);
  const missing=layer=>ls.some(l=>l.layer===layer&&
    String(l.label).startsWith('none yet'));
  const doors=[];
  if(missing('asset'))doors.push({label:'🚗 Cars',id:'.cars'},
    {label:'🏝️ Land',id:'.land'});
  if(missing('equipment'))doors.push({label:'🛡️ Armoury',id:'.armoury'});
  if(missing('title'))doors.push({label:'👑 Titles',id:'.titles'});
  if(missing('patron'))doors.push({label:'🪘 Orisha',id:'.orisha'});
  doors.push({label:'🌌 Menu',id:'.menu'});
  return doors.slice(0,4);
}
// AI patch pipeline: draft → owner approve → branch-ready packet.
// Generated code is NEVER executed/deployed by Peace; packet is
// the handoff a human/team lane applies with tests.
export function patchPacket(t){
  if(!plain(t)||!t.patchDraft)return {ok:false,why:'No patch draft on this ticket.'};
  if(t.patchStatus!=='approved-manual')return {ok:false,why:`Owner gate first: .ticket approve ${t.id} (status ${t.patchStatus||'draft'})`};
  return {ok:true,text:`🧠 *Patch packet #${t.id}* (approved, manual apply)\nBranch: peace/ticket-${t.id} · draft hash ${t.patchHash||'unbound — re-approve to bind'}\n${String(t.patchDraft).slice(0,2500)}\nRepro stub: test/ticket-${t.id}.test.js — failing-first case from the report, neighbours, census.\nGate: failing-first test → neighbours → census → deploy → phone tap → .ticket move ${t.id} verified. Rollback: revert the branch commit + redeploy previous head; ticket → rolled_back. Peace never auto-executes generated code.`};
}

// Layered asset rendering (audit): deterministic SVG composition
// from the layer data — base identity, each owned instance with
// its condition bar + visualSeed hue, title/patron, realm aura.
// Bounded cache keyed by instance set + visual version; a changed
// condition/title/realm is a new key, stale entries evict LRU.
const layerCache = new Map();
export const LAYER_CACHE_CAP = 64;
const esc = v => String(v ?? '').replace(/[<>&"]/g, '').slice(0, 40);
export function layeredAssetSvg(u, scope = 'arena') {
  const layers = assetLayers(u, scope);
  const key = layers.map(l => `${l.layer}:${l.label}:${l.condition ?? ''}:${l.seed ?? 0}`).join('|');
  if (layerCache.has(key)) { const hit = layerCache.get(key);
    layerCache.delete(key); layerCache.set(key, hit); return hit; }
  const rows = layers.slice(0, 12).map((l, i) => {
    const hue = Math.abs(Number(l.seed) || 0) % 360;
    const cond = l.condition !== undefined
      ? `<rect x="24" y="${86 + i * 34}" width="${Math.round(2.4 * Math.max(0, Math.min(100, l.condition)))}" height="6" fill="hsl(${hue},80%,60%)"/>` : '';
    return `<circle cx="48" cy="${72 + i * 34}" r="14" fill="hsl(${hue},70%,45%)"/>` +
      `<text x="76" y="${78 + i * 34}" fill="#fff" font-size="17" font-family="sans-serif">${esc(l.layer)}: ${esc(l.label)}${l.condition !== undefined ? ` · ${l.condition}%` : ''}</text>${cond}`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${110 + Math.min(12, layers.length) * 34}">` +
    `<rect width="100%" height="100%" fill="#1b1035"/>` +
    `<text x="24" y="40" fill="#c4b5fd" font-size="22" font-family="sans-serif">Layered assets — ${esc(realmLabel(scope))}</text>${rows}</svg>`;
  layerCache.set(key, svg);
  while (layerCache.size > LAYER_CACHE_CAP)
    layerCache.delete(layerCache.keys().next().value);
  return svg;
}
export const layerCacheStats = () =>
  ({ size: layerCache.size, cap: LAYER_CACHE_CAP });

export const BASELINE = { census: 3699, heapMb: 96, nodeForSqlite: '22+',
  save: 'JSON canonical, sqlite mirror off-path hash-skip',
  archive: 'eventLog 1000, highlights 50, importLog 500, grants 50' };
export function baselineReport(){ return `📐 Baseline — census ${BASELINE.census} primaries · heap ${BASELINE.heapMb}MB · sqlite needs Node ${BASELINE.nodeForSqlite} (JSON fallback below) · ${BASELINE.save} · archive caps: ${BASELINE.archive}`; }
