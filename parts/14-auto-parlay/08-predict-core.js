/* PART of index.html. Inside , piece 7 of 15. */
function afH2HEvidence(h2, mk, side, line) {
  if (h2 && h2.failed) return { status: "GAP", eligible: h2.length, used: h2.length, support: null, against: null, push: null, required: null, vetoApplied: true, reason: "MEETINGS_NOT_LOADED", meetings: [] };
  /* Design: only meetings that hold a value for this market count. Fewer than two say nothing, so the check is not applied then: two teams that never met are no reason against a pick. */
  const valueOf = (x) => { const v = Number(x && x[mk]); return Number.isFinite(v) && (mk === "hcp" || v >= 0) ? v : null; }, latest = afH2HLatest((Array.isArray(h2) ? h2 : []).filter((x) => x && AF_MARKETS[mk] && x[mk] != null && valueOf(x) != null)), n = latest.length;
  if (n < 2) return { status: "UNAVAILABLE", eligible: (Array.isArray(h2) ? h2.length : 0), used: n, support: null, against: null, push: null, required: null, vetoApplied: false, reason: "AT_LEAST_2_VALID_H2H_MEETINGS_REQUIRED", meetings: latest };
  const values = latest.map(valueOf);
  let support = 0, against = 0, push = 0;
  values.forEach((v) => {
    if (v === Number(line)) push++;
    else if ((side === "OVER") === (v > Number(line))) support++;
    else against++;
  });
  /* Design: a meeting that ended exactly on the line says nothing, so it is left out before the 60% are counted. Fewer than two that decide: the last five games decide alone. */
  const decided = support + against;
  if (decided < 2) return { status: "UNAVAILABLE", eligible: h2.length, used: n, support, against, push, required: null, vetoApplied: false, reason: "FEWER_THAN_2_DECIDED_H2H_MEETINGS", meetings: latest };
  const required = afH2HRequiredHits(decided);
  return { status: support >= required ? "PASS" : "FAIL", eligible: (Array.isArray(h2) ? h2.length : 0), used: n, n, support, against, push, required, requiredHits: required, vetoApplied: true, meetings: latest };
}
function afH2HGateReason(hh) { return hh.status === "GAP" ? "the list of past meetings could not be loaded completely, try again" : hh.status === "UNAVAILABLE" ? "H2H: fewer than two meetings that decide" : "H2H " + hh.support + "/" + (hh.support + hh.against) + " (need " + hh.required + ")"; }
/* the last five games on the pick's market, line and side: of both teams, or of the one team a team total is about. A handicap: the margin seen from the home side, as its line is */
function afFormEvidence(games, mk, side, line) {
  const val = { ft: (g) => g.pf + g.pa, h1: (g) => g.pf1 + g.pa1, tth: (g) => g.pf, tta: (g) => g.pf, hcp: (g, t) => (t === "A" ? 1 : -1) * (g.pf - g.pa) }[mk], teams = {};
  if (val) (mk === "tth" ? ["A"] : mk === "tta" ? ["B"] : ["A", "B"]).forEach((t) => { teams[t] = ((games && games[t]) || []).map((g) => (g ? val(g, t) : NaNv)); });
  return engineRule.form(teams, line, side);
}
/* Design: Hard: a pick, in every market, stays only when the meetings and the last five games both back it; without two meetings that decide the form decides alone (shared/one-rule.js).
   Normal: both are only shown. The page and the background run always start in Hard. */
function afDecideLeg(k, L, model, line, ctx, h2, games) {
  const p = evaluate(k, L, model, line, ctx); if (!p.side) return { p, hh: null, gated: false };
  const hh = afH2HEvidence(h2, k, p.side, p.line), form = afFormEvidence(games, k, p.side, p.line);
  /* how far the line may move before the 60% break, for OVER and for UNDER; counted for a NO PLAY too, because an easier line can bring the pick back */
  p.reach = engineRule.reach(p.line, (l, up) => { const s = up ? "OVER" : "UNDER", m = afH2HEvidence(h2, k, s, l); return !engineRule.agree({ status: m.status, decided: (m.support || 0) + (m.against || 0) }, afFormEvidence(games, k, s, l)); });
  const no = engineRule.agree({ status: hh.status, decided: (hh.support || 0) + (hh.against || 0) }, form), why = no === "meetings" ? afH2HGateReason(hh) : no ? "Recent form: the last five games do not back this pick: " + form.text : "";
  p.h2hEvidence = hh; p.formEvidence = form;
  if (no && p.pick !== "NO PLAY") {
    if (engineRule.hard()) return { p: Object.assign({}, p, { pick: "NO PLAY", grade: "NaN", reason: why, blockedPick: p.pick }), hh, gated: true, why };
    p.reason = (p.reason || "") + " Normal mode: " + why + ", not applied.";
  }
  return { p, hh, gated: false };
}
root.__afEngineBridge = Object.freeze({
  matchIdentity: afMatchIdentity,
  bookComplete: bookComplete,
  h2hGateReason: afH2HGateReason,
  decideLeg: afDecideLeg,
  h2hEvidence: afH2HEvidence,
  formEvidence: afFormEvidence
});
