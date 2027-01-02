/* Split part 3 of 3 of worker/push.js (maximum-split pilot; behaviour unchanged). */
export function pushItemOf(p, status, actual, sig) {
  p = p || {}; const side = String(p.side || "").toLowerCase(), line = p.line == null || p.line === "" ? NaN : Number(p.line);
  const pk = String(p.displayPick || p.pick || ((side ? side.charAt(0).toUpperCase() + side.slice(1) : "") + (Number.isFinite(line) ? " " + line : ""))).slice(0, 60);
  const a = p.homeTeam || p.home || p.playerA || "", b = p.awayTeam || p.away || p.playerB || "";
  return { id: sig ? String(sig).slice(0, 140) + "|" + status : "", st: status, pk: pk, mt: (a && b ? a + " vs " + b : "").slice(0, 120), sc: (actual !== null && actual !== undefined && actual !== "" ? "actual " + actual : "").slice(0, 60) };
}

