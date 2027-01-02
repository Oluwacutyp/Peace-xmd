// Core pack — realm scoping, identity, send queue, cache, fuzzy/natural
// routing, rate limits, metrics, webhook. Zero deps, free-deploy sized.
import { learnIdentityLink } from './identity.js';
import { recordEvent } from './smdpack.js';
import { resourceLines, synergyLines } from './worldcontract.js';
import { persistenceReport, assetLayersText, assetLayers, assetDoors } from './auditrest.js';
import { attachComposed } from './cardart.js';
import { ensureCommunityWorlds,createCommunityWorld,linkCommunityGroup,communityForChat,automationReport,resolveFact,eventsFor,pendingFor,isolateCommunityGroup,setCommunityShared,addCommunityZone,pruneCommunityGroup,membershipsFor,GLOBAL_BY_DESIGN } from './auditnext.js';
// Realm law (owner 2026-12-31): each group its own economy/character/world
// by default; owner-linked community/Arena groups share the arena realm;
// DMs read/write arena only. Rich players cannot bully newbie groups.
export const ARENA = 'arena';
// Door junk (next63): a numeric realmLink minted a phantom
// realm; only the door-written 'arena' link is honoured.
export const scopeFor = (db, chat, isGroup) => {
  if (!isGroup) return ARENA;
  const link = db.realmLinks?.[chat];
  if (link === ARENA) return ARENA;
  if (typeof link === 'string' && link.startsWith('community:')
      && ensureCommunityWorlds(db)[link.slice(10)]) return link;
  return `group:${chat}`; };
export const isLinked = (db, chat) => db.realmLinks?.[chat] === ARENA;

// Store junk (next58): persisted scopes/realmLinks/identity as a
// bare string crashed BOOT ("Cannot create property 'arena' on
// string") — bot down until the save is hand-edited. Non-plain
// stores reset to empty maps at this one reader; real maps kept.
const plainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
export function ensureScopes(db) {
  if (!plainObj(db.scopes)) db.scopes = {};
  if (!plainObj(db.realmLinks)) db.realmLinks = {};
  if (!plainObj(db.identity)) db.identity = {};
  if (!plainObj(db.scopes[ARENA])) db.scopes[ARENA] = { users: {} };
  if (!plainObj(db.scopes[ARENA].users)) db.scopes[ARENA].users = {};
  return db;
}
// Legacy global db.users -> arena realm, nothing lost. Idempotent.
export function migrateRealms(db) {
  ensureScopes(db);
  const legacy = db._legacyUsers;
  // Bare-string legacy users migrated in as phantom char users
  // {"0":"b","1":"a",...}; only a plain map migrates.
  if (plainObj(legacy) && Object.keys(legacy).length && !db.realmMigration) {
    for (const [id, u] of Object.entries(legacy))
      db.scopes[ARENA].users[id] ??= u;
    db.realmMigration = { at: Date.now(), users: Object.keys(legacy).length,
      to: ARENA, note: 'existing saves -> arena; new groups isolated' };
  }
  delete db._legacyUsers;
  return db.realmMigration || null;
}
// Record junk: a bare string where the scope/users map lives
// crashed every command ("Cannot create property ... on
// string"). Non-plain scope/users reset to empty maps here, the
// one reader every realm access goes through.
export const scopeUsers = (db, scope) => {
  if (!plainObj(db.scopes)) db.scopes = {};
  if (!plainObj(db.scopes[scope])) db.scopes[scope] = { users: {} };
  if (!plainObj(db.scopes[scope].users)) db.scopes[scope].users = {};
  return db.scopes[scope].users;
};

// LID <-> phone canonical identity, persistent map learned from adapter
// alt ids (participantAlt / remoteJidAlt). Canonical = phone JID.
export function learnIdentity(db, a, b) {
  if (!a || !b) return;
  ensureScopes(db);
  // Identity graph law (Batch 1 item 6): strong LID↔phone pairs
  // only, conflict keeps first mapping, map bounded.
  learnIdentityLink(db, a, b);
}
export const canonicalJid = (db, id) =>
  // Door junk (next63): a numeric identity value internal'd
  // every command from that LID (id.endsWith on a number).
  typeof id === 'string' && id.endsWith('@lid')
    && typeof db.identity?.[id] === 'string'
    && /^\d{3,15}@s\.whatsapp\.net$/.test(db.identity[id])
    ? db.identity[id] : id;
// Every known form of one person (phone JID + any LID mapped to it).
export function identityForms(db, id) {
  if (!id) return [];
  const canon = canonicalJid(db, id);
  const forms = new Set([id, canon]);
  for (const [lid, phone] of Object.entries(db?.identity || {}))
    if (phone === canon || lid === id) { forms.add(lid); forms.add(phone); }
  return [...forms];
}
export const sameIdentity = (db, a, b) =>
  !!a && !!b && identityForms(db, a).includes(b);

// Outbound send queue: serial pacing + jitter + composing hook, so bursts
// look human and reconnect ramps instead of flooding (ban-risk reducer).
const clampInt = (v, lo, hi, dflt) => Number.isFinite(v)
  ? Math.min(hi, Math.max(lo, Math.floor(v))) : dflt;
