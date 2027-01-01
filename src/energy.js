// Energy economy — one shared truth. Energy is a resource with doors,
// never a wall: every spend surface can (a) act tired at scaled effect,
// (b) burn a connected resource (qi/stones/cores/pill/herbs/wallet feast),
// or (c) recover through rest/cook/sect support. Regen is fast enough to
// matter in a session and the ETA is always shown, never guessed.
export const REGEN_MS = 2 * 60000; // 1 energy / 2 min (was 9 — a dead end)
export const maxEnergy = j => 100 + (j.realm || 0) * 20 + ((j.stage || 1) - 1) * 5
  + Math.max(0, ((j.stats?.vit ?? 5) - 5)) * 2;
export function regenEnergy(j, now = Date.now()) {
  const max = maxEnergy(j);
  if (j.energy >= max) { j.energy = Math.min(j.energy, max + 50); j.energyAt = now; return j.energy; }
  const ticks = Math.floor((now - (j.energyAt || now)) / REGEN_MS);
  if (ticks > 0) {
    j.energy = Math.min(max, j.energy + ticks);
    j.energyAt = (j.energyAt || now) + ticks * REGEN_MS; // keep the remainder
    if (j.energy >= max) j.energyAt = now;
  }
  return j.energy;
}
export const etaMinutes = (j, need) => Math.max(0, Math.ceil((need - j.energy)) * (REGEN_MS / 60000));
export const feastPrice = j => 25000 * (1 + (j.realm || 0));
// Recovery doors available to THIS player right now, priced honestly.
export function recoveryDoors(u, j, need) {
  const doors = [];
  doors.push({ label: '🛌 Rest & recover', id: '.rest', note: 'rest restores energy + strain relief' });
  if ((j.mats?.herbs || 0) >= 2) doors.push({ label: '🍲 Cook spirit stew (+25⚡)', id: '.cook', note: '2 herbs' });
  if ((j.cores || 0) >= 1) doors.push({ label: '🔮 Absorb a core (+15⚡)', id: '.raid recover core', note: `${j.cores} cores held` });
  if ((j.qi || 0) >= 30) doors.push({ label: '🧘 Burn 30 qi (+15⚡)', id: '.raid recover qi', note: `${j.qi} qi held` });
  if ((j.stones || 0) >= 5) doors.push({ label: '🪨 Burn 5 stones (+15⚡)', id: '.raid recover stones', note: `${j.stones} stones held` });
  if ((j.pills || 0) >= 1) doors.push({ label: '🧪 Take a pill (+40⚡)', id: '.raid recover pill', note: `${j.pills} pills held` });
  if ((u.wallet || 0) >= feastPrice(j)) doors.push({ label: `🍖 Buy a feast (+50⚡)`, id: '.raid recover feast', note: `₦${feastPrice(j).toLocaleString('en-NG')} from wallet` });
  return doors;
}
// The gate reply: state + ETA + every door that actually works for them.
export function energyGate(u, j, need, action = 'that') {
  const doors = recoveryDoors(u, j, need);
  return {
    text: `⚡ *Energy ${j.energy}/${maxEnergy(j)}* — ${action} wants ${need}. ` +
      `Full ${need} in ~${etaMinutes(j, need)} min by regen (1/2min), or recover now:\n` +
      doors.map(d => `• ${d.label.replace(/^[^\w]+/, '')} — ${d.note}`).join('\n') +
      `\nNo wall: tired actions still land at scaled effect where the system allows it.`,
    buttons: doors.slice(0, 3).map(d => ({ label: d.label, id: d.id })),
  };
}
// Burn a connected resource into energy. Returns {gained, note} or null.
export function burnForEnergy(u, j, kind) {
  const cap = maxEnergy(j);
  const add = n => { const g = Math.min(n, Math.max(0, cap - j.energy)); j.energy += g; return g; };
  if (kind === 'core' && j.cores >= 1) { j.cores--; return { gained: add(15), note: '🔮 core absorbed' }; }
  if (kind === 'qi' && j.qi >= 30) { j.qi -= 30; return { gained: add(15), note: '🧘 30 qi burned' }; }
  if (kind === 'stones' && j.stones >= 5) { j.stones -= 5; return { gained: add(15), note: '🪨 5 stones burned' }; }
  if (kind === 'pill' && j.pills >= 1) { j.pills--; return { gained: add(40), note: '🧪 pill taken' }; }
  if (kind === 'feast' && u.wallet >= feastPrice(j)) {
    u.wallet -= feastPrice(j); j.food = (j.food || 0) + 1;
    return { gained: add(50), note: `🍖 feast eaten (−₦${feastPrice(j).toLocaleString('en-NG')})` };
  }
  return null;
}
// Tired-action scaling: acting below full cost is always allowed;
// effect scales with what you brought, floor 40% so nobody is locked out.
export const tiredScale = (have, need) => have >= need ? 1 : Math.max(0.4, 0.4 + 0.6 * (have / need));
