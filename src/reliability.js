// Reliability doors (Batch 1 items 3/4/9): .delivery (ledger,
// journal, queue lanes, contract census — owner/admin view) and
// .retry (single-use, person+chat-bound re-dispatch of a failed
// command through the full gate chain). Two new primaries, honest
// count; every other batch surface is a mode of an existing door.
import { deliveryView } from './delivery.js';
import { ensureJournal, journalIsDone, commandKind } from './journal.js';
import { censusTextFromSource } from './discovery.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    trueOwnerOnly: !!opts.trueOwnerOnly, groupOnly: !!opts.groupOnly,
    adminOnly: !!opts.adminOnly, ownerOrAdmin: !!opts.ownerOrAdmin });

cmd('delivery', 'owner',
  'Delivery ledger, restart journal, queue lanes, contract census (owner/admin)',
  ctx => {
    if (!ctx.isOwner && !ctx.isAdmin)
      return R('📬 *Delivery* is an owner/admin view — it shows ' +
        'message ids and queue state. Admins: .delivery in the ' +
        'group. Everyone: .ping shows the bot is alive.',
        { buttons: [{ label: '🏓 Ping', id: '.ping' }, { label: '🥷 Menu', id: '.menu' }] });
    const mode = String(ctx.args?.[0] || '').toLowerCase().slice(0, 32);
    const peace = ctx.peace;
    // servercap16: trailing tokens were ignored (.delivery journal
    // banana showed the journal) and unknown modes echoed unbounded.
    if ((ctx.args?.length || 0) > 1)
      return R('📬 *Delivery* takes one mode — .delivery · ' +
        '.delivery all · .delivery journal · .delivery queue · ' +
        '.delivery contract · .delivery census. Nothing shown.',
        { buttons: [{ label: '📬 Delivery', id: '.delivery' }, { label: '🥷 Menu', id: '.menu' }] });
    if (mode === 'journal') {
      const j = ensureJournal(peace.db);
      const lines = [`📓 *Restart journal* — pending ${j.pending.length}` +
        ` · completed keys ${j.done.length}`];
      for (const p of j.pending.slice(-10))
        lines.push(`⏳ ${p.kind} ${p.text.slice(0, 50)}`);
      if (!j.pending.length)
        lines.push('Nothing interrupted — every begun command completed.');
      if (peace.recovery?.interrupted?.length)
        lines.push(`Last restart interrupted ` +
          `${peace.recovery.interrupted.length} command(s); ` +
          'economy/destructive were not replayed.');
      return R(lines.join('\n'), { buttons: [{ label: '📬 Delivery', id: '.delivery' }, { label: '🥷 Menu', id: '.menu' }] });
    }
    if (mode === 'queue') {
      const lanes = peace.queueStats?.();
      if (!lanes)
        return R('🐢 Queue lanes: owner > admin > game > media > ' +
          'background. Live lane counts attach when the WhatsApp ' +
          'adapter is running (not in this session).',
          { buttons: [{ label: '📬 Delivery', id: '.delivery' }, { label: '🥷 Menu', id: '.menu' }] });
      const lines = ['🐢 *Send queue lanes* (owner > admin > game ' +
        '> media > background; per-chat fairness, aging promotion)'];
      const num = v => typeof v === 'number' && Number.isFinite(v) && v > 0
        ? Math.floor(v) : 0;
      for (const [lane, v] of Object.entries(
          lanes && typeof lanes === 'object' ? lanes : {}).slice(0, 16)) {
        const row = v && typeof v === 'object' ? v : {};
        lines.push(`│ ${String(lane).slice(0, 32)}: sent ${num(row.sent)}` +
          ` · pending ${num(row.pending)} · shed ${num(row.shed)}`);
      }
      return R(lines.join('\n'), { buttons: [{ label: '📬 Delivery', id: '.delivery' }, { label: '🥷 Menu', id: '.menu' }] });
    }
    if (mode === 'contract') {
      const c = peace.contractCensus;
      if (!c) return R('📜 Contract census unavailable this session.',
        { buttons: [{ label: '📬 Delivery', id: '.delivery' }, { label: '🥷 Menu', id: '.menu' }] });
      const num = v => typeof v === 'number' && Number.isFinite(v) && v > 0
        ? Math.floor(v) : 0;
      const lines = [`📜 *Command contract* — ${num(c.ok)} ok · ` +
        `${num(c.quarantined)} quarantined · ${num(c.total)} registered`,
        'Permission: ' + Object.entries(
          c.byPermission && typeof c.byPermission === 'object'
            ? c.byPermission : {}).slice(0, 16)
          .map(([k, v]) => `${String(k).slice(0, 32)} ${num(v)}`).join(' · ')];
      for (const q of (Array.isArray(peace.quarantined)
          ? peace.quarantined : []).slice(0, 10)) {
        if (!q || typeof q !== 'object') continue;
        lines.push(`⛔ .${String(q.name || '?').slice(0, 48)}: ` +
          `${(Array.isArray(q.problems) ? q.problems : [])
            .map(p => String(p).slice(0, 64)).slice(0, 6).join(', ')}`);
      }
      if (!num(c.quarantined))
        lines.push('Every command declares handler, permission, ' +
          'cooldown, cost, buttons and fallback (or the default).');
      return R(lines.join('\n'), { buttons: [{ label: '📬 Delivery', id: '.delivery' }, { label: '🥷 Menu', id: '.menu' }] });
    }
    if (mode === 'census') {
      return R(censusTextFromSource(),
        { buttons: [{ label: '📜 Contract', id: '.delivery contract' }, { label: '🥷 Menu', id: '.menu' }] });
    }
    if (mode && mode !== 'all')
      return R(`📬 Unknown mode *${mode}* — modes: .delivery ` +
        '(this chat) · .delivery all · .delivery journal · ' +
        '.delivery queue · .delivery contract · .delivery census',
        { buttons: [{ label: '📬 Delivery', id: '.delivery' }, { label: '🥷 Menu', id: '.menu' }] });
    return R(deliveryView(peace.delivery,
      { chat: mode === 'all' ? '' : ctx.chat,
        journal: ensureJournal(peace.db) }),
      { buttons: [{ label: '📓 Journal', id: '.delivery journal' }, { label: '🐢 Queue', id: '.delivery queue' }, { label: '🥷 Menu', id: '.menu' }] });
  }, { ownerOrAdmin: true,
    usage: '.delivery [all|journal|queue|contract|census]' });