export class SendQueue {
  // Per-chat ordering, independent chats progress under a global cap
  // (audit P1: one slow chat must not hold up unrelated chats).
  // taskTimeoutMs: queue isolation — hung task times out, chain
  // advances; late completion is indeterminate, never re-sent here.
  // Scale (servercap2): pending work is BOUNDED — a flood sheds with
  // a named queue_full error (caller answers honestly, never silence)
  // instead of growing chains/waiters until OOM on the 96MB heap.
  // Settled chat chains are pruned; invalid config clamps, never
  // deadlocks (concurrency 0) or unbounds (Infinity).
  constructor({ delay = () => 250 + Math.random() * 650, composing = null,
    taskTimeoutMs = 25000, onTimeout = null, concurrency = 4,
    maxPending = 256, maxPerChat = 32, maxZombies = 32 } = {}) {
    this.delay = delay; this.composing = composing;
    this.taskTimeoutMs = clampInt(taskTimeoutMs, 100, 300000, 25000);
    this.onTimeout = onTimeout;
    this.concurrency = clampInt(concurrency, 1, 16, 4);
    this.maxPending = clampInt(maxPending, 1, 10000, 256);
    this.maxPerChat = clampInt(maxPerChat, 1, 1000, 32);
    // Timed-out tasks keep running unseen (indeterminate); bound how
    // many such zombies may pile up before new sends shed named.
    this.maxZombies = clampInt(maxZombies, 1, 512, 32); this.running = 0;
    this.active = 0; this.waiters = []; this.pending = 0;
    this.perChat = new Map();
    this.chains = new Map(); this.sent = 0; this.failed = 0;
    this.timedOut = 0; this.shed = 0;
    // Priority lanes (Batch 1 item 5): owner > admin > game
    // (interactive replies) > media > background (pulse/schedules).
    // Per-chat fairness inside a lane: the chat served least
    // recently wins the slot, so one flooding group cannot starve
    // quiet chats. Aging: a waiter older than 30s is promoted one
    // lane at pick time — background work is delayed, never dropped
    // or starved forever (delay-never-drop anti-ban law).
    this._seq = 0;
    this._served = new Map(); // chat -> last served seq (bounded)
    this._lanes = {};
    for (const l of Object.keys(SendQueue.LANES))
      this._lanes[l] = { sent: 0, shed: 0, pending: 0 };
  }
  static LANES = { owner: 0, admin: 1, game: 2, media: 3,
    background: 4 };
  laneStats() {
    return Object.fromEntries(Object.entries(this._lanes)
      .map(([l, v]) => [l, { ...v }]));
  }
  async _slot(chat = '', lane = 'game') {
    if (this.active < this.concurrency && !this.waiters.length) {
      this.active++; this._noteServed(chat); return;
    }
    // Slot is transferred by _release (active unchanged), so a new
    // arrival cannot steal it and break the concurrency cap.
    await new Promise(resolve => this.waiters.push(
      { resolve, chat, lane, seq: this._seq++, at: Date.now() }));
  }
  _noteServed(chat) {
    this._served.delete(chat);
    this._served.set(chat, this._seq++);
    while (this._served.size > 1000)
      this._served.delete(this._served.keys().next().value);
  }
  _release() {
    if (!this.waiters.length) { this.active--; return; }
    const now = Date.now();
    const rank = w => Math.max(0, SendQueue.LANES[w.lane] -
      (now - w.at > 30000 ? 1 : 0)); // aging promotion
    let best = 0;
    for (let i = 1; i < this.waiters.length; i++) {
      const a = this.waiters[i], b = this.waiters[best];
      const ra = rank(a), rb = rank(b);
      if (ra !== rb) { if (ra < rb) best = i; continue; }
      // Same lane: least-recently-served chat first (fairness),
      // then FIFO.
      const sa = this._served.get(a.chat) ?? -1;
      const sb = this._served.get(b.chat) ?? -1;
      if (sa !== sb) { if (sa < sb) best = i; continue; }
      if (a.seq < b.seq) best = i;
    }
    const [w] = this.waiters.splice(best, 1);
    this._noteServed(w.chat);
    w.resolve();
  }
  enqueue(fn, chat = '', { timeoutMs = this.taskTimeoutMs,
    lane = 'game', dedupeKey = '', expiresAt = 0 } = {}) {
    const key = String(chat ?? '');
    // Outbox idempotency (audit): a dedupeKey already queued or
    // recently sent returns the same promise — replay never
    // double-sends. Expired background work sheds named, never
    // delivers stale.
    if (dedupeKey) {
      if (!this._dedupe) this._dedupe = new Map();
      const hit = this._dedupe.get(String(dedupeKey).slice(0, 128));
      if (hit) return hit;
    }
    if (expiresAt && Date.now() > expiresAt) {
      this.shed++; const e = new Error('send_expired: stale outbound shed');
      e.code = 'send_expired'; return Promise.reject(e);
    }
    if (!(lane in SendQueue.LANES)) lane = 'game';
    if (this.pending >= this.maxPending
        || (this.perChat.get(key) || 0) >= this.maxPerChat) {
      this.shed++; this._lanes[lane].shed++;
      const e = new Error(
        `queue_full: send backlog at cap (${this.pending}/${this.maxPending})`);
      e.code = 'queue_full';
      e.scope = (this.perChat.get(key) || 0) >= this.maxPerChat
        ? 'chat' : 'global';
      return Promise.reject(e);
    }
    timeoutMs = clampInt(timeoutMs, 100, 300000, this.taskTimeoutMs);
    this.pending++; this._lanes[lane].pending++;
    this.perChat.set(key, (this.perChat.get(key) || 0) + 1);
    const run = async () => {
      await this._slot(key, lane);
      if (this.running >= this.maxZombies) { this._release(); this.shed++;
        const e = new Error(`queue_full: ${this.running} timed-out sends still running`);
        e.code = 'queue_full'; e.scope = 'zombie'; throw e; }
      this.running++;
      try {
        let timer;
        try {
          const work = (async () => {
            if (this.composing) await Promise.race([
              Promise.resolve().then(() => this.composing(chat)).catch(() => {}),
              new Promise(r => setTimeout(r, Math.min(3000, timeoutMs / 2)))]);
            let d = 0;
            try { d = this.delay(); } catch { d = 0; }
            d = Number.isFinite(d) ? Math.min(5000, Math.max(0, d)) : 0;
            await new Promise(r => setTimeout(r, d));
            return fn();
          })();
          work.then(() => this.running--, () => this.running--);
          const out = await Promise.race([work, new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error(
              `send task timed out after ${timeoutMs}ms`)), timeoutMs);
          })]);
          this.sent++; this._lanes[lane].sent++; return out;
        } catch (e) {
          this.failed++;
          if (/timed out/.test(e.message)) { this.timedOut++; this.onTimeout?.(chat, e); }
          throw e;
        } finally { clearTimeout(timer); }
      } finally { this._release(); }
    };
    const prev = this.chains.get(key) || Promise.resolve();
    const p = prev.then(run, run);
    if (dedupeKey) { const dk = String(dedupeKey).slice(0, 128);
      this._dedupe.set(dk, p);
      while (this._dedupe.size > 500)
        this._dedupe.delete(this._dedupe.keys().next().value);
      p.catch(() => this._dedupe.delete(dk)); }
    const tail = p.catch(() => {});
    this.chains.set(key, tail);
    const settle = () => {
      this.pending--; this._lanes[lane].pending--;
      const n = (this.perChat.get(key) || 1) - 1;
      if (n > 0) this.perChat.set(key, n); else this.perChat.delete(key);
      if (this.chains.get(key) === tail) this.chains.delete(key);
    };
    p.then(settle, settle);
    return p;
  }
}
// Media replies download (mediaguard <=45s) + upload (<=30s) inside
// the queue task; the 25s default timed the task out mid-.play and
// the caller reported failure while work continued unseen.
export const sendTimeoutForReply = reply =>
  // Action replies run their action (bounded 90s in the adapter)
  // inside the queue task; a 25s budget fired the watchdog snag
  // while a participants update was still running, then the
  // action reported again (live .promote admin, 2027-01-01).
  reply?.media || reply?.action || reply?.actions?.length ? 120000 : 25000;
