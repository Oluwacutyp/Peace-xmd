// Audit remaining (both files): CommunityWorld entities, typed domain
// events + subscribers, unified automation registry, local fact layer.
// Zero-token, bounded, junk-tolerant persisted state.
import {recordEvent, registerTypedDispatcher} from './smdpack.js';
const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
export function ensureCommunityWorlds(db){ if(!plain(db.communityWorlds))db.communityWorlds={};
  for(const [id,w] of Object.entries(db.communityWorlds)){ if(!plain(w)){delete db.communityWorlds[id];continue;}
    w.id=id; w.name=String(w.name||id).slice(0,64); if(!Array.isArray(w.groups))w.groups=[];
    w.groups=[...new Set(w.groups.filter(g=>typeof g==='string'))].slice(0,200);
    w.mode=['galaxy','real','blend'].includes(w.mode)?w.mode:'blend';
    w.sharedCharacter=w.sharedCharacter!==false;
    if(!Array.isArray(w.zones))w.zones=[];
    w.zones=[...new Set(w.zones.filter(z=>typeof z==='string'&&z.length<=64))].slice(0,50); }
  return db.communityWorlds; }
export const communityScope=id=>`community:${String(id).toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,40)}`;
export function createCommunityWorld(db,id,name,mode='blend'){ const worlds=ensureCommunityWorlds(db);
  const key=String(id||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,40);
  if(!key) return {ok:false,why:'Name the community: .realm community create <id> <name>'};
  if(worlds[key]) return {ok:false,why:`Community ${key} already exists.`};
  worlds[key]={id:key,name:String(name||key).slice(0,64),mode:['galaxy','real','blend'].includes(mode)?mode:'blend',groups:[],zones:[],sharedCharacter:true,createdAt:Date.now()};
  if(!plain(db.scopes))db.scopes={}; db.scopes[communityScope(key)]??={users:{}};
  return {ok:true,world:worlds[key],scope:communityScope(key)}; }
export function linkCommunityGroup(db,id,chat){ const w=ensureCommunityWorlds(db)[id];
  if(!w) return {ok:false,why:`No community ${id}. .realm community list`};
  if(!w.groups.includes(chat))w.groups.push(chat);
  if(!plain(db.realmLinks))db.realmLinks={}; db.realmLinks[chat]=communityScope(id);
  if(!plain(db.scopes))db.scopes={}; db.scopes[communityScope(id)]??={users:{}};
  return {ok:true,world:w,scope:communityScope(id)}; }
export function communityForChat(db,chat){ const link=db.realmLinks?.[chat];
  if(typeof link!=='string'||!link.startsWith('community:'))return null;
  return ensureCommunityWorlds(db)[link.slice(10)]||null; }

// Typed events: registry is the contract; unknown types refused.
export const EVENT_TYPES={ 'economy.earn':['amount'],'economy.spend':['amount'],
 'cultivation.breakthrough':[],'combat.result':['outcome'],'clan.war':['outcome'],
 'market.trade':['amount'],'quest.complete':[],'favor.grant':[],'favor.revoke':[],
 'migration.import':[],'automation.status':[],'support.ticket':[] };
const subscribers=new Map();
export function onEvent(type,fn){ registerTypedDispatcher(dispatchTyped);
  if(!EVENT_TYPES[type])throw new Error(`unknown event ${type}`);
  if(!subscribers.has(type))subscribers.set(type,[]); subscribers.get(type).push(fn);
  return ()=>{const a=subscribers.get(type);const i=a.indexOf(fn);if(i>=0)a.splice(i,1);}; }
