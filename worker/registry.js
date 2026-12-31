/* Identity/tournament registry: canonical ids, conflicts quarantine never merge. */
export const RETENTION = { predictions: 730, closing: 730, coverage: 400 };
export function identity(f) { f = f || {};
  const quarantine = !!(f.homeBook && f.homeEspn && String(f.homeBook) !== String(f.homeEspn));
  return { home: f.homeEspn ? "espn:" + f.homeEspn : null, away: f.awayEspn ? "espn:" + f.awayEspn : null, quarantine }; }
export const TOURNAMENTS = { nfl: "NFL", ncaaf: "NCAA FBS" };
export const tournament = (key) => TOURNAMENTS[key] || "unknown";