// Per-user heavy-command circuit breaker. Keys bounded (servercap2):
// a distinct-sender flood evicts oldest keys instead of growing the
// map forever on the 96MB heap.
export class RateLimiter {
  constructor(limit = 6, windowMs = 60000, maxKeys = 5000) {
    this.limit = clampInt(limit, 1, 10000, 6);
    this.windowMs = clampInt(windowMs, 1, 86400000, 60000);
    this.maxKeys = clampInt(maxKeys, 1, 100000, 5000);
    this.hits = new Map();
  }
  _touch(key, win) {
    this.hits.delete(key); this.hits.set(key, win);
    while (this.hits.size > this.maxKeys)
      this.hits.delete(this.hits.keys().next().value);
  }
  allow(key, nowMs = Date.now()) {
    if (!Number.isFinite(nowMs)) nowMs = Date.now();
    const win = (this.hits.get(key) || []).filter(t => nowMs - t < this.windowMs);
    if (win.length >= this.limit) { this._touch(key, win); return false; }
    win.push(nowMs); this._touch(key, win); return true;
  }
  retryAfterMs(key, nowMs = Date.now()) {
    if (!Number.isFinite(nowMs)) nowMs = Date.now();
    const win = (this.hits.get(key) || []).filter(t => nowMs - t < this.windowMs);
    if (!win.length) this.hits.delete(key); // expired: prune, never retain
    if (win.length < this.limit) return 0;
    return Math.max(0, win[0] + this.windowMs - nowMs);
  }
}
// API TTL cache + in-flight dedupe (one upstream call per key).
export class TtlCache {
  constructor(ttlMs = 60000, max = 200) {
    // Config clamped: NaN ttl / Infinity max would unbound both the
    // cache and the in-flight cap that keys off max.
    this.ttl = clampInt(ttlMs, 0, 3600000, 60000);
    this.max = clampInt(max, 1, 10000, 200);
    this.map = new Map(); this.inflight = new Map();
  }
  async getOrFetch(key, fn) {
    const hit = this.map.get(key);
    if (hit && Date.now() - hit.at < this.ttl) return hit.value;
    if (this.inflight.has(key)) return this.inflight.get(key);
    // In-flight bounded too (scale coherence): distinct-key floods
    // must not open unbounded upstream sockets/buffers on 256MB.
    if (this.inflight.size >= this.max) {
      const e = new Error('too many lookups already in flight — try again in a moment');
      e.code = 'queue_full'; throw e;
    }
    const p = (async () => {
      const value = await fn();
      this.map.set(key, { value, at: Date.now() });
      while (this.map.size > this.max) this.map.delete(this.map.keys().next().value);
      return value;
    })();
    this.inflight.set(key, p);
    try { return await p; } finally { this.inflight.delete(key); }
  }
}
// Group-metadata cache (metadata isolation): inbound used to await a
// fresh groupMetadata fetch for EVERY group message, serially inside
// the upsert batch — 50 messages in one group = 50 fetches, and one
// slow group (5s timeout) blocked every later message in the batch.
// This caches per group with in-flight coalescing, short negative
// caching (outage floods must not hammer), bounded size/in-flight
// for the 256MB host, and invalidation that an in-flight fetch
// started before the invalidation cannot undo.
export class GroupMetaCache {
  constructor({ ttlMs = 60000, negativeTtlMs = 10000, max = 500,
    maxInflight = 64, now = Date.now } = {}) {
    this.ttlMs = clampInt(ttlMs, 0, 3600000, 60000);
    this.negativeTtlMs = clampInt(negativeTtlMs, 0, 3600000, 10000);
    this.max = clampInt(max, 1, 10000, 500);
    this.maxInflight = clampInt(maxInflight, 1, 1000, 64);
    this.now = now; this.map = new Map(); this.inflight = new Map();
    this.tomb = new Map(); // chat -> invalidated-at (bounded)
    this.stats = { hits: 0, misses: 0, coalesced: 0, shed: 0, negative: 0 };
  }
  _fresh(entry, at) {
    if (!entry) return false;
    return at - entry.at < (entry.value ? this.ttlMs : this.negativeTtlMs);
  }
  async get(chat, fetchFn, { fresh = false } = {}) {
    const at = this.now();
    const hit = this.map.get(chat);
    if (!fresh && this._fresh(hit, at)) {
      this.stats.hits++;
      this.map.delete(chat); this.map.set(chat, hit); // LRU touch
      return hit.value;
    }
    if (this.inflight.has(chat)) {
      this.stats.coalesced++;
      return this.inflight.get(chat);
    }
    if (this.inflight.size >= this.maxInflight) {
      // Honest degrade under distinct-group flood: stale-or-null now,
      // never an unbounded queue of metadata sockets.
      this.stats.shed++;
      return hit ? hit.value : null;
    }
    this.stats.misses++;
    const started = at;
    const p = (async () => {
      let value = null;
      try { value = (await fetchFn()) || null; } catch { value = null; }
      if (!value) this.stats.negative++;
      // Invalidation during flight wins: do not repopulate stale.
      if ((this.tomb.get(chat) || 0) <= started) {
        this.map.delete(chat);
        this.map.set(chat, { value, at: this.now() });
        while (this.map.size > this.max)
          this.map.delete(this.map.keys().next().value);
      }
      return value;
    })();
    this.inflight.set(chat, p);
    try { return await p; } finally { this.inflight.delete(chat); }
  }
  invalidate(chat) {
    this.map.delete(chat);
    this.tomb.delete(chat); this.tomb.set(chat, this.now());
    while (this.tomb.size > this.max)
      this.tomb.delete(this.tomb.keys().next().value);
  }
  // Baileys 'groups.update': partial metadata for changes made by
  // OTHERS (rename, description, announce/restrict settings). Without
  // this, cached subject/desc read stale for the whole 60s TTL.
  // Whitelisted scalar fields patch the cached entry in place (no
  // refetch, participants and TTL untouched); anything structural,
  // invalid, unknown or uncached invalidates instead, so the next
  // read refetches and a mid-flight stale fetch cannot repopulate.
  // Bounded: batch scan capped, no new unbounded state (256MB host).
  applyGroupUpdates(updates) {
    const out = { seen: 0, patched: 0, invalidated: 0 };
    if (!Array.isArray(updates)) return out;
    for (const u of updates.slice(0, 1000)) {
      const id = u && typeof u === 'object' ? u.id : null;
      if (typeof id !== 'string' || id.length > 64 ||
          !id.endsWith('@g.us') || id.length <= 5) continue;
      out.seen++;
      const entry = this.map.get(id);
      const patch = {};
      let ok = !!entry?.value && typeof entry.value === 'object';
      if ('participants' in u || 'linkedParent' in u ||
          'isCommunityAnnounce' in u) ok = false; // structural: refetch
      if ('subject' in u) {
        if (typeof u.subject === 'string' && u.subject.length >= 1 &&
            u.subject.length <= 512) patch.subject = u.subject;
        else ok = false;
      }
      if ('desc' in u) {
        if (u.desc === null) patch.desc = undefined;
        else if (typeof u.desc === 'string' && u.desc.length <= 4096)
          patch.desc = u.desc;
        else ok = false;
      }
      for (const k of ['announce', 'restrict']) {
        if (k in u) {
          if (typeof u[k] === 'boolean') patch[k] = u[k];
          else ok = false;
        }
      }
      if ('ephemeralDuration' in u) {
        if (Number.isFinite(u.ephemeralDuration) &&
            u.ephemeralDuration >= 0 && u.ephemeralDuration <= 7776000)
          patch.ephemeralDuration = u.ephemeralDuration;
        else ok = false;
      }
      if (ok && Object.keys(patch).length) {
        Object.assign(entry.value, patch);
        // Tombstone without dropping the entry: a fetch started
        // before this update must not overwrite the patched fields.
        this.tomb.delete(id); this.tomb.set(id, this.now());
        while (this.tomb.size > this.max)
          this.tomb.delete(this.tomb.keys().next().value);
        out.patched++;
      } else {
        this.invalidate(id);
        out.invalidated++;
      }
    }
    this.stats.groupUpdates = (this.stats.groupUpdates || 0) + out.seen;
    return out;
  }
  // Baileys 'groups.upsert': FULL metadata on join/sync. Priming it
  // means the first message in a newly joined/synced group reads
  // cache instead of awaiting a groupMetadata fetch. Only a
  // sanitized copy is retained (known scalars + participant
  // id/lid/phoneNumber/admin), never the caller's object graph.
  // Bounded for the 256MB host: batch scan capped, participants
  // capped per group, total cached participant rows budgeted, and
  // speculative priming never evicts a hot fetched entry. A
  // malformed authoritative upsert invalidates instead of priming
  // wrong admin/member state; next read refetches.
  primeGroupUpserts(groups) {
    const out = { seen: 0, primed: 0, skipped: 0, invalidated: 0 };
    if (!Array.isArray(groups)) return out;
    const groupId = v => typeof v === 'string' && v.length > 5 &&
      v.length <= 64 && v.endsWith('@g.us');
    const userId = v => typeof v === 'string' && v.length > 5 &&
      v.length <= 64 && (v.endsWith('@s.whatsapp.net') ||
        v.endsWith('@lid'));
    const rowBudget = 50000;
    let cachedRows = 0;
    for (const e of this.map.values()) {
      cachedRows += Array.isArray(e?.value?.participants)
        ? e.value.participants.length : 0;
      if (cachedRows > rowBudget) break;
    }
    for (const g of groups.slice(0, 1000)) {
      const id = g && typeof g === 'object' ? g.id : null;
      if (!groupId(id)) continue;
      out.seen++;
      let ok = typeof g.subject === 'string' &&
        g.subject.length >= 1 && g.subject.length <= 512 &&
        Array.isArray(g.participants) && g.participants.length <= 1024;
      const value = { id, subject: g.subject, participants: [] };
      if (ok) {
        for (const raw of g.participants) {
          const p = typeof raw === 'string' ? { id: raw } : raw;
          if (!p || typeof p !== 'object' || !userId(p.id) ||
              (p.lid !== undefined && p.lid !== null && !userId(p.lid)) ||
              (p.phoneNumber !== undefined && p.phoneNumber !== null &&
                !userId(p.phoneNumber)) ||
              (p.admin !== undefined && p.admin !== null &&
                p.admin !== 'admin' && p.admin !== 'superadmin')) {
            ok = false; break;
          }
          const row = { id: p.id };
          if (p.lid) row.lid = p.lid;
          if (p.phoneNumber) row.phoneNumber = p.phoneNumber;
          if (p.admin) row.admin = p.admin;
          value.participants.push(row);
        }
      }
      if (ok && 'desc' in g) {
        if (g.desc === null || g.desc === undefined) value.desc = undefined;
        else if (typeof g.desc === 'string' && g.desc.length <= 4096)
          value.desc = g.desc;
        else ok = false;
      }
      for (const k of ['announce', 'restrict', 'isCommunityAnnounce']) {
        if (ok && k in g) {
          if (typeof g[k] === 'boolean') value[k] = g[k];
          else ok = false;
        }
      }
      if (ok && 'ephemeralDuration' in g) {
        if (Number.isFinite(g.ephemeralDuration) &&
            g.ephemeralDuration >= 0 && g.ephemeralDuration <= 7776000)
          value.ephemeralDuration = g.ephemeralDuration;
        else ok = false;
      }
      if (ok && 'linkedParent' in g) {
        if (g.linkedParent === null || g.linkedParent === undefined)
          value.linkedParent = undefined;
        else if (groupId(g.linkedParent)) value.linkedParent = g.linkedParent;
        else ok = false;
      }
      for (const k of ['creation', 'subjectTime']) {
        if (ok && k in g) {
          if (Number.isFinite(g[k]) && g[k] >= 0) value[k] = g[k];
          else ok = false;
        }
      }
      for (const k of ['owner', 'subjectOwner', 'descOwner']) {
        if (ok && k in g && g[k] !== null && g[k] !== undefined) {
          if (userId(g[k])) value[k] = g[k];
          else ok = false;
        }
      }
      if (ok && 'descId' in g && g.descId !== null &&
          g.descId !== undefined) {
        if (typeof g.descId === 'string' && g.descId.length <= 128)
          value.descId = g.descId;
        else ok = false;
      }
      const prev = this.map.get(id);
      const prevRows = Array.isArray(prev?.value?.participants)
        ? prev.value.participants.length : 0;
      if (!ok) {
        if (prev) cachedRows -= prevRows;
        this.invalidate(id);
        out.invalidated++;
        continue;
      }
      if (!prev && this.map.size >= this.max) { out.skipped++; continue; }
      if (cachedRows - prevRows + value.participants.length > rowBudget) {
        // Over budget: never retain speculative rows the host cannot
        // afford. Existing entry may be stale vs this upsert, so it
        // invalidates and the next read fetches on demand.
        if (prev) { cachedRows -= prevRows; this.invalidate(id);
          out.invalidated++; }
        else out.skipped++;
        continue;
      }
      cachedRows += value.participants.length - prevRows;
      this.map.delete(id);
      this.map.set(id, { value, at: this.now() });
      // Tombstone: a fetch started before this upsert must not
      // overwrite the primed full metadata on completion.
      this.tomb.delete(id); this.tomb.set(id, this.now());
      while (this.tomb.size > this.max)
        this.tomb.delete(this.tomb.keys().next().value);
      out.primed++;
    }
    this.stats.groupUpserts = (this.stats.groupUpserts || 0) + out.seen;
    this.stats.groupPrimed = (this.stats.groupPrimed || 0) + out.primed;
    return out;
  }
  clear() { this.map.clear(); this.tomb.clear(); }
}
const lev = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1,
      d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return d[a.length][b.length];
};
export function fuzzySuggest(cmd, names) {
  let best = null, score = 3;
  for (const n of names) {
    const s = n.startsWith(cmd) || cmd.startsWith(n) ? 1 : lev(cmd, n);
    if (s < score) { score = s; best = n; }
  }
  return score <= 2 ? best : null;
}
// Hybrid intent router: natural phrasing -> real registry command only.
// Manipulation is gated by aiintent BEFORE this is consulted in engine.
const ROUTES = [
  [/^(show |check )?(my )?(wallet|balance|money)$/i, 'wallet'],
  [/^(claim )?(my )?daily( reward)?$/i, 'daily'],
  [/^(open )?(the )?menu$/i, 'menu'],
  [/^(show )?(the )?shop$/i, 'shop'],
  [/^(who is richest|leaderboard|rich list)$/i, 'leaderboard'],
  [/^(my )?(profile|level|rank)$/i, 'profile'],
  [/^(go to )?work$/i, 'work'],
  [/^inventory|my items$/i, 'inventory'],
];
const ARG_ROUTES = [
  [/^when does (.+?) air( next)?$/i, 'wheretowatch', 1],
  [/^where (?:can i|to) watch (.+)$/i, 'wheretowatch', 1],
  [/^(?:search|google) (.+)$/i, 'google', 1],
  [/^play (.+)$/i, 'play', 1],
];
export function naturalRoute(text) {
  const t = String(text).trim().replace(/[.!?]+$/, '');
  for (const [re, cmd] of ROUTES) if (re.test(t)) return { cmd, arg: '' };
  for (const [re, cmd, gi] of ARG_ROUTES) {
    const m = t.match(re);
    if (m) return { cmd, arg: m[gi].trim() };
  }
  return null;
}
// Newbie shield + power-gap steal cap.
export const SHIELD_MS = 48 * 3600e3;
export const shielded = (u, nowMs = Date.now(), gap = Infinity) =>
  u && gap > 10 && (u.wallet||0) < 750000 && ((typeof u.shieldUntil === 'number' && Number.isFinite(u.shieldUntil) && nowMs < u.shieldUntil && u.shieldUntil <= nowMs + 31 * 864e5) ||
    (!u.attackedFirst && u.created && nowMs - u.created < SHIELD_MS));
