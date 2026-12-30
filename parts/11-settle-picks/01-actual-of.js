/* PART of index.html. */
function afActualOf(mk, r, hid) {
  if (!r || !r.h || !r.a || !Array.isArray(r.q) || r.q.length < 4) return NaNv;
  const isH = String(r.h.id) === String(hid); if (!isH && String(r.a.id) !== String(hid)) return NaNv;
  const hs = Number(isH ? r.hs : r.as), as = Number(isH ? r.as : r.hs);
  const q = r.q, h1 = isH ? [q[0][0] + q[1][0], q[0][1] + q[1][1]] : [q[0][1] + q[1][1], q[0][0] + q[1][0]];
  if (!Number.isInteger(hs) || !Number.isInteger(as)) return NaNv;
  return mk === "ft" ? hs + as : mk === "h1" ? h1[0] + h1[1] : mk === "tth" ? hs : mk === "tta" ? as : mk === "hcp" ? hs - as : NaNv;
}
/* Design: a settled pick shows the score of its own part of the game, home first: "24 - 17", for the first half the score of that part */
function afScoreOf(mk, r, hid) {
  const isH = String(r.h.id) === String(hid), h1 = mk === "h1", h = h1 ? r.q[0][0] + r.q[1][0] : Number(r.hs), a = h1 ? r.q[0][1] + r.q[1][1] : Number(r.as);
  return Number.isInteger(h) && Number.isInteger(a) ? (isH ? h + " - " + a : a + " - " + h) : "";
}
const afScoreOk = (v) => /^\d{1,3} - \d{1,3}$/.test(String(v || ""));
/* what stands under WIN or LOSS; a pick settled before the score was kept shows its number or the margin */
function afResultText(p) {
  if (!p || /^(void|pending)$/.test(String(p.resultStatus || "pending").toLowerCase())) return "";
  if (p.awaitFinal === true && p.soFar) return String(p.soFar); if (p.score) return TableView.score(p.score);
  if (!isFiniteVal(p.actual)) return typeof p.actual === "string" ? p.actual : ""; const n = Number(p.actual);
  return !afIsHcp(p.marketKey) ? String(n) : n === 0 ? "level" : ((n > 0 ? p.homeTeam : p.awayTeam) || (n > 0 ? "Home" : "Away")) + " by " + Math.abs(n);
}
function settlePick(p, r) {
  if (!p || !r || r.done !== true || r.void === true) return false;
  const actual = afActualOf(p.marketKey, r, p.hid), st = afResultStatusForActual(p, actual);
  if (!st) return false;
  if (p.awaitFinal === true) afFinalizeEarly(p, actual, "espn-final");
  p.actual = actual; p.resultStatus = st; p.settledAt = Date.now(); p.settledBy = "espn-final";
  p.score = afScoreOf(p.marketKey, r, p.hid);
  return true;
}