cmd('retry', 'tools',
  'Retry a failed command by its support code (single-use, yours only)',
  async ctx => {
    // servercap16: .retry CODE banana consumed the single-use code
    // and ran — trailing tokens refuse before take().
    if ((ctx.args?.length || 0) > 1)
      return R('🔁 *Retry* takes one support code — .retry PX-XXXXXX. ' +
        'Nothing was run and no code was consumed.',
        { buttons: [{ label: '🥷 Menu', id: '.menu' }] });
    const code = String(ctx.args?.[0] || '').toUpperCase().slice(0, 32);
    if (!/^PX-[A-Z0-9]{6}$/.test(code))
      return R('🔁 *Retry* — tap Try again on a failure message, or ' +
        '.retry PX-XXXXXX with the support code it showed. Codes ' +
        'are single-use and belong to the person who failed.',
        { buttons: [{ label: '🥷 Menu', id: '.menu' }, { label: '🏠 House', id: '.house' }] });
    const peace = ctx.peace;
    const { entry, error } = peace.retryRegistry.take(code,
      { from: ctx.from, chat: ctx.chat });
    if (error === 'not-yours')
      return R('🔁 That retry code belongs to another person/chat — ' +
        'nothing was run. Your own failures carry your own code.',
        { buttons: [{ label: '🥷 Menu', id: '.menu' }] });
    if (error)
      return R(`🔁 That retry code is ${error === 'expired'
        ? 'expired' : 'unknown or already used'} — nothing was run. ` +
        'Send the command again if you still want it.',
        { buttons: [{ label: '🥷 Menu', id: '.menu' }] });
    const name = entry.text.trim().replace(/^[.!/#]/, '')
      .split(/\s+/)[0].toLowerCase();
    if (name === 'retry')
      return R('🔁 A retry cannot retry a retry — send the original ' +
        'command.', { buttons: [{ label: '🥷 Menu', id: '.menu' }] });
    // Idempotency: a completed economy/destructive action is never
    // re-applied by its retry button.
    const kind = commandKind(name);
    if (entry.jkey && kind !== 'safe' &&
        journalIsDone(peace.db, entry.jkey))
      return R('🔁 That action already completed before the failure ' +
        'was reported — retrying would double-apply it, so nothing ' +
        'was run. Check .wallet / .delivery journal.',
        { buttons: ['.wallet', '.delivery journal'] });
    // Full re-dispatch: permission, state, cooldowns and gates are
    // re-checked NOW, with the tapper's current standing.
    return peace.handle({ from: ctx.from, name: ctx.name,
      chat: ctx.chat, text: entry.text, mentions: [],
      isGroup: ctx.isGroup, isAdmin: ctx.isAdmin,
      botAdmin: ctx.botAdmin, botJid: ctx.botJid,
      quotedFrom: ctx.quotedFrom || '' });
  }, { usage: '.retry PX-XXXXXX' });

export const RELIABILITY_COMMANDS = C;