export function emitEvent(db,{type,worldId='arena',actor='',character='',group='',amount=null,detail='',correlationId=''}={}){
  registerTypedDispatcher(dispatchTyped);
  if(!EVENT_TYPES[type]) return {ok:false,why:`Unknown event type ${type}`};
  // Typed events ride the ONE canonical log (audit event-scope):
  // same shape/cap/cleaning as recordEvent, so journal + ledger see
  // them and cleanEvents never mangles them. A supplied
  // correlationId is the idempotency key — replay in the same
  // world/type records nothing and re-fires no consequence.
  const corr=String(correlationId||'').slice(0,128);
  if(corr && Array.isArray(db.eventLog) && db.eventLog.some(e=>e&&e.correlationId===corr&&e.type===type&&e.worldId===String(worldId||'arena')))
    return {ok:true,duplicate:true,consequences:[]};
  const r=recordEvent(db,{type,from:actor,amount:Number.isFinite(amount)?amount:0,detail,
    actorId:actor,characterId:character||actor,groupId:group,worldId:String(worldId||'arena'),
    correlationId:corr||`${Date.now().toString(36)}-${Array.isArray(db.eventLog)?db.eventLog.length:0}`});
  const ev=r.entry; ev.actor=ev.actorId; ev.character=ev.characterId; ev.group=ev.groupId;
  // Subscribers already fired inside recordEvent (one dispatch
  // path for every door); consequences ride back on the record.
  return {ok:true,event:ev,consequences:r.consequences||[]}; }
// The one subscriber dispatch: registered into smdpack so typed
// recordEvent call sites (favor, breakthrough, migration…)
// fire consequences exactly like emitEvent sites. Failures are
// recorded bounded, never thrown into the command path.
export function dispatchTyped(ev,db){
  ev.actor=ev.actorId; ev.character=ev.characterId; ev.group=ev.groupId;
  const consequences=[];
  for(const fn of subscribers.get(ev.type)||[]){ try{const c=fn(ev,db); if(c)consequences.push(c);}catch(e){
    if(!Array.isArray(db.subscriberFailures))db.subscriberFailures=[];
    db.subscriberFailures.push({type:ev.type,worldId:ev.worldId,error:String(e.message||e).slice(0,160),at:Date.now(),correlationId:ev.correlationId,retries:0});
    if(db.subscriberFailures.length>100)db.subscriberFailures=db.subscriberFailures.slice(-100); } }
  return consequences; }
// Registered lazily (onEvent/emitEvent): top-level registration
// hits TDZ when the entry module reaches auditnext through the
// smdpack->auditrest cycle before smdpack finishes loading.
export const eventsFor=(db,worldId,limit=12)=>(Array.isArray(db.eventLog)?db.eventLog:[])
  .filter(e=>e&&e.worldId===worldId).slice(-limit).reverse();

// Automation registry: one list, every automatic behaviour named with
// its setting key, scope and kill door. Status is one entry, not special.
export const AUTOMATIONS=[
 {id:'status-view',label:'Auto-view statuses',key:'autoview',scope:'owner',door:'.autoview on|off'},
 {id:'status-react',label:'Auto-react statuses',key:'autolike',scope:'owner',door:'.autolike on|off'},
 {id:'status-both',label:'Auto status view+react',key:'autostatus',scope:'owner',door:'.autostatus on|off|menu'},
 {id:'channel-auto',label:'Channel automation',key:'chanauto',scope:'owner',door:'.chanauto'},
 {id:'world-pulse',label:'World pulse events',key:'pulsefx',scope:'group',door:'.focus quiet'},
 {id:'anti-ban',label:'Anti-ban pacing (delay, never drop)',key:'antiban',scope:'owner',door:'.antiban'},
 {id:'auto-reply',label:'Auto-reply / chatbot',key:'autoai',scope:'group',door:'.chatbot on|off'},
 {id:'status-privacy-fallback',label:'Status readMessages fallback (opt-in)',key:'statusPrivacyFallback',scope:'owner',door:'.autostatus fallback on|off'},
 {id:'autoread',label:'Auto-read messages',key:'autoread',scope:'owner',door:'.autoread on|off'},
 {id:'autoreact',label:'Auto-react to messages',key:'autoreact',scope:'owner',door:'.autoreact on|off'},
 {id:'autosticker',label:'Auto-sticker incoming images',key:'autosticker',scope:'group',door:'.autosticker on|off'},
 {id:'welcome',label:'Welcome messages',key:'welcome',scope:'group',door:'.welcome on|off'},
 {id:'goodbye',label:'Goodbye messages',key:'goodbye',scope:'group',door:'.goodbye on|off'},
 {id:'startmessage',label:'DM owner on connect',key:'startmessage',scope:'owner',door:'.startmessage on|off'},
 {id:'chatbotpm',label:'AI auto-reply in DMs',key:'chatbotpm',scope:'owner',door:'.chatbotpm on|off'},
 {id:'status-saver',label:'Save statuses to owner',key:'statussaver',scope:'owner',door:'.statussaver on|off'},
 {id:'anticall',label:'Reject incoming calls',key:'anticall',scope:'owner',door:'.anticall on|off'}];
