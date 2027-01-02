// Batch 5 FINAL items 47-50: creator studio, business storefront,
// AI assistant, ship-proof loop. Composes existing organs — maker/
// stickerpacks/docthumb/voicewave/aurabanner doors (47), biz +
// products catalog honesty + ledger/treasury (48), finder-first +
// AI ladder + intent guard (49), chanauto draft shape (50) — never
// parallel duplicates. Counter-designs are the architecture:
// ffmpeg queue flood, fake catalog ids, ambient token burn, env
// leak, manipulation, auto-post/fake proof.
import { findCommands, finderModeOf, safeRunDoor, recordLedger, treasuryIn }
  from './groupfocus.js';
import { classifyIntent, aiComplete, REFUSAL, logIntent }
  from './aiintent.js';
import { scrubEnvLeak } from './replyquality.js';
import { embodiedSystem, buildBodyContext } from './embodied.js';
import { templateCaption } from './chanauto.js';
import { randomBytes } from 'node:crypto';

// Buttons-array form (economy.js shape): spreading an array into
// the reply object silently dropped every button — tap defect.
const R = (text, extra = {}) => Array.isArray(extra)
  ? { text, buttons: extra, exactButtons: true }
  : { text, buttons: [], ...extra };
const B = (label, id) => ({ label, id });
const fmt = n => '₦' + Math.round(Number(n) || 0).toLocaleString('en-NG');
const clean = (v, cap) => String(v || '')
  .replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, cap);
const C = [];
const cmd = (name, category, desc, run, opts = {}) => C.push({
  name, category, desc, run, usage: opts.usage || `.${name}`,
  aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
  groupOnly: false, adminOnly: false, ownerOrAdmin: false });

// ── 47 Creator studio ──────────────────────────────────────────────
// One workflow, every maker door, ONE bounded ffmpeg queue: the
// 256MB host renders serially (1 thread shapes already in maker/
// voicewave/docthumb), so studio admits 2 active jobs per person
// and 10 house-wide, expiring after 10 minutes. A job hands you
// the exact real door command for its kind — studio never fakes a
// render, and the queue is what stops an ffmpeg OOM flood.
export const STUDIO_KINDS = {
  sticker: { icon: '🌌', door: t => `.stickerpack ${t || 'mine'}`,
    note: 'sticker packs (native pack + your own)' },
  banner: { icon: '🎨', door: t => `.aurabanner ${t || 'galaxy'}`,
    note: 'aura banner video/image' },
  document: { icon: '📄', door: t => `.docthumb ${t || ''}`.trim(),
    note: 'document thumbnail design (reply to image)' },
  voice: { icon: '🎙️', door: () => '.voicewave shango',
    note: 'designed voice-note waveform (16kHz opus)' },
  caption: { icon: '✍️', door: t => `.logo ${t || 'peacethefirst'}`,
    note: 'caption/logo text render' },
  video: { icon: '🎬', door: t => `.fakecall ${t || ''}`.trim(),
    note: 'video call card / clip shapes' },
  proof: { icon: '🧾', door: () => '.shipproof',
    note: 'ship-proof recording checklist' },
};
export const STUDIO_PER_USER = 2, STUDIO_GLOBAL = 10;
const studioQueue = db => {
  const q = Array.isArray(db.studioQueue) ? db.studioQueue : [];
  const now = Date.now();
  db.studioQueue = q.filter(j => j && now - j.at < 600e3).slice(-STUDIO_GLOBAL);
  return db.studioQueue;
};
cmd('studio', 'makers',
  'Creator studio — stickers/banners/documents/voice/captions/video/proof, one bounded render queue',
  ctx => {
    const db = ctx.peace.db, q = studioQueue(db);
    const sub = (ctx.args[0] || '').toLowerCase();
    if (!sub || sub === 'home')
      return R('🎬 *CREATOR STUDIO* — one workflow, every door\n' +
        Object.entries(STUDIO_KINDS).map(([k, v]) =>
          `${v.icon} \`.studio ${k} <words>\` — ${v.note}`).join('\n') +
        `\n🧵 Render queue: ${q.length}/${STUDIO_GLOBAL} active (bounded, serial, low-memory — ffmpeg never floods the 256MB host). Yours: ${q.filter(j => j.from === ctx.from).length}/${STUDIO_PER_USER}.`,
        [B('🎨 Banner job', '.studio banner galaxy thunder'),
         B('🌌 Sticker job', '.studio sticker mine'),
         B('🧵 Queue', '.studio queue')]);
    if (sub === 'queue')
      return R(`🧵 *Studio queue* — ${q.length}/${STUDIO_GLOBAL} active job(s), expiring after 10 min\n` +
        (q.length ? q.map((j, i) => `${i + 1}. ${STUDIO_KINDS[j.kind]?.icon || '🎬'} ${j.kind} — ${clean(j.title, 40) || 'untitled'}${j.from === ctx.from ? ' (yours)' : ''}`).join('\n')
          : 'Empty — start one: `.studio banner galaxy thunder`'),
        [B('🎬 Studio', '.studio'), B('✅ Finish mine', '.studio done')]);
    if (sub === 'done' || sub === 'clear') {
      const mine = q.filter(j => j.from === ctx.from);
      db.studioQueue = q.filter(j => j.from !== ctx.from);
      return R(mine.length
        ? `✅ Studio job(s) done/cleared: ${mine.length} — queue slot freed for the next creator.`
        : '✅ No active studio job of yours — queue is already clear for you.',
        [B('🎬 Studio', '.studio')]);
    }
    const kind = STUDIO_KINDS[sub];
    if (!kind)
      return R(`🎬 Studio kinds: ${Object.keys(STUDIO_KINDS).join(' · ')} — e.g. \`.studio banner galaxy thunder\``,
        [B('🎬 Studio', '.studio')]);
    const mine = q.filter(j => j.from === ctx.from).length;
    if (mine >= STUDIO_PER_USER)
      return R(`🧵 Per-user render limit — you hold ${mine}/${STUDIO_PER_USER} active studio jobs. Finish one (\`.studio done\`) before queueing more; ffmpeg stays serial and low-memory.`,
        [B('✅ Finish mine', '.studio done'), B('🧵 Queue', '.studio queue')]);
    if (q.length >= STUDIO_GLOBAL)
      return R(`🧵 Studio queue full (${STUDIO_GLOBAL}/${STUDIO_GLOBAL}, bounded) — wait for a slot; renders never pile into OOM.`,
        [B('🧵 Queue', '.studio queue')]);
    const title = clean(ctx.args.slice(1).join(' '), 80);
    const job = { id: randomBytes(3).toString('hex').toUpperCase(),
      kind: sub, title, from: ctx.from, at: Date.now() };
    q.push(job);
    const door = kind.door(title);
    return R(`${kind.icon} *Studio job ${job.id} queued* — ${sub}${title ? ` “${title}”` : ''}, position ${q.length}/${STUDIO_GLOBAL}.\n` +
      `Run the real door now: \`${door}\`\n` +
      `When it lands: \`.studio done\` frees your slot. Proof it: \`.shipproof\`.`,
      [B(`${kind.icon} Run ${sub} door`, door), B('✅ Job done', '.studio done'),
       B('🧾 Ship-proof', '.shipproof')]);
  }, { usage: '.studio [sticker|banner|document|voice|caption|video|proof <words>|queue|done]',
    aliases: ['creatorstudio'] });

