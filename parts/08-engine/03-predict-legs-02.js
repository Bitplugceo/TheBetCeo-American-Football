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
  const catalogue = AF_SPORTY_FIRST.catalogue(o.odds && o.odds.sportyMarkets, o.odds && o.odds.catalogueAt, Date.now());
  AF_ACTIVE_MARKETS.forEach((mk) => {
    const q = o.odds && o.odds[mk]; if (!q || !isFiniteVal(q.line)) return;
    /* SportyBet market-level check BEFORE predicting this market (locked #50) */
    const mst = AF_SPORTY_FIRST.marketState(catalogue, mk);
    if (!mst.bookable) { const r = noPlay(mk, Number(q.line), NaNv, "No pick: " + mst.why + ". NO PLAY for this market only."); r.bookable = false; r.bookableLabel = "Not listed on SportyBet"; rows.push(r); return; }
    if (why) { rows.push(noPlay(mk, Number(q.line), NaNv, why.charAt(0).toUpperCase() + why.slice(1) + "; NO PLAY.")); return; }
    const block = o.blockReason || vol || null;
    const decAt = (x) => bridge.decideLeg(mk, L, model, Number(x.line), { odds: x, blockReason: block }, o.h2h, { A: gH, B: gA });
    /* Main line only (owner, 1 Jan 2027): q is the Bangbet main line; if it
       is NO PLAY it stays NO PLAY, no alternate/low ladder line is judged.
       An integer main line keeps the locked half point in the pick's favour. */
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
    p.bookable = true; p.bookableLabel = "Market listed on SportyBet";
    if (p.pick !== "NO PLAY") {
      p.book = (p.side === "OVER" ? oo.overBook : oo.underBook) || null;
      p.pAdj = Number(p.pSide);
      /* odds display only (LOCKED #52): SportyBet catalogue odds when its
         main line is exactly this pick's line; decides nothing */
      p.displayOdds = AF_SPORTY_FIRST.displayOdds(o.odds && o.odds.sportyCatalogue, mk, p.side, p.line);
    }
    if (o.learn && !o.manual && !q.manual) afLearnRecord(o.fixture, L, null, mk, main.gated ? Object.assign({}, main.p, { pick: "NO PLAY" }) : main.p, { play: !main.gated && main.p.pick !== "NO PLAY", blocked: !!block, src: o.src || "app", fin: afFinalOf(p) });
    rows.push(p);
  });
  try { AFBatch5.apply(rows, o); AFBatch4.apply(rows, o); AFBatch3.apply(rows, o); AFBatch6.apply(rows, o); AFBatch1.apply(rows, o, Date.now());
    if (o.learn && !o.manual) { AFEvidence.send(AFEvidence.record({ fixture: o.fixture, lg: o.lg, rows }, Date.now())); } } catch (_b) {}
  return { rows, model, L, why: why || vol };
}