export const AUTOMATION_META={trigger:'event/tick',permissions:'owner/admin door',idempotency:'dedupe key or state flag',retry:'bounded, next tick/message',optOut:'door above + group kill-switch'};
export function automationOn(db,a){ const s=db.settings||{};
  if(a.id==='channel-auto')return db.chan?.enabled===true;
  if(a.id==='world-pulse')return s.pulsefx!==false;
  if(a.id==='status-both')return !!(s.autostatus||s.autoview||s.autolike);
  if(a.id==='status-privacy-fallback')return s.statusPrivacyFallback==='readMessages';
  return !!s[a.key]; }
export function automationReport(db){ const s=db.settings||{};
  return '🤖 *Automation registry* — every automatic behaviour, one list\n'+AUTOMATIONS.map(a=>
   `• ${a.label}: ${automationOn(db,a)?'on':'off'} (${a.scope}) — ${a.door}`).join('\n')+
   `\nContract per automation: trigger ${AUTOMATION_META.trigger} · permissions ${AUTOMATION_META.permissions} · idempotency ${AUTOMATION_META.idempotency} · retry ${AUTOMATION_META.retry} · opt-out ${AUTOMATION_META.optOut}.`+
   '\nNothing automatic runs unnamed. Off means off.'; }
export function statusAutoMenu(db){ const s=db.settings||{}; const on=!!(s.autostatus||s.autoview||s.autolike);
  return {text:`👁️ *Status automation menu*\nView ${s.autoview||s.autostatus?'on':'off'} · React ${s.autolike||s.autostatus?'on':'off'} · Fallback ${s.statusPrivacyFallback?'on':'off'}\nTap a door — no typing needed.`,
   buttons:[{label:`👁️ View ${s.autoview||s.autostatus?'off':'on'}`,id:`.autoview ${s.autoview||s.autostatus?'off':'on'}`},
    {label:`❤️ React ${s.autolike||s.autostatus?'off':'on'}`,id:`.autolike ${s.autolike||s.autostatus?'off':'on'}`},
    {label:`💾 Save ${s.statussaver?'off':'on'}`,id:`.statussaver ${s.statussaver?'off':'on'}`},
    {label:`↩️ Fallback ${s.statusPrivacyFallback?'off':'on'}`,id:`.autostatus fallback ${s.statusPrivacyFallback?'off':'on'}`},
    {label:on?'⏸ Turn both off':'▶ Turn both on',id:`.autostatus ${on?'off':'on'}`},
    {label:'📊 Status report',id:'.autostatus status'}]}; }

// Local fact layer: tiered resolver, zero tokens. Tier1 exact local
// facts, tier2 command census/finder words, tier3 honest unknown.
export const LOCAL_FACTS={
 'commands':'Peace census is live-counted in .menu — primaries only, aliases never inflate it.',
 'cultivation':'Qi and body are independent tracks. Dual splits one session budget 65/35 with no stage alignment or backfill at any price; each breakthrough is its own gate; major realm crossings need a quest, minor stages do not.',
 'realms':'Each group is its own realm by default. Arena (DM + linked groups) is shared; community worlds share across their linked groups only.',
 'money':'Wallet/bank/safe/clan vault are ledger-backed; .mint records issuance with supply/inflation consequences.',
 'status':'Status automation is owner-only, queued off the message loop, fallback opt-in: .autostatus menu.',
 'support':'Bug reports become tickets with diagnosis + patch draft; generated code never auto-deploys: .support <bug>.'};
