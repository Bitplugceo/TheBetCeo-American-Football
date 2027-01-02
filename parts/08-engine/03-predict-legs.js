/* PART of index.html. */
setInterval(() => { if (Object.keys(afLearnLoad()).length) afLearnFlush(false); }, 60000);
function effectiveEdge(L, market) {
  const base = afEdgeBase(L, market), mid = String((AF_MARKETS[market] || {}).id || "");
  const T = g_afThresh && Date.now() - Number(g_afThresh.at) <= AF_THRESH_MAX_AGE_MS && g_afThresh.thresholds && g_afThresh.thresholds.leagues;
  const w = T && L && T[L.league];
  const raw = w && w[mid] ? Number(w[mid].v) : NaNv;
  const sane = isFiniteVal(raw) && raw >= Math.max(0.5, 0.5 * base) && raw <= 3 * base;
  if (isFiniteVal(raw) && !sane) engineDebug("worker threshold ignored (outside sane range)", { league: L && L.league, market: mid, value: raw, baseline: base });
  return sane ? raw : base;
}
/* one decimal, two where the edge and the needed one would look the same */
function afEdgeText(v, other) { const x = Number(v), y = Math.abs(Number(other)); let d = 1; while (d < 12 && isFiniteVal(other) && Math.abs(x).toFixed(d) === y.toFixed(d) && Math.abs(x) !== y) d++; return x.toFixed(d).replace(/^-(0\.0+)$/, "$1"); }
function afProjText(mk, v) { if (!isFiniteVal(v)) return "NaN"; return afIsHcp(mk) ? (v >= 0 ? "home by " : "away by ") + fmt1(Math.abs(v)) : fmt1(v); }
/* Design: a grade is the model's win chance at the played line, the same cuts in every engine */
const AF_GRADE_CUTS = Object.freeze({ A: 0.57, B: 0.54 }); /* reachable under trust caps; grade on interval lower end (Batch 3) */
function afGradeOf(p) { return p >= AF_GRADE_CUTS.A ? "A" : p >= AF_GRADE_CUTS.B ? "B" : "C"; }
function evaluate(market, L, model, line, ctx) {
  ctx = ctx || {};
  if (!AF_MARKETS[market]) return noPlay("ft", NaNv, NaNv, "Unknown market " + market + ".");
  const label = AF_MARKETS[market].label;
  if (!isFiniteVal(line)) return noPlay(market, NaNv, NaNv, "No " + label + " line listed. NO PLAY.");
  const rg = AF_CONFIG.lineRange[market];
  if (line < rg[0] || line > rg[1]) return noPlay(market, line, NaNv, "Line " + line + " is outside the sane range for this market (" + rg.join(" to ") + ").");
  if (!model || !model.honest) return noPlay(market, line, NaNv, "No rating of both teams; NO PLAY.");
  /* fair: the line that would be an even bet; the edge is how far the line on offer stands from it */
  const V = AFFormula.view(model.honest, market, line, model.from), cap = AFFormula.PLAY.cap, side = V.side > 0 ? "OVER" : "UNDER", pSide = V.p, pPush = V.push;
  /* percentage edge threshold (locked #50): totals % of the line, spread % of
     the league total base; the learner scales it in proportion. Units shown. */
  const lk = L.key || leagueKeyOf(L.league), basePts = AF_SPORTY_FIRST.edgeBasePts(market, line, lk, L.avgTotal);
  const needEdgePct = Math.round(100 * AF_SPORTY_FIRST.needPct(lk, market) * effectiveEdge(L, market) / afEdgeBase(L, market)) / 100;
  const needEdge = Math.round(1000 * needEdgePct / 100 * basePts) / 1000, proj = V.fair, edge = V.edge;
  const edgePct = AF_SPORTY_FIRST.edgePct(market, edge, line, basePts), pctOf = market === "hcp" ? "league total base " + fmt1(basePts) + " pts" : "line " + line + " pts";
  const base = { marketKey: market, name: label, line, proj, edge, edgePct, needEdgePct, edgeBasePts: basePts, prob: side === "OVER" ? pSide : 1 - pSide, needEdge, side, pSide, pPush };
  if (![V.p, V.edge, V.fair].every(Number.isFinite)) return noPlay(market, line, NaNv, "The numbers of this game are broken; NO PLAY.");
  if (!AFFormula.opened(model.open, model.lk, market)) base.shut = true;
  if (pSide > AF_CONFIG.maxProbSide) base.broken = true; /* wrong line, wrong game or broken data: nothing is learnt from it, whatever else stops it */
  if (V.far > cap) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", far: true, reason: "Our number stands " + fmt1(V.far) + " points from the bookmaker's: he may know something that we do not. More than " + cap + " is never played." });
  if (edgePct < needEdgePct - 1e-9) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: `Below ${L.league} threshold: edge ${afEdgeText(edge, needEdge)} pts (${edgePct.toFixed(2)}% of ${pctOf}, need ${needEdgePct.toFixed(2)}% = ${afEdgeText(needEdge, edge)} pts), win chance ${fmtPct(pSide)}.` });
  if (base.shut) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: afShutWhy(model.open, model.lk, market) });
  if (ctx.blockReason) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: ctx.blockReason });
  if (pSide > AF_CONFIG.maxProbSide) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: `Win chance ${fmtPct(pSide)} is above ${fmtPct(AF_CONFIG.maxProbSide)}: no line is that wrong — wrong line, wrong game or broken data.` });
  const grade = afGradeOf(pSide);
  return Object.assign(base, { pick: afPickText(market, side, line), grade,
    reason: `${afPickText(market, side, line)}: fair line ${afProjText(market, proj)} vs line ${line} (edge ${afEdgeText(edge, needEdge)} pts = ${edgePct.toFixed(2)}% of ${pctOf}, need ${needEdgePct.toFixed(2)}%); win chance ${fmtPct(pSide)}${pPush > 0.001 ? " (push " + fmtPct(pPush) + ")" : ""}.` });
}
function afExpectedOpenTotalMarketIssues(markets, parsed) {
  const out = [];
  AF_ACTIVE_MARKETS.forEach((mk) => {
    const open = (Array.isArray(markets) ? markets : []).some((m) => m && Number(m.id) === AF_MARKETS[mk].id && String(m.status == null ? 0 : m.status) === "0");
    if (open && !(parsed && parsed[mk])) out.push(AF_MARKETS[mk].label);
  });
  return out;
}
const AF_LINES_REFRESH_MS = 60000; /* Run always asks for the lines of now, at most once a minute */
function afRunBlockReason(fixture) {
  if (!fixture || !Number.isFinite(Number(fixture.start))) return "No upcoming match is selected; Run is blocked.";
  if (Number(fixture.start) <= Date.now()) return "ALREADY STARTED: this match reached its scheduled start. Select a different match.";
  return "";
}
/* Design: Run never waits for a newer line. It answers with the line on screen and re-reads the line beside it; only when
   the main line really moved does it predict again. */
