// Realm architecture — three layers: isolated group realms (default),
// linked Arena realm (owner-locked), admin-governed transfers between them.
// Defenses: source trust + taint (fake money-printer), escrow revalidation
// (double-spend), collision archive/rollback, bouncing-whale locks,
// policy-flip recheck, charsave origin/trust/nonce anti-replay.
import { ARENA, scopeFor, scopeUsers, importPolicy, listAccounts } from './corepack.js';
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
    return { ok: false, pol, why: `🚫 Source realm "${source}" not in this group's import filter.` };
  if (targetScope === ARENA && sourceTrust(db, source) === 'untrusted' && !isTrueOwner)
    return { ok: false, pol,
      why: '🛡️ Untrusted realm cannot import uphill into Arena (money-printer defense). Owner override only.' };
  return { ok: true, pol };
}
// Taint: owner-granted money is marked; tainted balances cannot export
// beyond their untainted remainder.
export const exportableWallet = u =>
  Math.max(0, (u.wallet || 0) - (u.tainted || 0) - (u.nonExportable || 0));
// Escrow move: lock + revalidate at execute, atomic delete/set.
export function escrowMove(db, source, targetScope, id, snapshot) {
  db.escrowLocks ??= {};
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
  return copy;
}
export const REALM_COMMANDS = [];
const cmd = (name, category, desc, run, opts = {}) =>
  REALM_COMMANDS.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });

cmd('myaccounts', 'group', 'Realm passport: every account you hold, trust + balances', ctx => {
  const rows = listAccounts(ctx.peace.db, ctx.from);
  if (!rows.length) return R('🌌 No accounts yet. DM me (Arena) or play in a group to start one.');
  return R('🪪 *Realm passport*\n' + rows.map(r =>
    `• ${r.scope} [${sourceTrust(ctx.peace.db, r.scope)}] — ₦${r.wallet.toLocaleString()} wallet · Lv ${r.level}` +
    (r.realm !== null ? ` · Jianghu ${r.realm}` : '')).join('\n') +
    '\nBring one here: .bring <realm> confirm · Policy: .importpolicy');
});
cmd('bring', 'group', 'Bring an account here: dry-run, confirm, approval where required', ctx => {
  // Thin door over the import engine: .bring <realm> [confirm|merge]
  const source = ctx.args[0] || '';
  if (!source) return R('Usage: .bring <realm> [confirm] — see .myaccounts');
  const merge = ctx.args.includes('merge');
  const confirm = ctx.args.includes('confirm') || merge;
  const db = ctx.peace.db;
  const targetScope = scopeFor(db, ctx.chat, ctx.isGroup);
  const gate = importGate(db, { chat: ctx.chat, isGroup: ctx.isGroup,
    source, targetScope, isTrueOwner: ctx.isTrueOwner });
  if (!gate.ok) return R(gate.why);
  const src = db.scopes?.[source]?.users?.[ctx.from];
  if (!src) return R(`No account in "${source}". .myaccounts`);
  if (!confirm)
    return R(`🌌 Dry-run: bring *${source}* (₦${(src.wallet||0).toLocaleString()}, Lv ${src.level||1}, ` +
      `${sourceTrust(db, source)}) here via ${gate.pol.transfer}` +
      `${gate.pol.cap ? ` capped ₦${gate.pol.cap.toLocaleString()}` : ''}. ` +
      `Land/units stay realm-local. Confirm: .bring ${source} confirm${merge ? '' : ' · or merge'}`);
  // Delegate execution to importaccount engine (cooldown/approval/audit).
  const entry = ctx.peace.allCommands().find(c => c.name === 'importaccount');
  return entry.run({ ...ctx, args: ['from', source, 'confirm'] });
});