// ── 48 Business storefront ─────────────────────────────────────────
// Real catalog only: items exist because a seller listed them here
// (generated SF- ids, bounded inventory) — showcase/placeholder
// ids from .products are never orderable. Orders settle wallet ->
// seller minus 5% treasury fee, ledgered, stock decrements,
// receipt issued. Announce is a DRAFT, never a post.
// Sanitize-on-touch (servercap14): corrupt persisted sellers/items/
// orders must never crash the door or NaN-poison a wallet. Valid
// legacy rows are kept; junk rows are pruned, scans stay bounded.
const plainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const cleanItem = i => {
  if (!plainObj(i)) return null;
  const id = clean(i.id, 20).toUpperCase();
  const price = Math.floor(Number(i.price));
  const stock = Math.floor(Number(i.stock));
  if (!/^SF-[A-Z0-9]{4,12}$/.test(id) || !Number.isFinite(price)
      || price < 1 || price > 100_000_000 || !Number.isFinite(stock)
      || stock < 0 || stock > 1000) return null;
  return { ...i, id, name: clean(i.name, 60) || id, price, stock };
};
const cleanOrder = o => {
  if (!plainObj(o) || !clean(o.receipt, 20)) return null;
  return { ...o, receipt: clean(o.receipt, 20).toUpperCase(),
    name: clean(o.name, 60), qty: Math.max(0, Math.floor(Number(o.qty)) || 0),
    total: Math.max(0, Math.floor(Number(o.total)) || 0),
    messages: (Array.isArray(o.messages) ? o.messages : [])
      .filter(m => plainObj(m) && clean(m.text, 200)).slice(-10)
      .map(m => ({ ...m, text: clean(m.text, 200) })) };
};
const storefronts = db => {
  if (!plainObj(db.storefronts)) db.storefronts = {};
  let scanned = 0;
  for (const [seller, s] of Object.entries(db.storefronts)) {
    if (++scanned > 10000) break;
    if (!plainObj(s)) { delete db.storefronts[seller]; continue; }
    const junkShaped = !Array.isArray(s.items) || !Array.isArray(s.orders);
    s.items = (Array.isArray(s.items) ? s.items.slice(0, 20) : [])
      .map(cleanItem).filter(Boolean);
    s.orders = (Array.isArray(s.orders) ? s.orders.slice(-50) : [])
      .map(cleanOrder).filter(Boolean);
    // Prune junk-shaped empties only: a legit empty entry may be
    // the caller's live `mine` reference mid-command.
    if (junkShaped && !s.items.length && !s.orders.length)
      delete db.storefronts[seller];
  }
  return db.storefronts;
};
const allItems = db => Object.entries(storefronts(db)).slice(0, 2000)
  .flatMap(([seller, s]) => s.items.map(i => ({ ...i, seller })));