// Exact shield expiry for refusal narration: the later of the live
// branches (arrival shieldUntil, first-48h created window). A refusal
// that cannot name when the shield falls is a database print.
export function shieldExpiry(u, nowMs = Date.now()) {
  const ends = [];
  if (typeof u?.shieldUntil === 'number' && Number.isFinite(u.shieldUntil) &&
      nowMs < u.shieldUntil && u.shieldUntil <= nowMs + 31 * 864e5)
    ends.push(u.shieldUntil);
  if (u && !u.attackedFirst && u.created && nowMs - u.created < SHIELD_MS)
    ends.push(u.created + SHIELD_MS);
  return ends.length ? Math.max(...ends) : 0;
}
// Exact remaining, minute-true: "31h", "5h 30m", "2d 3h", "45m".
export const leftText = (until, nowMs = Date.now()) => {
  const mins = Math.max(1, Math.ceil((until - nowMs) / 60000));
  const d = Math.floor(mins / 1440), h = Math.floor(mins % 1440 / 60), m = mins % 60;
  // Hours stay hours under 48h (a 31h shield reads "31h", not "1d 7h").
  return d >= 2 ? `${d}d ${h}h` : mins >= 60
    ? (m ? `${Math.floor(mins / 60)}h ${m}m` : `${Math.floor(mins / 60)}h`) : `${m}m`;
};
// Exact remaining (scenedelta9/10): seconds-true under the hour —
// 3m30s reads "3m 30s", never ceil-rounded to "4m", and a 19h30m
// clock never reads "tomorrow". Lives here (low-level) so every
// refusal family can name its second without an import cycle;
// regroup re-exports it. leftText above stays minute-true for
// shield clocks by design.
export const waitText = ms => {
  const total = Math.max(1, Math.ceil(ms / 1000));
  const d = Math.floor(total / 86400), h = Math.floor(total % 86400 / 3600),
    m = Math.floor(total % 3600 / 60), s = total % 60;
  if (d >= 2) return `${d}d${h ? ` ${h}h` : ''}${m ? ` ${m}m` : ''}`;
  const hTotal = Math.floor(total / 3600); // hours stay hours under 48h
  if (hTotal) return `${hTotal}h ${m}m${s ? ` ${s}s` : ''}`;
  if (m) return s ? `${m}m ${s}s` : `${m}m`;
  return `${s}s`;
};
// Commit doors + select-and-apply quick-menu mirroring (scenedelta9
// engine doorReply shape, shared): doors are {label,id,why}, dead
// doors filtered by the caller, cap 3, exactButtons so the reply
// decorator never truncates the card or adds filler doors.
export const doorReply = (text, doors, title) => {
  const clean = doors.filter(Boolean)
    .filter((d, i, all) => all.findIndex(x => x.id === d.id) === i).slice(0, 3);
  return { text, buttons: clean, exactButtons: true,
    list: { title, sections: [{ title: 'Select — applied at once',
      rows: clean.map(d => ({ id: d.id, title: d.label,
        description: d.why || '' })) }] } };
};
export function stealCap(attackerPower, victimPower, loot) {
  const gap = attackerPower / Math.max(1, victimPower);
  if (gap <= 2) return loot;
  return Math.round(loot * Math.max(0.1, 2 / gap)); // bully tax
}
// RSS is observability, never a gate: restricted hosts (no /proc)
// throw uv_resident_set_memory from memoryUsage() — .pulse died
// whole-reply there, losing its buttons/choices. Unknown = 0.
export const rssMbSafe = () => {
  try { return Math.round(process.memoryUsage().rss / 1048576); }
  catch { return 0; }
};
export function metricsSnapshot(peace, extra = {}) {
  const db = peace.db;
  const realms = Object.entries(db.scopes || {}).map(([id, s]) =>
    ({ id, users: Object.keys(s.users || {}).length }));
  return { uptimeSec: Math.floor((Date.now() - peace.startedAt) / 1000),
    realms, realmCount: realms.length,
    linkedGroups: Object.keys(db.realmLinks || {}).length,
    groups: Object.keys(db.groups || {}).length,
    supportOpen: (db.supportQueue || []).filter(x => x.status === 'open').length,
    saves: peace._saves || 0, saveErrors: peace._saveErrors || 0,
    saveMs: peace._saveMs || 0, saveBytes: peace._saveBytes || 0,
    commandsRun: peace._cmdStats?.run || 0,
    slowCommands: peace._cmdStats?.slow || [],
    reconnects: db.pulse?.reconnects || 0,
    rssTrend: db.pulse?.rssTrend || [],
    pulseTicks: db.pulse?.ticks || 0,
    optedGroups: Object.values(db.groups || {}).filter(g => g?.worldPulse).length,
    characters: Object.values(db.scopes || {})
      .reduce((a, sc) => a + Object.keys(sc.users || {}).length, 0),
    pendingFx: Array.isArray(db.pendingFx) ? db.pendingFx.length : 0,
    eventLoopLagMs: peace._loopLagMs || 0,
    providerCalls: peace._providerCalls || 0,
    unhandled: peace._unhandled || 0,
    rssMb: rssMbSafe(), ...extra };
}
// Webhook bridge for rare events, optional + off unless configured.
export async function webhookEvent(db, event, payload, fetchImpl = globalThis.fetch) {
  const url = db.settings?.webhookUrl || process.env.PEACE_WEBHOOK_URL;
  if (!url || !fetchImpl) return false;
  try {
    await fetchImpl(url, { method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ event, at: Date.now(), payload }),
      signal: AbortSignal.timeout(5000) });
    return true;
  } catch { return false; }
}
// World pulse: background hooks registry (adapter interval drives it).
const pulseHooks = [];
export const onPulse = fn => pulseHooks.push(fn);
export async function runPulse(peace) {
  peace.db.pulse ??= { last: 0, ticks: 0 };
  peace.db.pulse.last = Date.now(); peace.db.pulse.ticks++;
  for (const fn of pulseHooks) try { await fn(peace); } catch {}
  return peace.db.pulse;
}
export const CORE_COMMANDS = [];
const cmd = (name, category, desc, run, opts = {}) =>
  CORE_COMMANDS.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

