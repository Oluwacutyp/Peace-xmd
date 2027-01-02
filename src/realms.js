// Realm architecture — three layers: isolated group realms (default),
// linked Arena realm (owner-locked), admin-governed transfers between them.
// Defenses: source trust + taint (fake money-printer), escrow revalidation
// (double-spend), collision archive/rollback, bouncing-whale locks,
// policy-flip recheck, charsave origin/trust/nonce anti-replay.
import { ARENA, scopeFor, scopeUsers, importPolicy, listAccounts, realmName, trustWords, isTrustedScope, resolveSource } from './corepack.js';
export { ARENA, scopeFor, importPolicy, listAccounts };

// Arena + owner-linked groups are trusted sources; isolated groups are not.
// Money minted in an untrusted realm cannot flow uphill into Arena.
export const sourceTrust = (db, scope) =>
  scope === ARENA || Object.values(db.realmLinks || {}).includes(scope)
    ? 'trusted' : 'untrusted';
export function importGate(db, { chat, isGroup, source, targetScope, isTrueOwner }) {
  const pol = isGroup ? importPolicy(db, chat)
    : { mode: 'allowed', transfer: 'copy', cap: 0, cooldownDays: 30 };
  if (pol.mode === 'fresh') return { ok: false, pol,
    why: '🌱 This group is fresh-only — everyone starts equal here. Admins: .importpolicy allowed|cap|approval' };
  if (pol.sourceFilter?.length && !pol.sourceFilter.includes(source))
    return { ok: false, pol, why: '🚫 That realm is not in this group\'s import filter.' };
  if (targetScope === ARENA && sourceTrust(db, source) === 'untrusted' && !isTrueOwner)
    return { ok: false, pol,
      why: '🛡️ That is a standalone realm — its money cannot move up into Arena (stops fake-money printing). Owner override only.' };
  return { ok: true, pol };
}
// Taint: owner-granted money is marked; tainted balances cannot export
// beyond their untainted remainder.
export const exportableWallet = u =>
  Math.max(0, (u.wallet || 0) - (u.tainted || 0) - (u.nonExportable || 0));
// Escrow move: lock + revalidate at execute, atomic delete/set.
export function escrowMove(db, source, targetScope, id, snapshot) {
  if (!db.escrowLocks || typeof db.escrowLocks !== 'object'
      || Array.isArray(db.escrowLocks)) db.escrowLocks = {};
  const key = `${source}:${id}`;
  if (db.escrowLocks[key]) return { ok: false, why: 'Escrow already in flight.' };
  db.escrowLocks[key] = Date.now();
  try {
    const src = db.scopes?.[source]?.users?.[id];
    if (!src) return { ok: false, why: 'Source account vanished during escrow.' };
    if ((src.wallet || 0) !== (snapshot.wallet || 0))
      return { ok: false, why: 'Source balance changed during escrow — revalidated, aborted (double-spend defense).' };
    scopeUsers(db, targetScope)[id] = structuredClone(src);
    delete db.scopes[source].users[id];
    return { ok: true };
  } finally { delete db.escrowLocks[key]; }
}
// Portable vs realm-local: wallet/bank/jianghu/items travel; land/units
// are realm-local and stay behind on snapshot import.
export function portableSnapshot(u) {
  const copy = structuredClone(u);
  copy.land = {}; copy.units = {};
  // Cultivation bottleneck law (item 36): imported qi/banked qi cap
  // at the current gate — import never bypasses tribulation, and
  // banked tempering arrives bounded, not as a foreign whale.
  const j = copy.jianghu;
  if (j && typeof j === 'object') {
    const realm = Math.max(0, Math.floor(j.realm) || 0);
    const stage = Math.max(1, Math.floor(j.stage) || 1);
    const need = Math.round(100 * Math.pow(2.2, realm) *
      Math.pow(1.35, stage - 1));
    if (typeof j.qi === 'number') j.qi = Math.max(0, Math.min(need, Math.floor(j.qi)));
    if (typeof j.bankedQi === 'number')
      j.bankedQi = Math.max(0, Math.min(need, Math.floor(j.bankedQi)));
  }
  return copy;
}
export const REALM_COMMANDS = [];
const cmd = (name, category, desc, run, opts = {}) =>
  REALM_COMMANDS.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