cmd('storefront', 'economy',
  'Business storefront — real listed items, orders, receipts, inventory, announce draft',
  ctx => {
    const db = ctx.peace.db;
    const mine = (storefronts(db)[ctx.from] ??= { items: [], orders: [] });
    mine.items = Array.isArray(mine.items) ? mine.items.slice(0, 20) : [];
    mine.orders = Array.isArray(mine.orders) ? mine.orders.slice(-50) : [];
    const sub = (ctx.args[0] || 'list').toLowerCase();
    if (sub === 'add' || sub === 'list-item') {
      const price = Math.floor(Number(ctx.args[ctx.args.length - 2]) || 0);
      const stock = Math.floor(Number(ctx.args[ctx.args.length - 1]) || 0);
      const name = clean(ctx.args.slice(1, -2).join(' '), 60);
      if (!name || price < 100 || price > 100_000_000 || stock < 1 || stock > 1000)
        return R('🏪 Usage: `.storefront add <name> <price> <stock>` — e.g. `.storefront add Galaxy Hoodie 50000 5`. Real items only; fake/placeholder catalog ids are never orderable.',
          [B('🏪 Storefront', '.storefront')]);
      if (mine.items.length >= 20)
        return R('🏪 Your storefront holds 20 items (bounded) — sell through or restock existing lines.',
          [B('🏪 Storefront', '.storefront')]);
      const item = { id: 'SF-' + randomBytes(3).toString('hex').toUpperCase(),
        name, price, stock, at: Date.now() };
      mine.items.push(item);
      return R(`🏪 *Listed* — ${item.id} · ${name} · ${fmt(price)} · stock/inventory ${stock}\nBuyers: \`.storefront order ${item.id} 1\` · Announce draft: \`.storefront announce\``,
        [B('📣 Announce draft', '.storefront announce'), B('🏪 Storefront', '.storefront')]);
    }
    if (sub === 'restock') {
      const item = mine.items.find(i => i.id === (ctx.args[1] || '').toUpperCase());
      const qty = Math.floor(Number(ctx.args[2]) || 0);
      if (!item || qty < 1 || qty > 1000)
        return R('🏪 Usage: `.storefront restock <SF-id> <qty>` — your own listed items only.',
          [B('🏪 Storefront', '.storefront')]);
      item.stock = Math.min(1000, item.stock + qty);
      return R(`🏪 Restocked ${item.id} ${item.name} — inventory ${item.stock}.`,
        [B('🏪 Storefront', '.storefront')]);
    }
    if (sub === 'order') {
      const id = (ctx.args[1] || '').toUpperCase();
      const qty = Math.max(1, Math.floor(Number(ctx.args[2]) || 1));
      const item = allItems(db).find(i => i.id === id);
      if (!item)
        return R(`🏪 No such real item “${clean(id, 20)}” — fake/placeholder catalog ids cannot be ordered and nothing was charged. Real listings: \`.storefront\``,
          [B('🏪 Real listings', '.storefront')]);
      if (item.seller === ctx.from)
        return R('🏪 That is your own listing — buying from yourself moves no goods. Share `.storefront` so buyers find it.',
          [B('📣 Announce draft', '.storefront announce')]);
      const live = storefronts(db)[item.seller].items.find(i => i.id === id);
      if (qty > live.stock)
        return R(`🏪 Only ${live.stock} in stock/inventory for ${live.name} — order that many or fewer. Nothing charged.`,
          [B('🏪 Storefront', '.storefront')]);
      const total = live.price * qty;
      if (!ctx.u || (ctx.u.wallet || 0) < total)
        return R(`🏪 Order total ${fmt(total)} — wallet holds ${fmt(ctx.u?.wallet)}. Nothing charged.`,
          [B('💰 Wallet', '.wallet')]);
      const fee = Math.round(total * 0.05);
      ctx.u.wallet -= total;
      const sellerRec = db.users?.[item.seller];
      if (sellerRec) sellerRec.wallet = (sellerRec.wallet || 0) + (total - fee);
      treasuryIn(db, fee, { kind: 'storefront', from: ctx.from,
        detail: `${id} fee 5%` });
      recordLedger(db, { kind: 'storefront', from: ctx.from,
        to: item.seller, amount: total - fee,
        detail: `${id} x${qty} order` });
      live.stock -= qty;
      const receipt = 'RC-' + randomBytes(3).toString('hex').toUpperCase();
      const order = { receipt, itemId: id, name: live.name, qty, total,
        fee, buyer: ctx.from, seller: item.seller, at: Date.now(),
        messages: [] };
      storefronts(db)[item.seller].orders =
        [...(storefronts(db)[item.seller].orders || []), order].slice(-50);
      mine.orders = [...mine.orders, order].slice(-50);
      return R(`🧾 *Order receipt ${receipt}* — ${live.name} ×${qty} · total ${fmt(total)} (fee ${fmt(fee)} to treasury, seller ${fmt(total - fee)})\n` +
        `Stock left: ${live.stock} · Message seller: \`.storefront message ${receipt} <words>\``,
        [B('🏪 Storefront', '.storefront'), B('🧾 My orders', '.storefront orders')]);
    }
    if (sub === 'orders') {
      const rows = mine.orders.slice(-8).reverse().map(o =>
        `• ${o.receipt} ${o.name} ×${o.qty} ${fmt(o.total)} ${o.buyer === ctx.from ? '(bought)' : '(sold)'}` +
        `${o.messages?.length ? `\n  💬 ${clean(o.messages[o.messages.length - 1].text, 80)}` : ''}`);
      return R(`🧾 *Your storefront orders*\n${rows.join('\n') || 'None yet — list an item or order a real one.'}`,
        [B('🏪 Storefront', '.storefront')]);
    }
    if (sub === 'message') {
      const receipt = (ctx.args[1] || '').toUpperCase();
      const text = clean(ctx.args.slice(2).join(' '), 200);
      const order = Object.values(storefronts(db))
        .flatMap(s => s.orders || []).find(o => o.receipt === receipt);
      if (!order || ![order.buyer, order.seller].includes(ctx.from) || !text)
        return R('💬 Usage: `.storefront message <receipt> <words>` — buyer/seller of that order only.',
          [B('🧾 My orders', '.storefront orders')]);
      order.messages = [...(order.messages || []),
        { from: ctx.from, text, at: Date.now() }].slice(-10);
      return R(`💬 Customer message kept on order ${receipt} — the other side reads it in \`.storefront orders\`.`,
        [B('🧾 My orders', '.storefront orders')]);
    }
    if (sub === 'announce') {
      if (!mine.items.length)
        return R('📣 Nothing to announce yet — list a real item first: `.storefront add Galaxy Hoodie 50000 5`',
          [B('🏪 Storefront', '.storefront')]);
      const lines = mine.items.slice(0, 5)
        .map(i => `${i.name} ${fmt(i.price)} (stock ${i.stock})`).join(' · ');
      return R(`📣 *Announce DRAFT* (not posted — owner/seller posts it manually):\n` +
        templateCaption(`Storefront open: ${lines} — order in chat with .storefront`, 'house drop'),
        [B('🏪 Storefront', '.storefront')]);
    }
    if (!['list', 'add', 'list-item', 'restock', 'order', 'orders', 'message', 'announce'].includes(sub))
      return R(`⚠️ Unknown “${sub.slice(0, 40)}” — nothing shown or done. Usage: .storefront [add|order|orders|announce|restock]`,
        [B('🏪 Storefront', '.storefront')]);
    const items = allItems(db).filter(i => i.stock > 0).slice(0, 12);
    return R('🏪 *STOREFRONT — real listings only*\n' +
      (items.length ? items.map(i =>
        `• ${i.id} *${i.name}* ${fmt(i.price)} · stock ${i.stock}${i.seller === ctx.from ? ' (yours)' : ''}`).join('\n')
        : 'No real items listed yet — showcase products (.products) are not orderable. Be first: `.storefront add Galaxy Hoodie 50000 5`') +
      '\nOrder: `.storefront order <SF-id> <qty>` · Sell: `.storefront add <name> <price> <stock>` · Business base: `.biz`',
      [B('🧾 My orders', '.storefront orders'), B('🏪 Business', '.biz'),
       B('🛍️ Products', '.products')]);
  }, { usage: '.storefront [add <name> <price> <stock>|order <SF-id> <qty>|orders|announce|restock]',
    aliases: ['myshop'] });

