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
async function afPredictCore(f, opts) {
  opts = opts || {};
  await afTrustReady();
  const lg = AF_LEAGUES[f.lk];
  if (!lg) return { eventId: f.eventId, lk: f.lk, league: String(f.league || f.lk), home: f.home, away: f.away, start: f.start, status: "noplay", reason: "League mapping is unavailable." };
  const r = { eventId: f.eventId, lk: f.lk, league: lg.name, home: f.home, away: f.away, start: f.start, at: Date.now() };
  if (f.start <= Date.now()) { r.status = "started"; r.reason = "match has started; prematch predictions are locked"; return r; }
  let ln;
  try { ln = await getLines(f, false, opts.verifiedEvent || null); }
  catch (e) { ln = { err: String(e && e.message || e || "SportyBet market lookup failed"), stage: "sportybet-market-lookup", transient: /timeout|network|HTTP (408|429|5\d\d)/i.test(String(e && e.message || e)) }; }
  if (ln.err) {
    if (ln.started) { r.status = "started"; r.reason = ln.err; return r; }
    r.status = "error"; r.retry = !!ln.transient; r.reason = ln.err;
    r.diagnostic = afDiagnostic(ln.stage || "sportybet-market-lookup", ln.err, !!ln.transient, ln.transient ? "SPORTYBET_TRANSIENT" : "SPORTYBET_LOOKUP_FAILED");
    return r;
  }
  const lineLookupError = String(ln.marketWarning || "");
  const have = AF_ACTIVE_MARKETS.filter((mk) => !!ln[mk]);
  r.availableMarkets = afAvail(ln); r.marketLines = afMarketLines(ln);
  if (!have.length) { r.status = "noline"; r.reason = "No active, verified line in the five markets (Total, 1st Half, team totals, handicap)."; return r; }
  r.lineLookupError = lineLookupError;
  r.sig = sigOfData(ln); r.bookEventId = ln.bookEventId || f.bookEventId || "";
  const noplayAll = (reason, code, retry, stage) => {
    r.status = "noplay"; r.reason = String(reason); r.alts = []; r.best = null; if (retry) r.retry = true;
    r.legs = have.map((mk) => ({ mk, marketKey: mk, pick: "NO PLAY", no: r.reason, line: Number(ln[mk].line) }));
    if (code) r.diagnostic = afDiagnostic(stage || "espn-history", r.reason, !!retry, code);
    return r;
  };
  if (!/^\d+$/.test(String(f.homeEspn || "")) || !/^\d+$/.test(String(f.awayEspn || ""))) {
    r.nodata = true; return noplayAll("No ESPN game is linked to this game yet (the worker links them by team names and kickoff), so there is no team history; NO PLAY.", "ESPN_UNMATCHED", false);
  }
  let D;
  try { D = await histFor(lg, Date.now(), f); }
  catch (e) { return noplayAll("ESPN history retrieval failed: " + String(e && e.message || e), "TARGETED_HISTORY_INCOMPLETE", true); }
  if (D.h2h && D.h2h.failed && engineRule.hard()) return noplayAll("The list of past meetings could not be loaded completely: " + D.h2h.failed, "TARGETED_HISTORY_INCOMPLETE", true);
  await tick();
  const odds = { verified: true, fetchedAt: Date.now() }; have.forEach((mk) => { odds[mk] = ln[mk]; });
  const guardInfo = guard(lg, f);
  const res = afPredictLegs({ lg, gH: D.gH, gA: D.gA, ns: !!f.ns, odds, h2h: D.h2h, fixture: f, manual: false, learn: true, src: window.AF_SHADOW ? "shadow" : "ap" });
  if (res.why && !res.model && /last 5 incomplete|no rating of both teams/i.test(res.why)) r.nodata = true;
  if (!afRatings.fresh()) return noplayAll("The team ratings of today have not been loaded yet; this game is tried again.", "RATINGS_NOT_LOADED", true, "ratings");
  const legs = res.rows.map((p) => {
    const base = { mk: p.marketKey, marketKey: p.marketKey, line: p.line, proj: p.proj, edge: p.edge, pSide: p.pSide, h2hEvidence: p.h2hEvidence || null, formEvidence: p.formEvidence || null, reach: p.reach || null, dq: p.dq || undefined };
    if (p.pick === "NO PLAY") return Object.assign(base, { pick: "NO PLAY", no: p.reason || "NO PLAY" });
    if (guardInfo[p.marketKey]) return Object.assign(base, { pick: "NO PLAY", no: guardInfo[p.marketKey] });
    const leg = Object.assign(base, { pick: p.pick, side: p.side, pPush: p.pPush || 0, pAdj: p.pAdj, grade: p.grade, book: p.book || null, reason: p.reason || "", paid: p.paid || undefined });
    if (isFiniteVal(p.midLine)) Object.assign(leg, { midLine: p.midLine, midPick: p.midPick, midEdge: p.midEdge, bufferSteps: p.bufferSteps, bufferVersion: p.bufferVersion });
    return leg;
  });
  r.legs = legs; r.alts = legs.filter(isFullPlay);
  r.alts = r.alts.filter((x, i, a) => a.findIndex((y) => candidateKey(y) === candidateKey(x)) === i);
  r.best = r.alts.slice().sort((a, b) => b.pAdj - a.pAdj)[0] || null;
  if (r.alts.length) { if (f.start <= Date.now()) { r.status = "started"; r.reason = "match started while the prediction was computed; prematch picks are locked"; return r; } r.status = "play"; if (!opts.noTrack) trackIt(r, f, lg, r.alts); }
  else {
    r.status = "noplay";
    r.reason = lineLookupError ? "SportyBet market lookup warning: " + lineLookupError : legs.map((x) => ((AF_MARKETS[x.mk] || {}).label || x.mk) + ": " + (x.no || "NO PLAY")).join(" | ").slice(0, 400);
  }
  return r;
}
function afAvail(ln) { var o = {}; AF_ACTIVE_MARKETS.forEach(function (mk) { o[mk] = !!(ln && ln[mk]); }); return o; }
/* LOCKED INPUT afMarketLines: owner order, do not change. */
function afMarketLines(ln) { var o = {}; AF_ACTIVE_MARKETS.forEach(function (mk) { o[mk] = ln && ln[mk] ? Number(ln[mk].line) : null; }); return o; }
/* END LOCKED INPUT */
function autoAvailableMarketLabel(mk) {
  return String((AF_MARKETS[String(mk || "").toLowerCase()] || {}).label || "");
}
function afSameBookSelection(a, b) {
  return !!(a && b && String(a.eventId) === String(b.eventId) && String(a.marketId) === String(b.marketId) && String(a.specifier) === String(b.specifier) && String(a.outcomeId) === String(b.outcomeId));
}
function afFreshBookPick(fresh, p) {
  if (!fresh || !p) return null;
  if (AUTO_MARKET_ID[p.mk]) {
    let x = fresh[p.mk];
    if (x && Number(x.line) !== Number(p.line) && Array.isArray(x.ladder)) x = x.ladder.find((y) => Number(y.line) === Number(p.line)) || null;
    if (!x || Number(x.line) !== Number(p.line)) return null;
    return { book: p.side === "OVER" ? x.overBook : x.underBook };
  }
  return null;
}
function pendingFor(dk) {
    var order = S.cfg.leagues;
    return Object.keys(S.games).map(function (k) { return S.games[k]; }).filter(function (g) {
      return g.status === "pending" && g.dayKey === dk && order.indexOf(g.league) >= 0 &&
        Number.isFinite(startMs(g)) && startMs(g) > Date.now();
    }).sort(function (a, b) { return (order.indexOf(a.league) - order.indexOf(b.league)) || (startMs(a) - startMs(b)); });
  }
function scopeGames(dk) {
    return Object.keys(S.games).map(function (k) { return S.games[k]; }).filter(function (g) {
      return g.dayKey === dk && S.cfg.leagues.indexOf(g.league) >= 0 &&
        g.status !== "gone" && Number.isFinite(startMs(g)) && startMs(g) > Date.now();
    });
  }