cmd('realm', 'owner', 'Realm: link arena / unlink / info / journal / resources (per-group economy isolation)', ctx => {
  const db = ctx.peace.db, sub = (ctx.args[0] || 'info').toLowerCase();
  // Exact doors only: `.realm link banana` used to link the group
  // to an invented "banana" realm scope; trailing words executed.
  if (((sub === 'info' || sub === 'resources' || sub === 'zones' || sub === 'migration' || sub === 'diag') && ctx.args.length > 1)
      || (sub === 'journal' && ctx.args.length > 2)
      || (sub === 'unlink' && ctx.args.length > 1)
      || (sub === 'link' && !(ctx.args.length === 1
        || (ctx.args.length === 2 && ctx.args[1].toLowerCase() === ARENA))))
    return R('⚠️ Usage: .realm info|link arena|unlink — extra or unknown target, nothing changed.');
  if (sub === 'journal' || sub === 'resources') {
    if (sub === 'resources') return R(`🧭 *Resource map* — earn · spend · scope · tradeable\n${resourceLines()}\n\n🔗 *Declared synergies*\n${synergyLines()}`);
    const scope = scopeFor(db, ctx.chat, ctx.isGroup);
    const rows = (Array.isArray(db.eventLog) ? db.eventLog : [])
      .filter(e => e && (e.worldId === scope || (!e.worldId && scope === ARENA)))
      .slice(-12).reverse();
    const pick = /^[1-9]\d*$/.test(ctx.args[1] || '')
      ? rows[Number(ctx.args[1]) - 1] : null;
    if (ctx.args[1] && !pick)
      return R(`📜 No journal entry ${String(ctx.args[1]).slice(0, 20)} here — .realm journal lists ${rows.length}.`);
    if (pick) return R(`📜 *Event inspector* — ${pick.type}\n` +
      `World ${scope === ARENA ? 'Arena' : 'this group realm'} · ${pick.at ? new Date(pick.at).toISOString().slice(0, 16).replace('T', ' ') : 'time unrecorded'}\n` +
      `What: ${pick.detail || pick.type}${pick.amount ? ` (${pick.amount > 0 ? '+' : ''}${pick.amount})` : ''}\n` +
      `Costs: ${(pick.costs || []).join(', ') || 'none recorded'} · Effects: ${(pick.effects || []).join(', ') || 'state change above'}\n` +
      `Cause: ${pick.causeEventId || 'direct action'} · Ruleset v${pick.schemaVersion || 1} · Visibility: ${pick.visibility || 'world'}\n` +
      `Pending in this world: ${pendingFor(db, scope).length} delayed consequence(s).`);
    const pend = pendingFor(db, scope);
    return R(`📜 *World journal* (${scope === ARENA ? 'Arena' : 'this group realm'}) — committed events only\n` +
      (rows.length ? rows.map((e, i) => `${i + 1}. ${e.type}${e.amount ? ` ${e.amount > 0 ? '+' : ''}${e.amount}` : ''}${e.detail ? ` — ${e.detail}` : ''}`).join('\n') +
        '\nOpen one: .realm journal <n>'
        : 'No committed events yet in this world. Act — .work, .daily, .cultivate — and the journal records what actually changed.') +
      (pend.length ? `\n⏳ Pending: ${pend.slice(0, 5).map(f => `${f.kind} ${f.amount > 0 ? '+' : ''}${Math.round(f.amount)} (${f.detail || 'scheduled'})`).join(' · ')}` : '') +
      '\nNext: .realm events · .realm resources · .home',
      { buttons: [{ label: '📡 Typed events', id: '.realm events' },
        { label: '🧭 Resources', id: '.realm resources' },
        { label: '🏠 Home', id: '.home' }] });
  }
  if (sub === 'migration') { const mig = db.novelWorldMigration;
    const boards = Object.entries(db.scopes || {}).map(([id, sc]) =>
      `• ${id === ARENA ? 'Arena' : id.startsWith('community:') ? id : 'group realm'}: ${Object.keys(sc.users || {}).length} character(s), missions ${(sc.world?.novelWorld?.missions || []).length}, lots ${(sc.world?.novelWorld?.lots || []).length}`);
    return R(`🧭 *Migration report* (read-only — nothing moves)\n` +
      (mig ? `Legacy global novel board migrated to ${mig.to} at ${new Date(mig.at).toISOString().slice(0, 10)} with ${mig.missions} mission(s) preserved; group characters/wallets were never silently merged.\n`
        : 'No legacy migration recorded — every board was born scoped.\n') +
      boards.slice(0, 12).join('\n') +
      `\nDry-run law: linking/merging always previews first (.bring, .realm community link).`); }
  const realmDoors=[{label:'📜 Journal',id:'.realm journal'},
    {label:'📡 Events',id:'.realm events'},
    {label:'🌌 Menu',id:'.menu'}];
  if (sub === 'diag') { const m=metricsSnapshot(ctx.peace);
    const scope=scopeFor(db,ctx.chat,ctx.isGroup);
    const mine=membershipsFor(db,ctx.from);
    return R(`🩺 *Realm diag* — ${scope}\n`+
      `Realms ${m.realmCount} · characters ${m.characters} · linked groups ${m.linkedGroups} · your memberships ${mine.length}\n`+
      `Queue lanes: status ${db.statusAuto?.dropped||0} dropped · pending consequences ${m.pendingFx} · support open ${m.supportOpen}\n`+
      `Identity: ${Object.keys(db.people||{}).length} person record(s), ${Object.keys(db.identity||{}).length} strong LID link(s)\n`+
      `Save ${m.saveMs}ms/${Math.round(m.saveBytes/1024)}KB errors ${m.saveErrors} · RSS ${m.rssMb}MB · loop lag ${m.eventLoopLagMs}ms · provider calls ${m.providerCalls} · commands ${m.commandsRun}\n`+
      `Global by design: ${GLOBAL_BY_DESIGN.map(([k,v])=>`${k} (${v})`).join(' · ')}`,
      {buttons:realmDoors}); }
  if (sub === 'persistence') return R(persistenceReport(ctx.peace.file,{saves:ctx.peace._saves,errors:ctx.peace._saveErrors,ms:ctx.peace._saveMs,bytes:ctx.peace._saveBytes},!!(ctx.isOwner||ctx.isTrueOwner)),{buttons:realmDoors});
  if (sub === 'assets') { const u=ctx.peace.user(ctx.from,ctx.name);
    const scope=scopeFor(db,ctx.chat,ctx.isGroup);
    const out=R(assetLayersText(u,scope),{exactButtons:true,exactOnly:true,buttons:assetDoors(u)});
    // Card art from the layer composition itself: seed = instance
    // visualSeeds + title/patron/realm, so condition/title/realm
    // change re-seeds the card; identity layer stays the name.
    const layers=assetLayers(u,scope);
    const seed=layers.map(l=>`${l.layer}:${l.label}:${l.condition??''}:${l.seed??0}`).join('|');
    return attachComposed(out, seed, `${u.name||'Player'} — layered assets`,
      layers.slice(1,5).map(l=>`${l.layer} ${l.label}`).join(' · ')); }
  if (sub === 'community' || sub === 'automation' || sub === 'facts' || sub === 'events') {
    if (sub === 'automation') {
      const act2 = (ctx.args[1] || '').toLowerCase();
      if (act2 === 'off' || act2 === 'on') {
        if (!ctx.isGroup) return R('Group only — the kill-switch is per group.');
        if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only — automation opt-out is an admin decision.');
        (db.groups[ctx.chat] ??= {}).automationOff = act2 === 'off';
        return R(act2 === 'off'
          ? '🔇 Proactive automation OFF for this group — pulse/channel announcements stop here. Commands still answer; nothing else changed.'
          : '🔊 Proactive automation back ON for this group.');
      }
      return R(automationReport(db) +
        `\nThis group proactive: ${db.groups?.[ctx.chat]?.automationOff ? 'OFF (kill-switch)' : 'on'} — admin: .realm automation off|on` +
        `\nModeration threshold: auto-kick only at the admin-set warn limit, never on first offence.`,
        {buttons:realmDoors}); }
    if (sub === 'facts') { const f = resolveFact(db, ctx.args.slice(1).join(' ')); return R(`🧠 *Fact*\n${f.text}`,{buttons:realmDoors}); }
    if (sub === 'events') { const scope = scopeFor(db, ctx.chat, ctx.isGroup);
      const rows = eventsFor(db, scope);
      return R(`📡 *Realm events* (${scope === ARENA ? 'Arena' : 'this group realm'})\n` +
        (rows.length ? rows.map(e=>`• ${e.type}${e.detail?' — '+e.detail:''}`).join('\n')
          : 'None committed in this world yet — earn, trade, clash or cultivate and it lands here.') +
        '\nNext: .realm journal · .realm resources · .home',
        { buttons: [{ label: '📜 Journal', id: '.realm journal' },
          { label: '🧭 Resources', id: '.realm resources' },
          { label: '🏠 Home', id: '.home' }] }); }
    const act = (ctx.args[1] || 'list').toLowerCase();
    if (act === 'list') { const ws = Object.values(ensureCommunityWorlds(db));
      const here = communityForChat(db, ctx.chat);
      return R('🌌 *Community worlds*' + (here ? ` — this group: ${here.name} (${here.mode})` : '') + '\n' +
        (ws.length ? ws.map(w=>`• ${w.name} [${w.id}] ${w.mode} · ${w.groups.length} group(s)`).join('\n') : 'None yet.') +
        '\nOwner: .realm community create <id> <name> · .realm community link <id>'); }
    if (!ctx.isTrueOwner) return R('True owner only — community worlds are an owner decision.');
    if (act === 'create') { const r = createCommunityWorld(db, ctx.args[2], ctx.args.slice(3).join(' '));
      return R(r.ok ? `🌌 Community *${r.world.name}* created (${r.scope}). Link this group: .realm community link ${r.world.id}` : r.why); }
    if (act === 'link') { if (!ctx.isGroup) return R('Group only.');
      const r = linkCommunityGroup(db, (ctx.args[2]||'').toLowerCase(), ctx.chat);
      return R(r.ok ? `🔗 This group now shares *${r.world.name}* character/wallet with its community groups only.` : r.why); }
    if (act === 'isolate') { if (!ctx.isGroup) return R('Group only.');
      const r = isolateCommunityGroup(db, (ctx.args[2]||'').toLowerCase(), ctx.chat);
      return R(r.ok ? `🔓 This group is isolated from *${r.world.name}* — existing community records stay intact there; future play here is this group's own realm.` : r.why); }
    if (act === 'shared') { const v=(ctx.args[3]||'').toLowerCase();
      if(!['on','off'].includes(v)) return R('Usage: .realm community shared <id> on|off');
      const r=setCommunityShared(db,(ctx.args[2]||'').toLowerCase(),v==='on');
      return R(r.ok?`🌌 *${r.world.name}* shared character ${v} — ${v==='on'?'one character across its groups':'each group keeps its own character; community records preserved'}.`:r.why); }
    if (act === 'zone') { const r=addCommunityZone(db,(ctx.args[2]||'').toLowerCase(),ctx.args.slice(3).join(' '));
      return R(r.ok?`🧭 Zone *${r.zone}* added to *${r.world.name}* (${r.world.zones.length} zone(s)). Zones are access points; the world is the character's home.`:r.why); }
    if (act === 'preview') { const w=ensureCommunityWorlds(db)[(ctx.args[2]||'').toLowerCase()];
      if(!w) return R('No such community. .realm community list');
      return R(`👁️ *Link preview* — joining *${w.name}* (${w.mode}) shares ${w.sharedCharacter!==false?'one character/wallet':'separate characters'} across ${w.groups.length} group(s); zones: ${w.zones.join(', ')||'none'}. Nothing moved. Confirm: .realm community link ${w.id}`); }
    if (act === 'info') { const w = ensureCommunityWorlds(db)[(ctx.args[2]||'').toLowerCase()];
      if (!w) return R('No such community. .realm community list');
      const chars = Object.keys(db.scopes?.[`community:${w.id}`]?.users || {}).length;
      return R(`🌌 *${w.name}* [${w.id}] · mode ${w.mode} · shared character ${w.sharedCharacter!==false?'on':'off'} across ${w.groups.length} linked group(s) · ${chars} character(s) · zones: ${w.zones.join(', ')||'none'}\nZones are access points; the world is the character's home. Owner: .realm community preview|link|isolate|shared|zone ${w.id}`); }
    return R('Usage: .realm community list|create <id> <name>|preview <id>|link <id>|isolate <id>|info <id>|shared <id> on|off|zone <id> <name>'); }
  if (sub === 'zones') {
    const links = Object.entries(db.realmLinks || {});
    const arenaLinked = links.filter(([,v])=>v===ARENA).length;
    const communityLinked = links.filter(([,v])=>String(v).startsWith('community:')).length;
    const scope = scopeFor(db, ctx.chat, ctx.isGroup);
    const here = communityForChat(db, ctx.chat);
    return R(`🌌 *World zones* — this chat: ${scope === ARENA ? 'Arena (shared)' : here ? `community ${here.name} (${here.mode})` : 'isolated group realm'}\n` +
      `Arena-linked groups: ${arenaLinked} · community-linked groups: ${communityLinked}\n` +
      (here?`Zones here: ${here.zones.join(', ')||'none yet — owner: .realm community zone '+here.id+' <name>'}\n`:'')+
      `Isolated groups keep separate characters; same person, distinct worlds.\n` +
      `Owner: .realm link arena (join shared world) · .realm unlink (isolate) · .myaccounts (your characters)`);
  }
  if (sub === 'info') {
    const scope = scopeFor(db, ctx.chat, ctx.isGroup);
    const mine = membershipsFor(db, ctx.from).length;
    return R(`🌌 *Realm* ${scope === ARENA ? 'Arena (shared community)' : scope.startsWith('community:') ? 'community world' : 'isolated group realm'}\n` +
      `You are one person with ${mine} character(s) across worlds — this chat acts on THIS world's character only. Wallet/character/leaderboard here never cross into other groups.\n` +
      `DMs use Arena. Owner: .realm link arena · .realm unlink · .myaccounts (your characters)`);
  }
  if (!ctx.isTrueOwner) return R('True owner only — realm linking is an owner decision.');
  if (!ctx.isGroup) return R('Group only. DMs already use the Arena realm.');
  if (sub === 'link') {
    const target = (ctx.args[1] || ARENA).toLowerCase();
    db.realmLinks[ctx.chat] = target;
    return R(`🔗 This group linked to *${target}* realm — shared wallet/character/leaderboard with Arena community groups.`);
  }
  if (sub === 'unlink') {
    delete db.realmLinks[ctx.chat]; pruneCommunityGroup(db, ctx.chat);
    return R('🔓 Unlinked — this group is its own isolated realm again. Arena balances stay in Arena.');
  }
  return R('Usage: .realm info|link arena|unlink');
}, { aliases: ['economyscope'] });
cmd('pulse', 'owner', 'Bot pulse: realms, saves, RSS, support queue', ctx => {
  if (!ctx.isOwner) return R('Owner only.');
  const m = metricsSnapshot(ctx.peace);
  return R(`💓 *Pulse*\nUptime ${m.uptimeSec}s · RSS ${m.rssMb}MB · saves ${m.saves} (errors ${m.saveErrors}, last ${m.saveMs}ms/${Math.round(m.saveBytes/1024)}KB)\n` +
    `Realms ${m.realmCount} · linked groups ${m.linkedGroups} · groups ${m.groups} · support open ${m.supportOpen}\n` +
    `Characters ${m.characters} · pending consequences ${m.pendingFx} · event-loop lag ${m.eventLoopLagMs}ms · provider calls ${m.providerCalls} · commands ${m.commandsRun}${m.slowCommands?.length ? ` · slow: ${m.slowCommands.slice(0, 3).map(x => x.cmd || x).join(', ')}` : ''}\n` +
    m.realms.slice(0, 8).map(r => `• ${r.id}: ${r.users} user${r.users===1?'':'s'}`).join('\n'));
}, { ownerOnly: true, aliases: ['metrics'] });