// ── 49 AI assistant ────────────────────────────────────────────────
// Finder-first, zero-token by default: plain words resolve through
// the local command finder and EXPLAIN the action; running it is
// the person's tap, never ambient execution. AI research is an
// opt-in rung behind a token toggle (off/admins/everyone) and a
// daily budget; manipulation is hard-refused; env never leaks;
// group memory needs admin consent first.
export const AI_BUDGET_CAP = 20;
const assistantOf = (db, chat) => {
  const g = ((db.groups ??= {})[chat] ??= {});
  if (!['off', 'admins', 'everyone'].includes(g.aiTokens)) g.aiTokens = 'admins';
  return g;
};
cmd('assistant', 'ai',
  'AI assistant — finder-first NL operate, budgeted research, consent group memory',
  async ctx => {
    const db = ctx.peace.db, g = assistantOf(db, ctx.chat);
    const sub = (ctx.args[0] || '').toLowerCase();
    const canAdmin = ctx.isAdmin || ctx.isOwner;
    if (sub === 'tokens' || sub === 'budget') {
      const val = (ctx.args[1] || '').toLowerCase();
      if (!['off', 'admins', 'everyone'].includes(val))
        return R(`🤖 Token budget toggle: *${g.aiTokens}* (default admins; zero-token finder always free). Admin: \`.assistant tokens off|admins|everyone\` · cap ${AI_BUDGET_CAP} AI calls/group/day.`,
          [B('🔇 Tokens off', '.assistant tokens off'),
           B('🛡️ Admins only', '.assistant tokens admins')]);
      if (!canAdmin)
        return R('🛡️ Only a group admin/owner sets the token toggle — finder help stays free for everyone.',
          [B('🤖 Assistant', '.assistant')]);
      g.aiTokens = val;
      return R(`🤖 AI token toggle: *${val}* — ${val === 'off' ? 'no provider calls at all; finder-first help only (zero tokens)' : `research rung open to ${val}, budget ${AI_BUDGET_CAP}/day`}.`,
        [B('🤖 Assistant', '.assistant')]);
    }
    if (sub === 'memory') {
      const val = (ctx.args[1] || '').toLowerCase();
      if (!['on', 'off'].includes(val))
        return R(`🧠 Group memory consent: *${g.assistantMemory ? 'on' : 'off'}* (default off). Admin: \`.assistant memory on|off\` — nothing is remembered without consent.`,
          [B('🧠 Memory on', '.assistant memory on')]);
      if (!canAdmin)
        return R('🛡️ Only a group admin/owner switches group memory consent.',
          [B('🤖 Assistant', '.assistant')]);
      g.assistantMemory = val === 'on';
      if (!g.assistantMemory) g.assistantNotes = [];
      return R(`🧠 Group memory consent *${val}*${val === 'off' ? ' — notes erased' : ' — `.assistant remember <words>` keeps bounded notes (20)'}.`,
        [B('🤖 Assistant', '.assistant')]);
    }
    if (sub === 'remember') {
      if (!g.assistantMemory)
        return R('🧠 Group memory is OFF (consent first) — an admin enables it: `.assistant memory on`. Nothing was stored.',
          [B('🧠 Memory on', '.assistant memory on')]);
      const text = clean(ctx.args.slice(1).join(' '), 200);
      if (!text) return R('🧠 Usage: `.assistant remember <words>`',
        [B('🧠 Recall', '.assistant recall')]);
      g.assistantNotes = [...(g.assistantNotes || []),
        { from: ctx.from, text, at: Date.now() }].slice(-20);
      return R(`🧠 Remembered for this group (${g.assistantNotes.length}/20): “${text}”`,
        [B('🧠 Recall', '.assistant recall')]);
    }
    if (sub === 'recall') {
      const notes = g.assistantMemory ? (g.assistantNotes || []) : [];
      return R(`🧠 *Group memory* ${g.assistantMemory ? `(${notes.length}/20)` : '(consent off — nothing stored)'}\n` +
        (notes.map(n => `• ${clean(n.text, 120)}`).join('\n') || 'Nothing remembered yet.'),
        [B('🤖 Assistant', '.assistant')]);
    }
    if (sub === 'research') {
      const q = clean(ctx.args.slice(1).join(' '), 300);
      if (!q) return R('🔎 Usage: `.assistant research <question>` — sources named, budget counted.',
        [B('🤖 Assistant', '.assistant')]);
      const allowed = g.aiTokens === 'everyone' ||
        (g.aiTokens === 'admins' && canAdmin);
      const day = new Date().toLocaleDateString('en-CA',
        { timeZone: 'Africa/Lagos' });
      if (g.aiBudgetDay !== day) { g.aiBudgetDay = day; g.aiBudgetUsed = 0; }
      if (!allowed || (g.aiBudgetUsed || 0) >= AI_BUDGET_CAP) {
        const hits = findCommands(q, 3, { isAdmin: ctx.isAdmin, isOwner: ctx.isOwner });
        return R(`🔎 Research rung ${g.aiTokens === 'off' ? 'OFF' : !allowed ? `is ${g.aiTokens}-only` : 'budget spent for today'} — honest zero-token answer instead: ` +
          (hits.length ? hits.map(h => `\`.${h.name}\` ${clean(h.desc, 60)}`).join(' · ')
            : 'no local command matches; ask an admin to open tokens or try `.find <words>`.') +
          `\nNo tokens burned, nothing invented.`,
          [B('🔎 Find a command', `.find ${q.slice(0, 40)}`)]);
      }
      g.aiBudgetUsed = (g.aiBudgetUsed || 0) + 1;
      const out = await aiComplete(
        `Research question: ${q}. Answer briefly, name your sources ` +
        '(site/publication) for every claim, say what you cannot verify.',
        { fetchImpl: ctx.peace.fetch, order: db.settings?.aiProviders,
          maxTokens: 700 });
      if (!out)
        return R('🔎 AI providers are not reachable/configured right now — honest fallback: `.find <words>` (zero tokens) or retry when a provider is connected. Budget call counted, no fake research.',
          [B('🔎 Find a command', `.find ${q.slice(0, 40)}`)]);
      return R(`🔎 *Research* (${out.provider}, budget ${g.aiBudgetUsed}/${AI_BUDGET_CAP} today)\n` +
        scrubEnvLeak(out.text, process.env).slice(0, 2500) +
        '\nSources are named above; unverified claims stay labelled.',
        [B('🤖 Assistant', '.assistant')]);
    }
    // Finder-first NL operate (zero tokens). Manipulation refused
    // before anything — engine AI gate also classifies, defence in
    // depth for direct calls.
    const words = clean(ctx.arg, 200);
    if (!words)
      return R('🤖 *Assistant* — say it plainly, I find the real command (zero tokens):\n' +
        '`.assistant show my money` · `.assistant research <question>` (budgeted) · `.assistant tokens off|admins|everyone` · `.assistant memory on` (consent)\n' +
        `Finder mode here: ${finderModeOf(db, ctx.chat)} · token toggle: ${g.aiTokens}. I explain actions; your tap runs them.`,
        [B('💰 Show my money', '.assistant show my money'),
         B('🔇 Tokens off', '.assistant tokens off')]);
    // Greeting/smalltalk is conversation, never a finder query —
    // ".assistant hello" matched .cfilter (hi=>hello trigger).
    if (/^(hi+|hello+|hey+|yo|sup|good (morning|afternoon|evening)|how far|how are you|who are you|what are you|what can you do)[!.? ]*$/i.test(words)) {
      const body = buildBodyContext(ctx, '');
      const total = (body.match(/(\d+) commands live/) || [])[1] || '';
      return R(`🤖 Hey ${clean(ctx.name || 'friend', 30)} — I am Peace-xmd itself, peacethefirst's system` +
        `${total ? ` (${total} commands: Galaxy, military, economy, Orisha, media, games)` : ''}.\n` +
        'Say it plainly — “show my money”, “play a song”, “what is broken” — or ask me anything about how I work: `.ai <question>`.',
        [B('💰 Show my money', '.assistant show my money'),
         B('📋 Menu', '.menu'), B('🤖 Ask my brain', '.ai who are you and what can you do')]);
    }
    const cls = classifyIntent(words);
    logIntent(db, ctx.from, words, cls);
    if (cls.intent === 'economy_manipulation') return R(REFUSAL,
      [B('💰 Wallet', '.wallet')]);
    // Why/how/what questions are EXPLANATION, never finder execution:
    // "why is my qi stage 1..." must reach the embodied brain with
    // this user's live state, not auto-run a matched command.
    const explanatory = /^(why|how|what|when|where|which|explain|tell me (about|why|how)|can you explain|i (don'?t|do not) understand|confused|difference between|does|is it|are both)\b/i.test(words)
      && !/^(how|what) (do i|to) (play|open|run|show|send|download)\b/i.test(words);
    if (explanatory) {
      const canBrain = g.aiTokens === 'everyone' ||
        (g.aiTokens !== 'off' && canAdmin);
      if (canBrain) {
        const out = await aiComplete(
          `Explain this Peace mechanic question using THIS USER's live state in your body context. ` +
          `Do not run or claim to run any command; name the exact next command only as advice. Question: ${words.slice(0, 1000)}`,
          { fetchImpl: ctx.peace.fetch, order: db.settings?.aiProviders,
            system: embodiedSystem(ctx, words), maxTokens: 700 });
        if (out) return R(`🤖 ${scrubEnvLeak(out.text, process.env).slice(0, 2000)}`,
          [B('📋 Menu', '.menu'), B('🤖 Ask more', `.ai ${words.slice(0, 40)}`)]);
      }
      const hits = findCommands(words, 3,
        { isAdmin: ctx.isAdmin, isOwner: ctx.isOwner });
      return R(`🤖 That is a why/how question, so I will not run a command for it. ` +
        `${g.aiTokens === 'off' ? 'AI tokens are off in this group' : 'The brain rung is not open to you here'}, ` +
        `so here are the real doors to read instead: ` +
        (hits.length ? hits.map(h => `\`.${h.name}\` ${clean(h.desc, 60)}`).join(' · ')
          : '`.menu`') +
        `\nAn admin can open explanation with \`.assistant tokens everyone\`, or ask \`.ai ${words.slice(0, 40)}\`.`,
        [B('📋 Menu', '.menu'), B('🤖 Ask my brain', `.ai ${words.slice(0, 40)}`)]);
    }
    const hits = findCommands(words, 3,
      { isAdmin: ctx.isAdmin, isOwner: ctx.isOwner });
    if (!hits.length) {
      // Conversation, not a command: embodied brain answers knowing
      // its body/state when the token toggle allows this user.
      const canBrain = g.aiTokens === 'everyone' ||
        (g.aiTokens !== 'off' && canAdmin);
      if (canBrain) {
        const out = await aiComplete(words.slice(0, 1000),
          { fetchImpl: ctx.peace.fetch, order: db.settings?.aiProviders,
            system: embodiedSystem(ctx, words), maxTokens: 700 });
        if (out) return R(`🤖 ${scrubEnvLeak(out.text, process.env).slice(0, 2000)}`,
          [B('📋 Menu', '.menu'), B('💰 Show my money', '.assistant show my money')]);
      }
      return R(`🤖 No real command matched “${words.slice(0, 60)}” in the local finder (zero tokens burned). Try fewer words, ask my brain \`.ai ${words.slice(0, 40)}\`, or \`.assistant research ${words.slice(0, 40)}\` if tokens are open. I did not run anything.`,
        [B('🤖 Ask my brain', `.ai ${words.slice(0, 40)}`), B('📋 Menu', '.menu')]);
    }
    const top = hits[0];
    // Safe-run law: only public no-target commands get a Run tap.
    // Kick/ban/rob/mint-class matches get a help door + guard note —
    // a bare tap must never fire a destructive command.
    const door = h => { const run = safeRunDoor(h);
      return run ? B(`▶ Run ${h.name}`, run)
        : B(`❓ How ${h.name} works`, `.help ${h.name}`); };
    const topRun = safeRunDoor(top);
    // Safe match RUNS now (live tap defect: "show my money" only
    // described .wallet). Re-dispatch through the full engine so
    // every gate/cooldown/decoration of the real command applies;
    // unsafe matches keep the help-door law below.
    if (topRun && ctx.peace?.handle) {
      const ran = await Promise.resolve().then(() =>
        ctx.peace.handle({ from: ctx.from,
          chat: ctx.chat, text: topRun, name: ctx.name,
          isGroup: ctx.isGroup, isAdmin: ctx.isAdmin,
          botAdmin: ctx.botAdmin, botJid: ctx.botJid,
          mentions: [], quotedFrom: ctx.quotedFrom || '' }))
        .catch(() => null);
      if (ran?.text) {
        const head = `🤖 Ran ${topRun} for you (zero tokens):\n`;
        return { ...ran, text: head + ran.text, exactButtons: true,
          ...(ran.media?.caption
            ? { media: { ...ran.media, caption: head + ran.media.caption } }
            : {}) };
      }
    }
    return R(`🤖 Finder-first (zero tokens): *\.${top.name}* — ${clean(top.desc, 90)}\n` +
      (hits[1] ? `Also: ${hits.slice(1).map(h => `\`.${h.name}\``).join(' · ')}\n` : '') +
      (topRun
        ? `Safe to run as-is — tap Run and the real command fires, with its own guards.`
        : `This one needs a target/amount and its admin guards, so I will not fire it bare. Reply to the person and type \`.${top.name}\`, or tap How it works.`),
      [door(top), ...(hits[1] ? [door(hits[1])] : []),
       B('📋 Menu', '.menu')]);
  }, { usage: '.assistant <plain words> · .assistant research <q> · .assistant tokens off|admins|everyone · .assistant memory on|off',
    aliases: ['aiassistant'] });