/* LOCKED INPUT afRefreshLinesBeside: owner order, do not change. */
function afRefreshLinesBeside(odds) {
  const f = AppState.fixture; if (!f || odds.manual || Date.now() - Number(odds.fetchedAt || 0) < AF_LINES_REFRESH_MS) return;
  const sig = (o) => AF_ACTIVE_MARKETS.map((mk) => (o && o[mk] ? o[mk].line : "")).join("|"), was = sig(odds);
  withErrorBoundary(fetchLines, "fetchLines_runRefresh")(true).then(() => { if (AppState.fixture === f && AppState.odds && sig(AppState.odds) !== was) runEngine(); });
}
/* END LOCKED INPUT */
function afReadLine(mk) {
  const v = String((document.getElementById(AF_LINE_IDS[mk][0]) || {}).value || "").trim(); if (!v) return NaNv;
  if (afIsHcp(mk)) { const m = v.match(/^([+-]?\d+(?:\.\d+)?)$/); return m ? -Number(m[1]) + 0 : NaNv; }
/* LOCKED NOTE #22: chosen by the owner, see LOCKED-NOTES.md. */
  const r = v.match(/^(\d+(?:\.\d+)?)\s*[-\u2013\u2014]\s*(\d+(?:\.\d+)?)$/); if (r) return Number(r[1]) > 0 && Number(r[2]) > 0 ? Math.round(Number(r[1]) + Number(r[2])) / 2 : NaNv; /* a range, however wide, counts with its middle, to the half */
  const m = v.match(/^(\d+(?:\.\d+)?)$/); const n = m ? Number(m[1]) : NaNv; return n > 0 ? n : NaNv;
}
function afManualOdds() {
  const fetched = AppState.odds && AppState.odds.verified === true ? AppState.odds : null;
  const out = {}; let any = false;
  AF_ACTIVE_MARKETS.forEach((mk) => {
    const line = afReadLine(mk); if (!isFiniteVal(line)) return;
    const same = !!(fetched && fetched[mk] && Number(fetched[mk].line) === line);
    out[mk] = same ? Object.assign({}, fetched[mk], { manual: true }) : { line, manual: true }; /* a typed line still needs its market listed on SportyBet (locked #50) */ any = true;
  });
  if (any && fetched) { out.sportyMarkets = fetched.sportyMarkets; out.sportyCatalogue = fetched.sportyCatalogue; out.catalogueAt = fetched.catalogueAt; }
  return any ? out : null;
}
