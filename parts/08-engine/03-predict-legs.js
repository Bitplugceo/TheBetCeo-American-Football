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
const AF_GRADE_CUTS = Object.freeze({ A: 0.65, B: 0.58 });
function afGradeOf(p) { return p >= AF_GRADE_CUTS.A ? "A" : p >= AF_GRADE_CUTS.B ? "B" : "C"; }
function evaluate(market, L, model, line, ctx) {
  ctx = ctx || {};
  if (!AF_MARKETS[market]) return noPlay("ft", NaNv, NaNv, "Unknown market " + market + ".");
  const label = AF_MARKETS[market].label;
  if (!isFiniteVal(line)) return noPlay(market, NaNv, NaNv, "No " + label + " line listed. NO PLAY.");
  if (afIsQuarterLine(line)) return noPlay(market, line, NaNv, "Quarter line: split settlement is not predicted by this engine; NO PLAY.");
  const rg = AF_CONFIG.lineRange[market];
  if (line < rg[0] || line > rg[1]) return noPlay(market, line, NaNv, "Line " + line + " is outside the sane range for this market (" + rg.join(" to ") + ").");
  if (!model || !model.honest) return noPlay(market, line, NaNv, "No rating of both teams; NO PLAY.");
  /* fair: the line that would be an even bet; the edge is how far the line on offer stands from it */
  const V = AFFormula.view(model.honest, market, line, model.from), cap = AFFormula.PLAY.cap, side = V.side > 0 ? "OVER" : "UNDER", pSide = V.p, pPush = V.push;
  const needEdge = Math.round(1000 * V.need * effectiveEdge(L, market) / afEdgeBase(L, market)) / 1000, proj = V.fair, edge = V.edge;
  const base = { marketKey: market, name: label, line, proj, edge, prob: side === "OVER" ? pSide : 1 - pSide, needEdge, side, pSide, pPush };
  if (![V.p, V.edge, V.fair].every(Number.isFinite)) return noPlay(market, line, NaNv, "The numbers of this game are broken; NO PLAY.");
  if (!AFFormula.opened(model.open, model.lk, market)) base.shut = true;
  if (pSide > AF_CONFIG.maxProbSide) base.broken = true; /* wrong line, wrong game or broken data: nothing is learnt from it, whatever else stops it */
  if (V.far > cap) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", far: true, reason: "Our number stands " + fmt1(V.far) + " points from the bookmaker's: he may know something that we do not. More than " + cap + " is never played." });
  if (Math.abs(edge) < needEdge - 1e-3) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: `Below ${L.league} threshold: edge ${afEdgeText(edge, needEdge)} (need ±${afEdgeText(needEdge, edge)}), win chance ${fmtPct(pSide)}.` });
  if (base.shut) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: afShutWhy(model.open, model.lk, market) });
  if (ctx.blockReason) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: ctx.blockReason });
  if (pSide > AF_CONFIG.maxProbSide) return Object.assign(base, { pick: "NO PLAY", grade: "NaN", reason: `Win chance ${fmtPct(pSide)} is above ${fmtPct(AF_CONFIG.maxProbSide)}: no line is that wrong — wrong line, wrong game or broken data.` });
  const grade = afGradeOf(pSide);
  return Object.assign(base, { pick: afPickText(market, side, line), grade,
    reason: `${afPickText(market, side, line)}: fair line ${afProjText(market, proj)} vs line ${line} (edge ${afEdgeText(edge, needEdge)}, need ±${afEdgeText(needEdge, edge)}); win chance ${fmtPct(pSide)}${pPush > 0.001 ? " (push " + fmtPct(pPush) + ")" : ""}.` });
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
    out[mk] = same ? Object.assign({}, fetched[mk], { manual: true }) : { line, manual: true }; any = true;
  });
  return any ? out : null;
}
/* what a pick was made against, for the engine only (shared/price-receipt.js). leg: the line it stands on, main: is that the bookmaker's own main line */
function afReceipt(mk, side, leg, paid, main) {
  const over = side === "OVER", b = (over ? leg.overBook : leg.underBook) || {}, from = leg.from || {};
  return PriceReceipt.make({ marketKey: mk, side: afIsHcp(mk) ? (over ? "home" : "away") : side, line: leg.line, price: paid, oppositePrice: over ? leg.underPaid : leg.overPaid, book: from.book, quoteAt: from.at, marketId: b.marketId, specifier: b.specifier, outcomeId: b.outcomeId, eventId: b.eventId, mainLine: main, sourceRoute: "lines" });
}
function afPredictLegs(o) {
  const bridge = window.__afEngineBridge, rows = [];
  const N = leagueStats(o.lg), L = N ? Object.assign({}, N, { league: o.lg.name, key: o.lg.key }) : { league: o.lg.name, key: o.lg.key, n: 0 };
  const gH = Array.isArray(o.gH) ? o.gH : [], gA = Array.isArray(o.gA) ? o.gA : [], R = o.rating || (o.fixture ? afRatings.find(o.fixture) : null);
  let why = "";
  if (!bridge) why = "the shared market validator did not initialise; reload the engine";
  else if (!o.rating && !o.fixture) why = "choose a match from the list first: a game typed in by hand has no team ratings";
  else if (!R) why = !afRatings.fresh() ? "the team ratings of today have not been loaded yet; they are asked for again every minute" : "there is no rating of both teams for this game: one of them has fewer than five earlier games, or the game is new in ESPN's list";
  else if (gH.length < AF_CONFIG.minGames || gA.length < AF_CONFIG.minGames) why = "last 10 incomplete: home " + gH.length + "/" + AF_CONFIG.minGames + ", away " + gA.length + "/" + AF_CONFIG.minGames;
  const model = why ? null : computeModel(o.lg.key, R, o.odds, o.fixture && o.fixture.start);
  let vol = "";
  if (!why) {
    const vH = sd(gH.map((g) => g.pf + g.pa)), vA = sd(gA.map((g) => g.pf + g.pa)), volCap = AF_CONFIG.volatilityMult * Number(L.sdTotal);
    if (volCap > 0 && (vH > volCap || vA > volCap)) vol = "Volatility guard: last-10 total SD " + fmt1(vH) + " / " + fmt1(vA) + " > " + fmt1(volCap) + ".";
  }
  AF_ACTIVE_MARKETS.forEach((mk) => {
    const q = o.odds && o.odds[mk]; if (!q || !isFiniteVal(q.line)) return;
    if (why) { rows.push(noPlay(mk, Number(q.line), NaNv, why.charAt(0).toUpperCase() + why.slice(1) + "; NO PLAY.")); return; }
    const block = o.blockReason || vol || null;
    const decAt = (x) => bridge.decideLeg(mk, L, model, Number(x.line), { odds: x, blockReason: block }, o.h2h, { A: gH, B: gA });
    let dec = decAt(q), oo = q;
    const main = dec;
    dec = afLeaguePauseGate(L, dec);
    let mid = null;
    if (!dec.gated && dec.p.pick !== "NO PLAY") {
      let buf = null; try { buf = afMainLeg(q, dec.p.side, decAt); } catch (_halfE) { buf = null; }
      if (buf) { mid = { midLine: Number(q.line), midPick: dec.p.pick, midEdge: dec.p.edge, bufferSteps: buf.steps, bufferVersion: "AF-BUFFER-LINE-V1" }; dec = buf.dec; oo = buf.o; }
    }
    const p = Object.assign({}, dec.p, { model, marketKey: mk, mk, dq: DataQuality.count(Math.min(gH.length, gA.length), !!dec.p.h2hEvidence && !/^(UNAVAILABLE|GAP)$/.test(dec.p.h2hEvidence.status)) }, mid || {});
    if (dec.gated) { p.pick = "NO PLAY"; p.grade = "NaN"; p.reason = dec.paused || dec.why; }
    if (p.pick !== "NO PLAY") {
      p.book = (p.side === "OVER" ? oo.overBook : oo.underBook) || null;
      p.pAdj = Number(p.pSide);
      p.paid = PriceRule.price(p.side === "OVER" ? oo.overPaid : oo.underPaid);
      p.priceReceipt = afReceipt(mk, p.side, oo, p.paid, oo === q);
      const stop = PriceRule.stops(p.pAdj, p.paid); if (stop) { p.pick = "NO PLAY"; p.grade = "NaN"; p.reason = stop; p.book = null; }
    }
    if (o.learn && !o.manual && !q.manual) afLearnRecord(o.fixture, L, null, mk, main.gated ? Object.assign({}, main.p, { pick: "NO PLAY" }) : main.p, { play: !main.gated && main.p.pick !== "NO PLAY", blocked: !!block, src: o.src || "app", fin: afFinalOf(p) });
    rows.push(p);
  });
  return { rows, model, L, why: why || vol };
}
