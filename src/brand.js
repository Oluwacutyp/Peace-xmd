// Naming hierarchy (owner 2027-01-01, originated): one house, named
// divisions — never generic labels. PEACE MILITARY COMMAND owns war
// (HQ, troops, syndicates, bunkers, nukes); GALAXY owns the living
// world + economy (wallet, season, realms, market); Think Creativity
// Think Peace is the house every surface answers to. Surfaces declare
// their division so a player always knows whose roof they are under.
export const HOUSE = 'Think Creativity Think Peace';
export const MILITARY = 'PEACE MILITARY COMMAND';
export const GALAXY = 'GALAXY';
export const brandLine = (division, unit) =>
  `🎖️ *${division}*${unit ? ` · ${unit}` : ''} · ${HOUSE}`;
export const militaryHeader = unit => brandLine(MILITARY, unit);
export const galaxyHeader = unit => brandLine(GALAXY, unit);