// ── Account import: isolation AND carry coexist ──────────────────────────
// Admin per-group policy: fresh (default) | allowed | cap | approval.
// Transfer modes: copy (snapshot) | move | link (live shared for that user).
export const importPolicy = (db, chat) => {
  // Door junk (next63): junk mode/transfer rendered banana/
  // undefined; only door-shaped policies are honoured.
  const pol = plainObj(db.importPolicy) ? db.importPolicy[chat] : null;
  return plainObj(pol)
    && ['fresh', 'allowed', 'cap', 'approval'].includes(pol.mode)
    && ['copy', 'move', 'link', 'guest', 'season'].includes(pol.transfer)
    ? pol : { mode: 'fresh', transfer: 'copy', cap: 0, cooldownDays: 30 };
};
// Human realm name for replies — raw scope/JID never reaches users.
export function realmName(db, scope, chat = '') {
  if (scope === ARENA) return 'Arena (DM + linked groups)';
  if (String(scope).startsWith('group:')) {
    const jid = String(scope).slice(6);
    const name = db.groups?.[jid]?.name;
    return (name ? `${name} realm` : 'Group realm') + (jid === chat ? ' — you are here' : '');
  }
  return String(scope);
}
export const trustWords = trusted => trusted
  ? 'verified — money can move into Arena'
  : 'standalone — money stays in that realm, cannot move up to Arena';
export const isTrustedScope = (db, scope) =>
  scope === ARENA || Object.values(db.realmLinks || {}).includes(scope);