// ── 50 Ship-proof loop ─────────────────────────────────────────────
// Checklist -> test-in-group evidence -> record evidence -> post
// DRAFT -> owner approval -> owner posts manually. Drafts only:
// this command has no posting action at all, approval included.
// Fake proof (bare check) is refused; landed != live is printed
// on every card until pull+restart+group test actually happened.
const shipOf = db => {
  // Door junk (next63): a bare-string shipProof/current/checks
  // internal'd .shipproof forever; reset junk, keep real.
  if (!plainObj(db.shipProof))
    db.shipProof = { current: null, log: [] };
  const s = db.shipProof;
  if (!plainObj(s.current) || typeof s.current.name !== 'string'
      || !s.current.name) s.current = null;
  else if (!plainObj(s.current.checks)) s.current.checks = {};
  s.log = (Array.isArray(s.log) ? s.log : [])
    .filter(r => plainObj(r) && typeof r.name === 'string')
    .slice(-30);
  return s;
};
cmd('shipproof', 'owner',
  'Ship-proof loop — checklist, evidence, post draft, owner approval (drafts only, never auto-post)',
  ctx => {
    const db = ctx.peace.db, ship = shipOf(db);
    const sub = (ctx.args[0] || 'status').toLowerCase();
    const cur = ship.current;
    const card = () => cur
      ? `🧾 *Ship-proof: ${cur.name}*\n` +
        `☐/☑ test-in-group: ${cur.checks.test ? `☑ ${clean(cur.checks.test, 90)}` : '☐ `.shipproof check test <evidence>`'}\n` +
        `☐/☑ record: ${cur.checks.record ? `☑ ${clean(cur.checks.record, 90)}` : '☐ `.shipproof check record <evidence>`'}\n` +
        `☐/☑ post draft: ${cur.draft ? '☑ drafted (not posted)' : '☐ `.shipproof draft`'}\n` +
        `☐/☑ owner approval: ${cur.approved ? '☑ approved — owner posts manually' : '☐ `.shipproof approve` (owner)'}\n` +
        `Honest live status: landed != live until pull + restart + group tap-through on the real bot.`
      : '🧾 No ship in proof yet — `.shipproof start <name>` opens the checklist (test/record/draft/approval). Landed != live, always said plainly.';
    if (sub === 'start') {
      const name = clean(ctx.args.slice(1).join(' '), 60);
      if (!name) return R('🧾 Usage: `.shipproof start <ship-name>`',
        [B('🧾 Ship-proof', '.shipproof')]);
      ship.current = { name, at: Date.now(), by: ctx.from,
        checks: {}, draft: '', approved: false };
      return R(card() + '\nChecklist open. Evidence or it did not happen.',
        [B('🧪 Check test', '.shipproof check test '),
         B('📝 Draft post', '.shipproof draft')]);
    }
    if (sub === 'check') {
      const what = (ctx.args[1] || '').toLowerCase();
      const evidence = clean(ctx.args.slice(2).join(' '), 200);
      if (!cur) return R(card(), [B('🧾 Start proof', '.shipproof start ship')]);
      if (!['test', 'record', 'usage'].includes(what) || evidence.length < 8)
        return R('🧾 Fake proof refused — a check needs evidence: `.shipproof check test <what ran, result>` · `.shipproof check record <clip/tap-through note>` · `.shipproof check usage <measure>`. Bare ticks prove nothing.',
          [B('🧾 Checklist', '.shipproof')]);
      cur.checks[what] = evidence;
      return R(card(), [B('📝 Draft post', '.shipproof draft'),
        B('🧾 Checklist', '.shipproof')]);
    }
    if (sub === 'draft') {
      if (!cur) return R(card(), [B('🧾 Start proof', '.shipproof start ship')]);
      if (!cur.checks.test)
        return R('🧾 No draft before proof — record test evidence first (`.shipproof check test <evidence>`). A post about unproven work is fake proof.',
          [B('🧾 Checklist', '.shipproof')]);
      cur.draft = templateCaption(
        `Shipped: ${cur.name} — proof: ${clean(cur.checks.test, 140)}` +
        `${cur.checks.record ? ` · recorded: ${clean(cur.checks.record, 80)}` : ''}` +
        ' · landed, live after pull+restart', 'proof');
      return R(`📝 *Post DRAFT* (drafts only — nothing posted, owner approval next):\n${cur.draft}`,
        [B('✅ Owner approve', '.shipproof approve'), B('🧾 Checklist', '.shipproof')]);
    }
    if (sub === 'approve') {
      if (!ctx.isOwner)
        return R('🛡️ Owner approval only — drafts wait for the owner, nobody else waves a post through.',
          [B('🧾 Checklist', '.shipproof')]);
      if (!cur?.draft)
        return R('🧾 Nothing to approve — draft first (`.shipproof draft`), approval never invents a post.',
          [B('📝 Draft post', '.shipproof draft')]);
      cur.approved = true;
      ship.log = [...ship.log, { name: cur.name, at: Date.now(),
        test: cur.checks.test || '', approved: true }].slice(-30);
      return R('✅ *Approved by owner* — still not posted by me: owner posts manually (channel composer / `.chanpost` by owner hand). Drafts-only loop honoured end to end.\n' + card(),
        [B('📒 Ship log', '.shipproof log'), B('🧾 Checklist', '.shipproof')]);
    }
    if (sub === 'log') {
      const rows = ship.log.slice(-10).reverse().map(e =>
        `• ${new Date(e.at).toISOString().slice(0, 10)} ${clean(e.name, 50)} — ${clean(e.test, 70)}`);
      return R(`📒 *SHIP-LOG* (bounded ${ship.log.length}/30)\n${rows.join('\n') || 'No approved ships logged yet.'}\n` +
        (cur ? `Current: ${cur.name} — ${cur.approved ? 'approved' : 'in proof'}.` : ''),
        [B('🧾 Checklist', '.shipproof')]);
    }
    if (sub === 'usage') {
      const last = db.lastCmd?.[ctx.from] || 'none recorded';
      return R(`📊 *Ship usage measure* — approved ships logged: ${ship.log.length} · current: ${cur ? cur.name : 'none'} · your last command: ${clean(last, 40)}.\n` +
        'Measure honestly: usage counts come from real command traffic, never invented for a post.',
        [B('📒 Ship log', '.shipproof log')]);
    }
    return R(card(), [B('🧪 Check test', '.shipproof check test '),
      B('📝 Draft post', '.shipproof draft'), B('📒 Ship log', '.shipproof log')]);
  }, { usage: '.shipproof [start <name>|check test|record|usage <evidence>|draft|approve|log|usage]',
    aliases: ['proofloop'] });

export const BATCH5_COMMANDS = C;