// Tier2 registry provider: callers never passed a registry, so
// tier2 was dead code. Engine registers the live census once;
// resolveFact scores exact name > alias > description words and
// returns the top doors, zero tokens.
let factRegistryFn=null;
export const registerFactRegistry=fn=>{ if(typeof fn==='function') factRegistryFn=fn; };
export function resolveFact(db,query='',registry=null,worldId='arena'){
  const q=String(query).toLowerCase().trim();
  if(!q) return {tier:0,text:'Ask a fact: .realm facts cultivation|realms|money|status|support|commands'};
  for(const [k,v] of Object.entries(LOCAL_FACTS)) if(q.includes(k)) return {tier:1,key:k,text:v};
  const words=q.split(/[^a-z0-9]+/).filter(w=>w.length>2);
  let reg=Array.isArray(registry)?registry:null;
  if(!reg){ try{ reg=factRegistryFn?.()||[]; }catch{ reg=[]; } }
  const scored=[];
  for(const c of reg){ if(!c||!c.name) continue;
    const name=String(c.name).toLowerCase();
    const aliases=(Array.isArray(c.aliases)?c.aliases:[]).map(a=>String(a).toLowerCase());
    const desc=String(c.desc||'').toLowerCase();
    let score=0;
    for(const w of words){ if(name===w)score+=10;
      else if(aliases.includes(w))score+=8;
      else if(name.includes(w))score+=4;
      else if(desc.includes(w))score+=1; }
    if(score>0) scored.push({c,score}); }
  scored.sort((a,b)=>b.score-a.score);
  if(scored.length && scored[0].score>=4){
    const top=scored.slice(0,3).map(({c})=>
      `.${c.name} — ${c.desc||''}${c.usage?` · ${c.usage}`:''}`);
    return {tier:2,key:scored[0].c.name,
      text:top.join('\n')}; }
  const ev=eventsFor(db,worldId||'arena',3);
  if(q.includes('event')||q.includes('journal')) return {tier:2,text:ev.length?ev.map(e=>`${e.type} ${e.detail}`).join('\n'):`No committed events in this world yet.`};
  return {tier:3,text:`No local fact for "${q.slice(0,60)}" — try .find ${q.slice(0,40)} or .assistant ${q.slice(0,60)}`}; }

// Delayed consequences (audit): persisted dueAt + worldId + cause +
// idempotency key; the pulse worker processes each in ITS world,
// never whichever chat ran last. Bounded ring, replay-safe.
export const FX_KINDS = ['marketHeat', 'districtSupply', 'factionTrust'];
export function scheduleConsequence(db, { worldId = 'arena', kind,
    amount = 0, detail = '', dueAt = Date.now(), causeEventId = '',
    idempotencyKey = '' } = {}) {
  if (!FX_KINDS.includes(kind)) return { ok: false, why: `unknown consequence ${kind}` };
  if (!Array.isArray(db.pendingFx)) db.pendingFx = [];
  const key = String(idempotencyKey || `${kind}:${worldId}:${dueAt}`).slice(0, 128);
  if (db.pendingFx.some(f => f && f.idempotencyKey === key))
    return { ok: true, duplicate: true };
  db.pendingFx.push({ worldId: String(worldId).slice(0, 80), kind,
    amount: Number.isFinite(amount) ? Math.max(-1e6, Math.min(1e6, amount)) : 0,
    detail: String(detail).slice(0, 120),
    dueAt: Number.isFinite(dueAt) ? dueAt : Date.now(),
    causeEventId: String(causeEventId).slice(0, 128),
    idempotencyKey: key, at: Date.now() });
  if (db.pendingFx.length > 200)
    db.pendingFx = db.pendingFx.slice(-200);
  return { ok: true, key };
}
export function worldFx(db, worldId) {
  const scope = db.scopes?.[worldId];
  if (!scope || typeof scope !== 'object') return null;
  if (!plain(scope.world)) scope.world = {};
  if (!plain(scope.world.fx))
    scope.world.fx = { marketHeat: 0, districtSupply: 0, factionTrust: 0 };
  return scope.world.fx;
}
export function processConsequences(db, now = Date.now()) {
  if (!Array.isArray(db.pendingFx)) db.pendingFx = [];
  if (!Array.isArray(db.fxApplied)) db.fxApplied = [];
  const applied = [];
  db.pendingFx = db.pendingFx.filter(f => {
    if (!f || typeof f !== 'object') return false;
    if (f.dueAt > now) return true;
    if (db.fxApplied.includes(f.idempotencyKey)) return false;
    const fx = worldFx(db, f.worldId);
    if (fx && FX_KINDS.includes(f.kind)) {
      fx[f.kind] = Math.max(0, Math.min(1e6, (fx[f.kind] || 0) + f.amount));
      applied.push(f);
    }
    db.fxApplied.push(f.idempotencyKey);
    return false;
  });
  if (db.fxApplied.length > 500) db.fxApplied = db.fxApplied.slice(-500);
  return applied;
}
export const pendingFor = (db, worldId) =>
  (Array.isArray(db.pendingFx) ? db.pendingFx : [])
    .filter(f => f && f.worldId === worldId);