// Picker resolution: ".bring 2" / ".importaccount from 2" by list number.
export function resolveSource(db, id, raw) {
  if (/^\d+$/.test(String(raw || ''))) {
    const rows = listAccounts(db, id);
    return rows[Number(raw) - 1]?.scope || '';
  }
  return raw || '';
}
export function listAccounts(db, id) {
  return Object.entries(db.scopes || {})
    .filter(([, s]) => s.users?.[id])
    .map(([scope, s]) => ({ scope, wallet: s.users[id].wallet || 0,
      bank: s.users[id].bank || 0, level: s.users[id].level || 1,
      realm: s.users[id].jianghu?.realm ?? null }));
}
const audit = (db, entry) => {
  db.importLog = (Array.isArray(db.importLog)
    ? db.importLog.slice(-10000) : [])
    .filter(r => !!r && typeof r === 'object' && !Array.isArray(r));
  db.importLog.push({ at: Date.now(), ...entry });
  if (db.importLog.length > 500) db.importLog = db.importLog.slice(-500);
};
cmd('importpolicy', 'group', 'Admin: account import policy fresh|allowed|cap <amt>|approval [copy|move|link|guest|season]', ctx => {
  if (!ctx.isGroup) return R('Group only. DM picker: .importaccount list');
  if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only.');
  const db = ctx.peace.db;
  if (!plainObj(db.importPolicy)) db.importPolicy = {};
  if (db.realmLinks?.[ctx.chat] && !ctx.isTrueOwner)
    return R('🔒 Linked Arena realm: import policy is owner-locked.');
  const mode = (ctx.args[0] || '').toLowerCase();
  if (!['fresh','allowed','cap','approval'].includes(mode))
    return R(`🌌 Import policy here: *${importPolicy(db, ctx.chat).mode}* (${importPolicy(db, ctx.chat).transfer})\n` +
      'Set: .importpolicy fresh|allowed|cap <maxWallet>|approval [copy|move|link|guest|season]');
  // Strict shape: cap banana used to set cap 0, cap 100abc set
  // 100, and any trailing word was ignored while policy changed.
  const rest = ctx.args.slice(1).map(a => a.toLowerCase());
  const capArg = mode === 'cap' ? rest.shift() : null;
  if ((mode === 'cap' && !/^[1-9]\d{0,14}$/.test(capArg || ''))
      || rest.length > 1 || (rest[0] && !['copy','move','link','guest','season'].includes(rest[0])))
    return R('⚠️ Usage: .importpolicy fresh|allowed|approval [copy|move|link|guest|season] · .importpolicy cap <amount> [copy|move|link|guest|season] — nothing changed.');
  const transfer = rest[0] || 'copy';
  const cap = mode === 'cap' ? parseInt(capArg) : 0;
  db.importPolicy[ctx.chat] = { mode, transfer, cap, cooldownDays: 30 };
  audit(db, { chat: ctx.chat, by: ctx.from, action: 'policy', mode, transfer, cap });
  return R(`🌌 Import policy: *${mode}*${cap ? ` cap ₦${cap.toLocaleString()}` : ''} · transfer ${transfer}. ` +
    'Existing imports stay; new imports follow this.');
}, { groupOnly: true });
export function importPowerValue(u={}){ const n=v=>Number.isFinite(v)?Math.max(0,v):0;
  const bag=k=>Object.values(u[k]&&typeof u[k]==='object'?u[k]:{}).reduce((a,q)=>a+n(q)*5000,0);
  return Math.round(n(u.wallet)+n(u.bank)+n(u.safe)+bag('items')+bag('cars')+bag('shards')+bag('units')+bag('land')
    +(Array.isArray(u.businesses)?u.businesses.length:0)*50000+(Array.isArray(u.biz)?u.biz.length:0)*50000
    +n(u.ammo)*100+n(u.gold?.qty||u.goldQty)*10000+n(u.career?.level||u.career?.tier)*20000
    +n(u.jianghu?.realm)*100000+n(u.jianghu?.stage)*10000+n(u.jianghu?.sysLevel)*5000); }
export function applyImportCap(copy,cap){ if(!(cap>0))return copy;
  for(let pass=0;pass<3;pass++){ const total=importPowerValue(copy);
    if(total<=cap)break; const k=cap/total;
    for(const f of ['wallet','bank','safe'])copy[f]=Math.floor((Number(copy[f])||0)*k);
    for(const key of ['items','cars','shards','units','land'])
      for(const iid of Object.keys(copy[key]||{}))copy[key][iid]=Math.floor((Number(copy[key][iid])||0)*k);
    for(const key of ['businesses','biz'])if(Array.isArray(copy[key]))copy[key]=copy[key].slice(0,Math.floor(copy[key].length*k));
    copy.ammo=Math.floor((Number(copy.ammo)||0)*k);
    copy.level=Math.min(copy.level||1,10); copy.galaxyPass=false;
    if(copy.jianghu){copy.jianghu.realm=Math.floor((copy.jianghu.realm||0)*k);
      copy.jianghu.stage=Math.max(1,Math.floor((copy.jianghu.stage||1)*k));
      copy.jianghu.sysLevel=Math.floor((copy.jianghu.sysLevel||0)*k);} }
  return copy; }
export const importFingerprint=u=>JSON.stringify([u?.wallet||0,u?.bank||0,u?.safe||0,u?.level||1,
  Object.keys(u?.items||{}).length,Object.keys(u?.cars||{}).length,u?.jianghu?.realm||0,u?.debt||0]);
