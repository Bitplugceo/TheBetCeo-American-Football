/* PART of index.html. */
function afPredictLegs(o) {
  const bridge = window.__afEngineBridge, rows = [];
  const N = leagueStats(o.lg), L = N ? Object.assign({}, N, { league: o.lg.name, key: o.lg.key }) : { league: o.lg.name, key: o.lg.key, n: 0 };
  const gH = Array.isArray(o.gH) ? o.gH : [], gA = Array.isArray(o.gA) ? o.gA : [], R = o.rating || (o.fixture ? afRatings.find(o.fixture) : null);
  let why = "";
  if (!bridge) why = "the shared market validator did not initialise; reload the engine";
  else if (!o.rating && !o.fixture) why = "choose a match from the list first: a game typed in by hand has no team ratings";
  else if (!R) why = !afRatings.fresh() ? "the team ratings of today have not been loaded yet; they are asked for again every minute" : "there is no rating of both teams for this game: one of them has fewer than five earlier games, or the game is new in ESPN's list";
  else if (gH.length < AF_CONFIG.minGames || gA.length < AF_CONFIG.minGames) why = "last 5 incomplete: home " + gH.length + "/" + AF_CONFIG.minGames + ", away " + gA.length + "/" + AF_CONFIG.minGames;
  o.context = AFSupply.contextFrom(o, Date.now()); AFSupply.kick(o);
  o.settled = o.settled || AFSupply.settledFrom(typeof g_tracker !== "undefined" && g_tracker ? g_tracker.picks : []);
  const model = why ? null : computeModel(o.lg.key, R, o.odds, o.fixture && o.fixture.start);
  if (model) { AFSupply.applySidePart(model, AFSupply.sidePart(typeof g_tracker !== "undefined" && g_tracker ? g_tracker.picks : [])); AFSupply.applyContext(model, o, Date.now()); }
  let vol = "";
  if (!why) {
    const vH = sd(gH.map((g) => g.pf + g.pa)), vA = sd(gA.map((g) => g.pf + g.pa)), volCap = AF_CONFIG.volatilityMult * Number(L.sdTotal);
    if (volCap > 0 && (vH > volCap || vA > volCap)) vol = "Volatility guard: last-5 total SD " + fmt1(vH) + " / " + fmt1(vA) + " > " + fmt1(volCap) + ".";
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
      const alt = AFSupply.bestLadder(mk, model, q, dec.p.side);
      if (alt && alt.line !== Number(oo.line)) { const altDec = decAt(alt.leg);
        if (altDec && !altDec.gated && altDec.p && altDec.p.pick !== "NO PLAY" && altDec.p.side === dec.p.side) { dec = altDec; oo = alt.leg; mid = Object.assign({}, mid || {}, { altLine: alt.line, altWhy: alt.why }); } }
    }
    const p = Object.assign({}, dec.p, { model, marketKey: mk, mk, dq: DataQuality.count(Math.min(gH.length, gA.length), !!dec.p.h2hEvidence && !/^(UNAVAILABLE|GAP)$/.test(dec.p.h2hEvidence.status)) }, mid || {});
    if (dec.gated) { p.pick = "NO PLAY"; p.grade = "NaN"; p.reason = dec.paused || dec.why; }
    { const st = AF_SPORTY_FIRST.legState(oo, o.odds, Date.now()); p.bookable = st.bookable; p.bookableLabel = st.bookable ? "Bookable on SportyBet" : st.bookable === false ? "Not offered on SportyBet" : "SportyBet offer not verified";
      if (st.bookable === false && p.pick !== "NO PLAY") { p.blockedPick = p.pick; p.pick = "NO PLAY"; p.grade = "NaN"; p.reason = "No pick: this market/line is " + st.why + ", and she only plays SportyBet-listed games. Other bookmakers only complete SportyBet lines. " + (PriceRule.price(p.side === "OVER" ? oo.overPaid : oo.underPaid) === null ? PriceRule.NO_PRICE + " " : "") + (p.reason || ""); } }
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
  try { AFBatch5.apply(rows, o); AFBatch4.apply(rows, o); AFBatch3.apply(rows, o); AFBatch6.apply(rows, o); AFBatch1.apply(rows, o, Date.now());
    if (o.learn && !o.manual) { AFEvidence.send(AFEvidence.record({ fixture: o.fixture, lg: o.lg, rows }, Date.now())); AFSupply.scheduleClosing(o.fixture, o.odds, (rec) => AFEvidence.send(rec), Date.now()); } } catch (_b) {}
  return { rows, model, L, why: why || vol };
}