cmd('myaccounts', 'group', 'Realm passport: every account you hold, trust + balances', ctx => {
  const db = ctx.peace.db;
  const rows = listAccounts(db, ctx.from);
  if (!rows.length) return R('🌌 No accounts yet. DM me (Arena) or play in a group to start one — .daily earns first cash.');
  const here = scopeFor(db, ctx.chat, ctx.isGroup);
  return R('🪪 *Realm passport* — every account you hold:\n' + rows.map((r, i) =>
    `${i + 1}. *${realmName(db, r.scope, ctx.chat)}* — ₦${r.wallet.toLocaleString()} wallet · Lv ${r.level}` +
    (r.realm !== null ? ` · Galaxy ${r.realm}` : '') +
    `\n   ${trustWords(isTrustedScope(db, r.scope))}`).join('\n') +
    '\nEach realm is its own wallet/character. Tap a realm to bring that account here (preview first, nothing moves until confirm).',
    { buttons: rows.map((r, i) => r.scope === here ? null
        : { label: `⬇ Bring ${i + 1}`, id: `.bring ${i + 1}` }).filter(Boolean).slice(0, 4), exactButtons: true });
});
cmd('bring', 'group', 'Bring an account here: dry-run, confirm, approval where required', ctx => {
  // Thin door over the import engine: .bring <realm> [confirm|merge]
  const source = resolveSource(ctx.peace.db, ctx.from, ctx.args[0] || '');
  if (!source) { // bare .bring opens the picker, never a usage wall
    const rows = listAccounts(ctx.peace.db, ctx.from);
    const here = scopeFor(ctx.peace.db, ctx.chat, ctx.isGroup);
    if (!rows.length) return R('🌌 No accounts in any realm yet. Play here or in DM (Arena) first.');
    return R('🌌 *Bring an account here* — tap a realm to preview:\n' + rows.map((r, i) =>
      `${i + 1}. *${realmName(ctx.peace.db, r.scope, ctx.chat)}* — ₦${r.wallet.toLocaleString()} wallet · Lv ${r.level}`).join('\n'),
      { buttons: rows.map((r, i) => r.scope === here ? null
          : { label: `⬇ ${i + 1}. ${realmName(ctx.peace.db, r.scope).slice(0, 24)}`,
              id: `.bring ${i + 1}` }).filter(Boolean).slice(0, 4), exactButtons: true });
  }
  const merge = ctx.args.includes('merge');
  const confirm = ctx.args.includes('confirm');
  const db = ctx.peace.db;
  const targetScope = scopeFor(db, ctx.chat, ctx.isGroup);
  const gate = importGate(db, { chat: ctx.chat, isGroup: ctx.isGroup,
    source, targetScope, isTrueOwner: ctx.isTrueOwner });
  if (!gate.ok) return R(gate.why);
  const src = db.scopes?.[source]?.users?.[ctx.from];
  if (!src) return R('No account in that realm. Tap .myaccounts to see your realms.');
  if (!confirm) {
    const n = listAccounts(db, ctx.from).findIndex(r => r.scope === source) + 1;
    return R(`🌌 Preview: bring *${realmName(db, source)}* (₦${(src.wallet||0).toLocaleString()}, Lv ${src.level||1}) here via ${gate.pol.transfer}` +
      `${gate.pol.cap ? ` capped ₦${gate.pol.cap.toLocaleString()}` : ''}.\n` +
      `${trustWords(isTrustedScope(db, source))}. Land/units stay in their realm. ` +
      `Debts ₦${((src.debts || []).reduce((a, d) => a + (d.owed || 0), 0) + (src.taxArrears || 0)).toLocaleString()} and ${(src.businesses || []).length} business(es) travel WITH the account — no tax/debt escape via import. Merge instead = combine both accounts here (cash/items sum, level max), source character consumed, 24h revert restores BOTH. Nothing moves until you confirm.`,
      { buttons: [{ label: '✅ Confirm bring', id: `.bring ${n} confirm` },
                  ...(merge ? [] : [{ label: '🔀 Merge instead', id: `.bring ${n} merge confirm` }]),
                  { label: '🪪 My accounts', id: '.myaccounts' }] });
  }
  // Delegate execution to importaccount engine (cooldown/approval/audit).
  const entry = ctx.peace.allCommands().find(c => c.name === 'importaccount');
  return entry.run({ ...ctx, args: ['from', source, merge ? 'merge' : 'confirm'] });
});