cmd('importaccount', 'group', 'Account picker: list realms, import with confirm, revert', ctx => {
  const db = ctx.peace.db, id = ctx.from;
  const sub = (ctx.args[0] || 'list').toLowerCase();
  // Exact doors: trailing words used to list/revert/approve/import
  // anyway (`from 1 confirm banana` confirmed).
  if (((sub === 'list' || sub === 'revert') && ctx.args.length > 1)
      || (sub === 'approve' && ctx.args.length > 2)
      || (sub === 'from' && !(ctx.args.length === 2
        || (ctx.args.length === 3 && ['confirm','merge'].includes(ctx.args[2].toLowerCase())))))
    return R('⚠️ Extra word — nothing listed, reverted, approved or imported. Usage: .importaccount list|from <realm> [confirm|merge]|revert|approve @user');
  if (sub === 'list') {
    const rows = listAccounts(db, id);
    if (!rows.length) return R('🌌 No accounts in any realm yet. Play here or in DM (Arena) first — .daily starts earning.');
    const here = scopeFor(db, ctx.chat, ctx.isGroup);
    return R('🌌 *Import an account here* — tap a realm:\n' + rows.map((r, i) =>
      `${i + 1}. *${realmName(db, r.scope, ctx.chat)}* — wallet ₦${r.wallet.toLocaleString()} · bank ₦${r.bank.toLocaleString()} · Lv ${r.level}` +
      (r.realm !== null ? ` · Galaxy realm ${r.realm}` : '') +
      `\n   ${trustWords(isTrustedScope(db, r.scope))}`).join('\n') +
      '\nTap below to preview the import (nothing moves until you confirm). Passport view: .myaccounts',
      { buttons: rows.map((r, i) => r.scope === here ? null
          : { label: `⬇ ${i + 1}. ${realmName(db, r.scope).slice(0, 24)}`,
              id: `.importaccount from ${i + 1}` }).filter(Boolean).slice(0, 4), exactButtons: true });
  }
  if (sub === 'revert') {
    const rec = db.importRevert?.[ctx.chat]?.[id];
    if (!rec || Date.now() - rec.at > 24 * 3600e3)
      return R('No revert available (24h window after import).');
    const scope = scopeFor(db, ctx.chat, ctx.isGroup);
    if (rec.sourcePrev && rec.source && db.scopes?.[rec.source]?.users?.[id])
      return R('🛡️ Revert refused — the source slot was reoccupied within 24h; reverting would overwrite that new account. Nothing changed.');
    if (plainObj(db.userLinks) && plainObj(db.userLinks[scope]))
      delete db.userLinks[scope][id];
    if (rec.prevExists === false) delete scopeUsers(db, scope)[id];
    else scopeUsers(db, scope)[id] = rec.prev;
    // Both-sides rollback (full audit): move/merge consumed the
    // source — revert recreates it exactly as it was.
    if (rec.sourcePrev && rec.source && db.scopes?.[rec.source])
      scopeUsers(db, rec.source)[id] = rec.sourcePrev;
    delete db.importRevert[ctx.chat][id];
    audit(db, { chat: ctx.chat, by: id, action: 'revert', source: rec.source });
    return R('↩️ Import reverted — previous account in this realm restored.');
  }
  if (sub === 'approve') { // admin approves queued import
    if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only.');
    const target = ctx.mentions[0];
    const pend = db.importApprovals?.[ctx.chat]?.[target];
    if (!pend) return R('No pending import for that user.');
    pend.approved = true;
    return R(`✅ Approved. @${target.split('@')[0]} — tap .importaccount and pick your realm to finish the import.`,
      { mentions: [target] });
  }
  if (sub !== 'from') return R('Usage: .importaccount list|from <realm> confirm|revert|approve @user');
  const source = resolveSource(db, id, ctx.args[1] || '');
  const merging = ctx.args.includes('merge');
  const confirmed = ctx.args.includes('confirm') || merging;
  const targetScope = scopeFor(db, ctx.chat, ctx.isGroup);
  if (source === targetScope) return R('That is already this realm.');
  const srcUser = db.scopes?.[source]?.users?.[id];
  if (!srcUser) return R('No account in that realm (deleted or never played). Tap .importaccount to pick from your realms.');
  const pol = ctx.isGroup ? importPolicy(db, ctx.chat)
    : { mode: 'allowed', transfer: 'copy', cap: 0, cooldownDays: 30 }; // DM picker -> Arena
  if (pol.mode === 'fresh')
    return R('🌱 This group is fresh-only — everyone starts equal here. Admins: .importpolicy allowed|cap|approval');
  if (pol.sourceFilter?.length && !pol.sourceFilter.includes(source))
    return R('🚫 That realm is not in this group\'s import filter.');
  const trustedSrc = source === ARENA || Object.values(db.realmLinks || {}).includes(source);
  if (targetScope === ARENA && !trustedSrc && !ctx.isTrueOwner)
    return R('🛡️ That is a standalone realm — its money cannot move up into Arena (stops fake-money printing). It can still import into other groups.');
  if ((srcUser.debt || 0) > 0)
    return R('🔒 Debt lock: settle debt in the source realm before importing.');
  if (srcUser.last?.clash && Date.now() - srcUser.last.clash < 3600e3 && pol.transfer === 'move')
    return doorReply(`🔒 *Combat lock* — your last clash was recent, and a move import ` +
      `carries the whole account across, so it waits ${waitText(srcUser.last.clash + 3600e3 - Date.now())} ` +
      `more (1h bouncing-whale defense: no fighting, then vanishing with the loot). ` +
      `Your realms and balances meanwhile:`,
      [{ label: '🪪 My accounts', id: '.myaccounts', why: 'Every realm you hold' },
       { label: '💰 Wallet', id: '.wallet', why: 'What stands here now' }],
      '🔒 Combat lock doors');
  // Cooldown: one import per group per cooldown window, survives rejoin.
  db.imports ??= {}; db.imports[ctx.chat] ??= {};
  const last = db.imports[ctx.chat][id];
  if (last && Date.now() - last < (pol.cooldownDays || 30) * 864e5)
    return doorReply(`⏳ *Import cooldown* — this group already took your import, and the ` +
      `law is one import per group per ${pol.cooldownDays || 30}d window, so the next ` +
      `door opens in ${waitText(last + (pol.cooldownDays || 30) * 864e5 - Date.now())}. ` +
      `The account you brought keeps playing meanwhile:`,
      [{ label: '🪪 My accounts', id: '.myaccounts', why: 'Every realm you hold' },
       { label: '💰 Wallet', id: '.wallet', why: 'What stands here now' }],
      '⏳ Import doors');
  if (pol.mode === 'approval') {
    db.importApprovals ??= {}; db.importApprovals[ctx.chat] ??= {};
    const pend = db.importApprovals[ctx.chat][id];
    if (!pend?.approved) {
      db.importApprovals[ctx.chat][id] = { source, at: Date.now(), approved: false };
      audit(db, { chat: ctx.chat, by: id, action: 'approval-request', source });
      return R('🛂 Import needs admin approval — request queued. Admin: .importaccount approve @you');
    }
  }
  if (merging && pol.transfer === 'link')
    return R('🛡️ Merge under a link policy refused — a live link is not a merge and will not be reported as one. Admin: .importpolicy allowed copy, then merge. Nothing imported.');
  if (!confirmed) {
    const n = listAccounts(db, id).findIndex(r => r.scope === source) + 1;
    const sim = applyImportCap(structuredClone(srcUser), pol.mode==='cap'?pol.cap:0);
    return R(`🌌 Import *${realmName(db, source)}* account (wallet ₦${(srcUser.wallet||0).toLocaleString()}, Lv ${srcUser.level||1}) ` +
      `into this realm via ${pol.transfer}${pol.cap ? `, capped ₦${pol.cap.toLocaleString()}` : ''}?\n` +
      `Computed result: wallet ₦${(sim.wallet||0).toLocaleString()} · bank ₦${(sim.bank||0).toLocaleString()} · safe ₦${(sim.safe||0).toLocaleString()} · Lv ${sim.level||1} · power value ₦${importPowerValue(sim).toLocaleString()}${pol.cap?` / cap ₦${pol.cap.toLocaleString()}`:''}. Galaxy/business/debt previewed, never silently overwritten.\n` +
      `This replaces your account here (24h revert). Tap confirm to move it.`,
      { buttons: [{ label: '✅ Confirm import', id: `.importaccount from ${n} confirm` },
                  { label: '🪪 My accounts', id: '.myaccounts' }] });
  }
  if (pol.transfer === 'link' && pol.mode === 'cap' && pol.cap > 0 && !merging)
    return R('🛡️ Link transfer cannot honour a cap — a live linked account would bypass it. Admin: .importpolicy cap copy (capped snapshot) or remove the cap for link. Nothing imported.');
  // Execute
  db.importRevert ??= {}; db.importRevert[ctx.chat] ??= {};
  const prevRaw = scopeUsers(db, targetScope)[id];
  const prev = structuredClone(prevRaw || ctx.u);
  const sourcePrev = (pol.transfer === 'move' || merging)
    ? structuredClone(srcUser) : null;
  db.importRevert[ctx.chat][id] = { prev, prevExists: !!prevRaw, sourcePrev, at: Date.now(), source };
  if (pol.transfer === 'link') {
    if (!plainObj(db.userLinks)) db.userLinks = {};
    if (!plainObj(db.userLinks[targetScope]))
      db.userLinks[targetScope] = {};
    db.userLinks[targetScope][id] = source;
  } else {
    const copy = structuredClone(srcUser);
    // Taint never travels: owner-granted/non-exportable money stays
    // in its realm (exportableWallet was defined but never called).
    copy.wallet = Math.max(0, (copy.wallet || 0) - (copy.tainted || 0) - (copy.nonExportable || 0));
    copy.tainted = 0; copy.nonExportable = 0;
    copy.land = {}; copy.units = {}; // realm-local stays behind
    copy.shieldUntil = Date.now() + 24 * 3600e3; // arrival shield
    copy.importedFrom = source;
    if (pol.transfer === 'guest') {
      // Guest/visitor (audit): scaled presence, nothing exportable,
      // source untouched, expires — history stays home.
      const cashCap = 100000;
      copy.wallet = Math.min(copy.wallet || 0, cashCap);
      copy.bank = 0; copy.safe = 0;
      copy.level = Math.min(copy.level || 1, 10);
      copy.nonExportable = copy.wallet;
      copy.guestUntil = Date.now() + 7 * 864e5;
      copy.guestFrom = source;
    }
    if (pol.transfer === 'season') {
      // Season legacy (audit): identity/history/cosmetics travel,
      // world progression and money start fresh here.
      const keep = { name: copy.name, title: copy.title,
        titles: copy.titles, achievements: copy.achievements,
        patron: copy.patron };
      const fresh = structuredClone(prev || {});
      Object.assign(copy, fresh, keep, { wallet: 0, bank: 0, safe: 0,
        level: 1, xp: 0, items: {}, cars: {}, land: {}, units: {},
        importedFrom: source, seasonFrom: source,
        shieldUntil: Date.now() + 24 * 3600e3 });
      delete copy.jianghu;
    }
    if (merging) { // real merge: combine, source consumed below
      const dest = prev || {};
      copy.wallet = (dest.wallet || 0) + (copy.wallet || 0);
      copy.bank = (dest.bank || 0) + (copy.bank || 0);
      copy.safe = (dest.safe || 0) + (copy.safe || 0);
      copy.level = Math.max(dest.level || 1, copy.level || 1);
      copy.xp = Math.max(dest.xp || 0, copy.xp || 0);
      for (const k of ['items', 'cars', 'shards']) {
        copy[k] = { ...(dest[k] || {}) };
        for (const [iid, q] of Object.entries(copy[k] === dest[k] ? {} : (srcUser[k] || {})))
          copy[k][iid] = (copy[k][iid] || 0) + (Number(q) || 0);
      }
      copy.businesses = [...(dest.businesses||[]), ...(srcUser.businesses||[])].slice(0,50);
      copy.biz = [...(dest.biz||[]), ...(srcUser.biz||[])].slice(0,50);
      copy.debt = (dest.debt||0) + (srcUser.debt||0);
      if ((dest.jianghu?.realm||0) > (srcUser.jianghu?.realm||0)) copy.jianghu = structuredClone(dest.jianghu);
      copy.mergedFrom = source;
    }
    if (pol.mode === 'cap' && pol.cap > 0) applyImportCap(copy, pol.cap);
    if (pol.mode === 'cap' && pol.cap > 0)
      copy.nonExportable = Math.min(pol.cap, (copy.wallet || 0) + (copy.bank || 0));
    if (pol.transfer === 'move' || merging) {
      // Escrow: revalidate source unchanged, atomic transfer.
      const srcNow = db.scopes?.[source]?.users?.[id];
      if (!srcNow || importFingerprint(srcNow) !== importFingerprint(srcUser))
        return R('🛡️ Escrow revalidation failed — source changed, import aborted.');
      scopeUsers(db, targetScope)[id] = copy;
      delete db.scopes[source].users[id];
    } else scopeUsers(db, targetScope)[id] = copy;
  }
  db.imports[ctx.chat][id] = Date.now();
  if (db.importApprovals?.[ctx.chat]) delete db.importApprovals[ctx.chat][id];
  const opId = `imp${Date.now().toString(36)}${(db.importLog?.length||0)}`;
  audit(db, { chat: ctx.chat, by: id, action: 'import', source, opId,
    transfer: pol.transfer, mode: pol.mode });
  recordEvent(db, { type: 'migration.import', from: id,
    detail: `${merging ? 'merge' : pol.transfer} from ${source}`, correlationId: opId });
  return R(`🌌 ${merging ? 'Merged' : 'Imported'} from *${realmName(db, source)}* (${merging ? 'merge — source consumed' : pol.transfer}). Welcome — 24h revert restores both sides: .importaccount revert`,
    { buttons: ['.wallet', '.profile', '.myaccounts'] });
});