// Market heat is a real consequence: trades heat this world's
// market, shop prices read it (bounded +10%), decay is scheduled.
export const marketHeatMult = (db, worldId) => {
  const heat = db.scopes?.[worldId]?.world?.fx?.marketHeat || 0;
  return 1 + Math.min(0.1, Math.max(0, heat) / 100000);
};
export function isolateCommunityGroup(db, id, chat) {
  const w = ensureCommunityWorlds(db)[id];
  if (!w) return { ok: false, why: `No community ${id}. .realm community list` };
  w.groups = w.groups.filter(g => g !== chat);
  if (db.realmLinks?.[chat] === communityScope(id))
    delete db.realmLinks[chat];
  return { ok: true, world: w };
}

export function setCommunityShared(db,id,on){ const w=ensureCommunityWorlds(db)[id];
  if(!w)return {ok:false,why:`No community ${id}. .realm community list`};
  w.sharedCharacter=!!on; return {ok:true,world:w}; }
export function addCommunityZone(db,id,zone){ const w=ensureCommunityWorlds(db)[id];
  const z=String(zone||'').trim().slice(0,64);
  if(!w)return {ok:false,why:`No community ${id}. .realm community list`};
  if(!z)return {ok:false,why:'Name the zone: .realm community zone <id> <name>'};
  if(!w.zones.includes(z))w.zones.push(z); w.zones=w.zones.slice(0,50);
  return {ok:true,world:w,zone:z}; }
export function communityModeForChat(db,chat){ return communityForChat(db,chat)?.mode||null; }
export function pruneCommunityGroup(db,chat){ let pruned=0;
  for(const w of Object.values(ensureCommunityWorlds(db))){
    const before=w.groups.length; w.groups=w.groups.filter(g=>g!==chat);
    pruned+=before-w.groups.length; }
  return pruned; }
// Membership record (audit 2.3): person ↔ world ↔ character, role,
// joined/last-seen, zone access points. Derived from real scopes on
// every read so it can never drift from the characters that exist.
export function membershipsFor(db,personId){ const out=[];
  for(const [scope,sc] of Object.entries(db.scopes||{})){
    if(!sc?.users?.[personId])continue;
    const u=sc.users[personId];
    const community=scope.startsWith('community:')
      ? ensureCommunityWorlds(db)[scope.slice(10)] : null;
    out.push({personId,worldId:scope,characterId:personId,
      role:u.role||'member',joinedAt:u.joinedAt||u.createdAt||null,
      lastSeenAt:u.lastSeenAt||u.last?.seen||null,
      zones:community?community.zones:[],
      sharedCharacter:community?community.sharedCharacter!==false:true}); }
  return out; }
export const GLOBAL_BY_DESIGN=[
 ['gangs','one syndicate registry across realms; vaults stay per-character'],
 ['settings','owner/group configuration, not world state'],
 ['identity/people','one person across every world by definition'],
 ['supportQueue','one support desk for the whole bot']];
